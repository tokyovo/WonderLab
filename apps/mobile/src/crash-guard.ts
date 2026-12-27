// Where an error goes that nothing in the app expected. Once the app is on the
// screen the player gets our own page (crash-page.tsx), because the phone would
// leave an empty white one. Before that the error goes to the phone: that is when
// expo-updates takes a broken update back to the one before, which a page of ours
// would stop.
import { reportProblem } from "./crash-report-phone.ts";

type ShowPage = (error: unknown) => void;

let showPage: ShowPage | null = null;

// From when the app is on the screen, until the function it gives back is called.
export function guardWith(show: ShowPage): () => void {
  showPage = show;
  return () => {
    showPage = null;
  };
}

// Errors outside of drawing, such as after a tap. A dev server shows these itself,
// and the website, which has no ErrorUtils, keeps its page after one.
if (!__DEV__ && typeof ErrorUtils !== "undefined") {
  const phone = ErrorUtils.getGlobalHandler();
  ErrorUtils.setGlobalHandler((error: unknown, isFatal?: boolean) => {
    reportProblem(error, isFatal === true);
    if (isFatal && showPage) showPage(error);
    else phone(error, isFatal);
  });
}
