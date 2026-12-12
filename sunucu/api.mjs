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
  const code = /^Bearer ([A-Z2-7]{20})$/.exec(request.headers.get("authorization") || "")?.[1];
  if (!code) return reply(401,{});
  if (prepareProfiles) await prepareProfiles();
  const hash = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(code));
  const id = Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,"0")).join("");
  const profile = await db.prepare("SELECT revision, state FROM profiles WHERE id = ?").bind(id).first();
  if (!profile) return reply(401,{});
  if (request.method === "GET") return reply(200,{revision:profile.revision, data:JSON.parse(profile.state)});
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415,{});
  let body;
  try { body = await readLimited(request); } catch (e) { return reply(e instanceof RangeError ? 413 : 400,{}); }
  if (!body || !Number.isSafeInteger(body.revision) || body.revision < 0 ||
      !body.data || Array.isArray(body.data) || typeof body.data !== "object" || body.data["course-version"] !== 1) return reply(400,{});
  const result = await db.prepare("UPDATE profiles SET state = ?, revision = revision + 1 WHERE id = ? AND revision = ?")
    .bind(JSON.stringify(body.data),id,body.revision).run();
  return result.meta.changes === 1 ? reply(200,{revision:body.revision+1}) : reply(409,{});
}
