import type { ConfigContext, ExpoConfig } from "expo/config";
import { resolveApiBaseUrl } from "./src/config.ts";

// app.json holds everything that is the same in every build. The address the
// app asks for updates follows the address of the API, so the two never part.
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  updates: { ...config.updates, url: `${resolveApiBaseUrl(process.env.EXPO_PUBLIC_API_BASE_URL)}/app-updates/manifest` },
});
