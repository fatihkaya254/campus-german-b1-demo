const maxBytes = 1800 * 1024;
function reply(status, value) {
  return Response.json(value, {status, headers:{"Cache-Control":"no-store", "X-Content-Type-Options":"nosniff"}});
}

async function readLimited(request) {
  if (Number(request.headers.get("content-length")) > maxBytes) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const chunks = [];
  let size = 0;
  while (true) {
    const {value, done} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) { await reader.cancel(); throw new RangeError(); }
    chunks.push(value);
  }
  return JSON.parse(await new Blob(chunks).text(), (key,value)=>{
    if (["__proto__","constructor","prototype"].includes(key) || key.startsWith("activity:")) throw new SyntaxError();
    return value;
  });
}

export async function syncAPI(request, db, prepareProfiles) {
  if (!["GET","PUT"].includes(request.method)) return reply(405,{});
  const encodedName = request.headers.get("X-Study-Name");
  let id;
  if (encodedName !== null) {
    let name;
    try {
      name = decodeURIComponent(encodedName).normalize("NFKC").trim().replace(/\s+/gu," ");
    } catch { return reply(400,{}); }
    if (!/^[\p{L}][\p{L}\p{M} ’'-]{0,47}$/u.test(name)) return reply(400,{});
    id = "name:" + name.toLocaleLowerCase("tr").replaceAll("ı","i");
  } else {
    // Older devices can still retrieve their existing profile while choosing a name.
    const code = /^Bearer ([A-Z2-7]{20})$/.exec(request.headers.get("authorization") || "")?.[1];
    if (!code) return reply(401,{});
    const hash = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(code));
    id = Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,"0")).join("");
  }
  if (prepareProfiles) await prepareProfiles();
  const profile = await db.prepare("SELECT revision, state FROM profiles WHERE id = ?").bind(id).first();
  if (!profile && encodedName === null) return reply(401,{});
  if (request.method === "GET") return reply(200,profile
    ? {revision:profile.revision, data:JSON.parse(profile.state)}
    : {revision:0, data:{}});
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415,{});
  let body;
  try { body = await readLimited(request); } catch (e) { return reply(e instanceof RangeError ? 413 : 400,{}); }
  if (!body || !Number.isSafeInteger(body.revision) || body.revision < 0 ||
      !body.data || Array.isArray(body.data) || typeof body.data !== "object" || body.data["course-version"] !== 1) return reply(400,{});
  if (!profile && body.revision !== 0) return reply(409,{});
  const data = JSON.stringify(body.data);
  const statement = profile
    ? db.prepare("UPDATE profiles SET state = ?, revision = revision + 1 WHERE id = ? AND revision = ?").bind(data,id,body.revision)
    : db.prepare("INSERT OR IGNORE INTO profiles (id, revision, state) VALUES (?, 1, ?)").bind(id,data);
  const result = await statement.run();
  return result.meta.changes === 1 ? reply(200,{revision:body.revision+1}) : reply(409,{});
}
