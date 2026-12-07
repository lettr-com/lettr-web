import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { templateSendTabs } from "$lib/data/templates";

/** Highlights the send examples at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  sendTabs: await highlightTabs(templateSendTabs, "lettr-mint"),
});
