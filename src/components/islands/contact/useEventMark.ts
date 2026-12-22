import { useEffect, useState } from "react";
import { eventCopy } from "~/lib/seasonEvent/copy";
import { WIN_EVENT, currentWin, type EventRun } from "~/lib/seasonEvent/state";
import type { Lang } from "~/lib/i18n";

/**
 * The seasonal event's win, as the line the subject carries (2026-12-22: a
 * win goes along with the request; the discount is granted in the quote).
 * Null without a win in the season that is on now. A win while the form is
 * open shows at once.
 */
export function useEventMark(lang: Lang): string | null {
  const [run, setRun] = useState<EventRun | null>(null);
  useEffect(() => {
    setRun(currentWin());
    const onWin = (event: Event) => setRun((event as CustomEvent<EventRun>).detail);
    window.addEventListener(WIN_EVENT, onWin);
    return () => window.removeEventListener(WIN_EVENT, onWin);
  }, []);
  return run ? eventCopy(lang).mark(run.season, run.year) : null;
}
