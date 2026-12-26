// Every number and name that decides how far the crash workflow may go.
export const SENTRY_URL = "https://de.sentry.io/api/0/organizations/tokyovo";
export const SENTRY_ISSUE_PAGE = "https://tokyovo.sentry.io/issues";
export const SENTRY_PROJECT_ID = "4512670389764176";

/** Each fix spends the owner's Claude subscription. */
export const FIXES_PER_DAY = 2;
/** The address that takes crashes is public, so a flood of invented ones must stay small. */
export const NEW_ISSUES_PER_DAY = 10;
export const SENTRY_ISSUES_READ = 50;
export const PLACES_KEPT = 8;

export const PATCH_BYTES = 60_000;
export const PATCH_FILES = 12;
export const PATCH_LINES = 400;

/** Taken off an issue by hand, this label allows one more try. */
export const TRIED_LABEL = "crash-fix-tried";
export const CRASH_LABEL = "crash";
