import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { retoolTabs } from "$lib/data/smtpRetool";

/** Highlights the settings samples at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  retoolTabs: await highlightTabs(retoolTabs, "lettr-mint"),
});
