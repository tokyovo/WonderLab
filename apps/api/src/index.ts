import { answerAppUpdates, cloudUpdates } from "./app-updates.ts";
import { cloudDiscoveries } from "./cloud-discoveries.ts";
import { d1Store } from "./d1-store.ts";
import { handleRequest } from "./handler.ts";

export default {
  async fetch(request, env): Promise<Response> {
    return (await answerAppUpdates(request, cloudUpdates(env.APP_UPDATES))) ?? handleRequest(request, d1Store(env.DB), cloudDiscoveries(env.DB, env.PICTURES));
  },
} satisfies ExportedHandler<Env>;
