import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import { agentTabs } from "$lib/data/agentSetup";

/** Highlights the MCP setup per client at prerender time, in the homepage's code theme. */
export const load: PageServerLoad = async () => ({
  agentTabs: await highlightTabs(agentTabs, "lettr-mint"),
});
