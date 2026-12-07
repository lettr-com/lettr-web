import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { historyTabs } from "$lib/data/analytics";

/** Highlights the email history requests at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  historyTabs: await highlightTabs(historyTabs, "lettr-mint"),
});
