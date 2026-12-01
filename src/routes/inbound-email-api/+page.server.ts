import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { handlerTabs, payloadTabs } from "$lib/data/inboundEmail";

/** Highlights the handlers and the payload at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  handlerTabs: await highlightTabs(handlerTabs, "lettr-mint"),
  payloadTabs: await highlightTabs(payloadTabs, "lettr-mint"),
});
