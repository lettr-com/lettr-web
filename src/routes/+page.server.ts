import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { closingCodeTabs, homeCodeTabs } from "$lib/home/codeSamples";

/** Highlights both code samples at prerender time, so the page ships no highlighter. */
export const load: PageServerLoad = async () => ({
  codeTabs: await highlightTabs(homeCodeTabs, "lettr-mint"),
  closingTabs: await highlightTabs(closingCodeTabs, "lettr-mint"),
});
