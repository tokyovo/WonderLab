// Android backs up at most 25 MB for an app, and above that it backs up nothing.
// A downloaded update is several MB and can always be fetched again, so it stays
// out, and the badges and names of each player keep their place. The random
// numbers that expo-updates and Sentry make for a phone stay out too.
const { AndroidConfig, withAndroidManifest, withDangerousMod } = require("expo/config-plugins");
const { mkdirSync, writeFileSync } = require("node:fs");
const path = require("node:path");

const LEFT_OUT = [
  ["file", ".expo-internal/"],
  ["file", "INSTALLATION"],
  ...["", "-wal", "-shm", "-journal"].map((end) => ["database", `updates.db${end}`]),
  ["sharedpref", "dev.expo.EASSharedPreferences.xml"],
]
  .map(([domain, name]) => `<exclude domain="${domain}" path="${name}"/>`)
  .join("");

const FILES = {
  // Android 12 and later.
  backup_rules: `<data-extraction-rules><cloud-backup>${LEFT_OUT}</cloud-backup><device-transfer>${LEFT_OUT}</device-transfer></data-extraction-rules>`,
  // Android 11 and earlier.
  backup_rules_old: `<full-backup-content>${LEFT_OUT}</full-backup-content>`,
};

module.exports = function backupWithoutUpdates(config) {
  const withFiles = withDangerousMod(config, [
    "android",
    (config) => {
      const folder = path.join(config.modRequest.platformProjectRoot, "app/src/main/res/xml");
      mkdirSync(folder, { recursive: true });
      for (const [name, rules] of Object.entries(FILES)) writeFileSync(path.join(folder, `${name}.xml`), `<?xml version="1.0" encoding="utf-8"?>\n${rules}\n`);
      return config;
    },
  ]);
  return withAndroidManifest(withFiles, (config) => {
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(config.modResults);
    app.$["android:dataExtractionRules"] = "@xml/backup_rules";
    app.$["android:fullBackupContent"] = "@xml/backup_rules_old";
    return config;
  });
};
