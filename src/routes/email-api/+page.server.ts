import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { sendTabs } from "$lib/data/emailApi";

/** Highlights the send examples at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  sendTabs: await highlightTabs(sendTabs, "lettr-mint"),
});
