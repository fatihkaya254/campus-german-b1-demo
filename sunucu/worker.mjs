import { syncAPI } from "./api.mjs";
export default {
  async fetch(request,env) {
    if(new URL(request.url).pathname==="/api/progress")return syncAPI(request,env.DB);
    return env.ASSETS.fetch(request);
  }
};
