# UI animations (Remotion)

Short, silent, looping product-UI animations for the site, written as Remotion compositions. They follow the
Lettr visual system (tokens mirrored in `src/tokens.ts`): zero radius, Zalando Sans SemiExpanded at 400, Manrope,
DM Mono, white panels on the plum-raised card ground, and status colours in teal and blue, never brand pink.

| Composition    | Shows                                                                                         | Used on    |
| -------------- | --------------------------------------------------------------------------------------------- | ---------- |
| `agent-prompt` | A coding agent following lettr.com/setup-prompt.md, ending in the sandbox test email          | /builders/ |
| `agent-mcp`    | An agent calling the MCP server's own tools, with the person adding DNS and allowing the send | /builders/ |
| `agent-logs`   | The agent's send arriving in Emails and its Accepted, Delivered, Opened timeline              | /builders/ |

Only show what Lettr really does: tool names, event labels and setup steps come from the app and the setup prompt.

## Setup and commands

```bash
cd tools/videos
npm install
npm run studio          # preview and scrub in the browser
npm run render          # all compositions
npm run render -- agent-mcp
```

`render` writes `static/builders/<id>.mp4` (H.264, no audio track) and `<id>.webp`, the poster shown before the
video plays and to visitors who prefer reduced motion. Commit both. Each composition is authored at 400×300 and
rendered at 2×; the loop starts and ends on the same empty panel.
