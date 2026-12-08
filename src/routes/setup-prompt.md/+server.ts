import type { RequestHandler } from "./$types";

import { setupPromptMarkdown } from "$lib/data/setupPrompt";

// Endpoints do not inherit `prerender` from +layout.ts.
export const prerender = true;

export const GET: RequestHandler = () =>
  new Response(setupPromptMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
