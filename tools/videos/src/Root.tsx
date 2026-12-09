import React from "react";
import { Composition } from "remotion";
import { CheckWork } from "./CheckWork";
import { McpTools } from "./McpTools";
import { SetupPrompt } from "./SetupPrompt";
import { DURATION_S, FPS, H, SCALE, W } from "./tokens";

const size = { width: W * SCALE, height: H * SCALE, fps: FPS, durationInFrames: DURATION_S * FPS };

/** One composition per /builders/ agent card; render.mjs writes each to static/builders/. */
export const Root: React.FC = () => (
  <>
    <Composition id="agent-prompt" component={SetupPrompt} {...size} />
    <Composition id="agent-mcp" component={McpTools} {...size} />
    <Composition id="agent-logs" component={CheckWork} {...size} />
  </>
);
