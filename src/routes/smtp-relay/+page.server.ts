import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { smtpTabs } from "$lib/data/smtpRelay";

/** Highlights the SMTP samples at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  smtpTabs: await highlightTabs(smtpTabs, "lettr-mint"),
});
