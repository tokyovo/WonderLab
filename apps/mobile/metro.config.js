// Expo's own settings, plus a number in the bundle and in its source map, so
// Sentry finds the map that belongs to a crash report.
const { getSentryExpoConfig } = require("@sentry/react-native/metro");

module.exports = getSentryExpoConfig(__dirname, {
  optionsFile: false,
  includeWebReplay: false,
  includeWebFeedback: false,
  includeWebViewTracing: false,
  enableSourceContextInDevelopment: false,
});
