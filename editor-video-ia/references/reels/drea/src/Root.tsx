import React from "react";
import { Composition } from "remotion";
import { PlacaOrador } from "./PlacaOrador";
import { FPS } from "./kit";
import { ORADORES } from "./oradores";
import { PlacaCierre } from "./PlacaCierre";
import { CIERRES } from "./cierres";
import { Miniatura } from "./Miniatura";
import { MINIATURAS } from "./miniaturas";
import { PlacaSponsor } from "./PlacaSponsor";
import { SPONSORS } from "./sponsors";

// Una composición por orador (id = id del orador). Render: npx remotion render src/index.ts <id> out/<id>.mp4
export const Root = () => (
  <>
    {ORADORES.map(({ id, ...props }) => (
      <Composition key={id} id={id} component={PlacaOrador} durationInFrames={6 * FPS} fps={FPS} width={1920} height={1080} defaultProps={props} />
    ))}
    {CIERRES.map(({ id, ...props }) => (
      <Composition key={id} id={id} component={PlacaCierre} durationInFrames={6 * FPS} fps={FPS} width={1920} height={1080} defaultProps={props} />
    ))}
    {SPONSORS.map(({ id, ...props }) => (
      <Composition key={id} id={id} component={PlacaSponsor} durationInFrames={6 * FPS} fps={FPS} width={1920} height={1080} defaultProps={props} />
    ))}
    {MINIATURAS.map(({ id, ...props }) => (
      <Composition key={id} id={id} component={Miniatura} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={props} />
    ))}
  </>
);
