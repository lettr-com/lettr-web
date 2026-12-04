import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { m365Tabs } from "$lib/data/smtpM365";

/** Highlights the settings samples at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  m365Tabs: await highlightTabs(m365Tabs, "lettr-mint"),
});
