import React from "react";
import { Composition } from "remotion";
import { PlacaOrador } from "./PlacaOrador";
import { FPS } from "./kit";
import { ORADORES } from "./oradores";

// Una composición por orador (id = id del orador). Render: npx remotion render src/index.ts <id> out/<id>.mp4
export const Root = () => (
  <>
    {ORADORES.map(({ id, ...props }) => (
      <Composition key={id} id={id} component={PlacaOrador} durationInFrames={6 * FPS} fps={FPS} width={1920} height={1080} defaultProps={props} />
    ))}
  </>
);
