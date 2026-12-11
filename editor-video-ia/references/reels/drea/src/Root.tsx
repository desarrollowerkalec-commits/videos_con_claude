import React from "react";
import { Composition } from "remotion";
import { PlacaOrador } from "./PlacaOrador";
import { FPS } from "./kit";

const charla = "Contexto, nicho y visibilidad: lo que la IA necesita saber de vos";
export const Root = () => (
  <>
    <Composition id="Main" component={PlacaOrador} durationInFrames={6 * FPS} fps={FPS} width={1920} height={1080}
      defaultProps={{ nombre: "Vane Monroe", kicker: "ENTREVISTA", bajada: "Con Daniela Werkalec · desde San Diego", charla, foto: "escenario.jpg", fotoW: 2000, fotoH: 1333, caraX: 985, caraY: 360, recorte: 620 }} />
    <Composition id="Estudio" component={PlacaOrador} durationInFrames={6 * FPS} fps={FPS} width={1920} height={1080}
      defaultProps={{ nombre: "Vane Monroe", kicker: "ENTREVISTA", bajada: "Con Daniela Werkalec · desde San Diego", charla, foto: "estudio.jpg", fotoW: 1333, fotoH: 2000, caraX: 690, caraY: 430, recorte: 640 }} />
  </>
);
