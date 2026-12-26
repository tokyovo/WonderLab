// What counts as a native part, for scripts/native-version.mjs. Left out is what
// cannot stop a phone from running newer JavaScript: names, icons, the splash
// screen, version numbers, and the address and rules for asking for updates.
/** @type {import("expo/fingerprint").Config} */
module.exports = {
  preset: "relaxed",
  sourceSkips: [
    "ExpoConfigVersions",
    "ExpoConfigRuntimeVersionIfString",
    "ExpoConfigNames",
    "ExpoConfigAndroidPackage",
    "ExpoConfigSchemes",
    "ExpoConfigAssets",
    "PackageJsonScriptsAll",
    "EasJson",
    "Easignore",
    "AutolinkingConfigPaths",
  ],
  ignorePaths: ["assets/**", "src/config.ts"],
  fileHookTransform(source, chunk) {
    if (source.type !== "contents" || source.id !== "expoConfig" || chunk === null) return chunk;
    // Expo lists "web" when it happens to find a package for it, and only Android counts here.
    const { updates: _updates, platforms: _platforms, ...config } = JSON.parse(chunk.toString());
    return JSON.stringify(config);
  },
};
