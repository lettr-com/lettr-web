import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { connectTabs } from "$lib/data/mcp";

/** Highlights the connect commands at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  connectTabs: await highlightTabs(connectTabs, "lettr-mint"),
});
