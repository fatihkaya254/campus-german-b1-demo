import { syncAPI } from "./api.mjs";
import initialSchema from "./migrations/0001_profiles.sql";

const statements = initialSchema.split(";").map(sql => sql.trim()).filter(Boolean);
let initialization;

function prepareProfiles(db) {
  if (!initialization) {
    // Direct Wrangler deployments may have skipped the npm migration step.
    initialization = db.batch(statements.map(sql => db.prepare(sql))).catch(error => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/api/progress") return env.ASSETS.fetch(request);
    const origin = request.headers.get("Origin");
    const crossOrigin = origin === "https://fatihkaya254.github.io" || origin === "null";
    if (request.method === "OPTIONS" && !crossOrigin) return new Response(null,{status:403});
    const response = request.method === "OPTIONS" ? new Response(null,{status:204}) :
      await syncAPI(request, env.DB, () => prepareProfiles(env.DB));
    if (crossOrigin) {
      response.headers.set("Access-Control-Allow-Origin",origin);
      response.headers.set("Vary","Origin");
      response.headers.set("Access-Control-Allow-Methods","GET, PUT, OPTIONS");
      response.headers.set("Access-Control-Allow-Headers","Content-Type, X-Study-Name, Authorization");
    }
    return response;
  }
};
