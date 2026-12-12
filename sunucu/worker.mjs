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
    return syncAPI(request, env.DB, () => prepareProfiles(env.DB));
  }
};
