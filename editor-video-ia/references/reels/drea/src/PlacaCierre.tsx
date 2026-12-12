// Placa de CIERRE de una charla — tarjeta de vidrio DREA (1920×1080, 6 s). Mensaje centrado, sin foto.
// Texto = lo que el orador realmente dijo (citar tiempo en marcas/summit-drea/programa.md).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FPS, Fondo, Barrido, Tarjeta, Wordmark, prog, useFonts } from "./kit";

export type CierreProps = {
  kicker?: string;      // ej. "EL DESAFÍO"
  lineas: string[];     // titular en 1–2 líneas (gradiente)
  bajada?: string;      // 1–2 líneas
  firma?: string;       // abajo de la tarjeta: "Nombre · título de la charla"
  url?: string;
};

export const PlacaCierre: React.FC<CierreProps> = (p) => {
  useFonts();
  const f = useCurrentFrame(); const t = f / FPS;
  const escena = interpolate(t, [0, 0.45, 5.55, 6], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const salida = interpolate(t, [5.0, 5.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tarjeta = prog(f, 0.55, 1.15), logo = prog(f, 0.95, 1.5), kick = prog(f, 1.6, 2.1);
  const barra = prog(f, 2.45, 3.0), baj = prog(f, 2.7, 3.3), firma = prog(f, 3.0, 3.5), url = prog(f, 3.2, 3.7);
  const mx = Math.max(...p.lineas.map((l) => l.length));
  const size = Math.max(64, Math.min(104, Math.floor(1360 / (mx * 0.58))));

  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: C.font, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: escena }}>
        <Fondo frame={f} />
        <Barrido frame={f} s0={0.3} s1={1.15} dir={1} />
        <Tarjeta style={{ opacity: tarjeta, transform: `scale(${0.965 + 0.035 * tarjeta}) translateY(${(1 - tarjeta) * 18}px)`, filter: `blur(${salida * 18}px)` }}>
          <div style={{ position: "absolute", left: 64, top: 48, opacity: logo, filter: `blur(${(1 - logo) * 10}px)` }}><Wordmark size={34} /></div>
          <div style={{ position: "absolute", left: 80, right: 80, top: 120, height: 470, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 27, letterSpacing: "0.5em", paddingLeft: "0.5em", color: C.kicker, opacity: kick, transform: `translateY(${(1 - kick) * 10}px)` }}>{p.kicker ?? "EL DESAFÍO"}</div>
            <div style={{ marginTop: 26, fontWeight: 700, fontSize: size, lineHeight: 1.06, letterSpacing: "-0.02em" }}>
              {p.lineas.map((l, i) => {
                const q = prog(f, 1.75 + i * 0.3, 2.4 + i * 0.3);
                return <div key={i} style={{ opacity: q, filter: `blur(${(1 - q) * 14}px)`, transform: `translateY(${(1 - q) * 16}px)` }}>
                  <span style={{ background: C.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{l}</span></div>;
              })}
            </div>
            <div style={{ marginTop: 34, width: 72, height: 10, borderRadius: 5, background: C.barrita, opacity: barra, transform: `scaleX(${barra})` }} />
            {p.bajada && <div style={{ marginTop: 32, maxWidth: 1150, fontWeight: 500, fontSize: 32, lineHeight: 1.3, color: C.texto, textWrap: "balance" as any, opacity: baj, transform: `translateY(${(1 - baj) * 12}px)` }}>{p.bajada}</div>}
          </div>
          {p.firma && <div style={{ position: "absolute", left: 0, right: 0, bottom: 38, textAlign: "center", fontWeight: 500, fontSize: 26, color: C.bajada, opacity: firma }}>{p.firma}</div>}
        </Tarjeta>
        <div style={{ position: "absolute", top: 952, left: 0, right: 0, textAlign: "center", fontWeight: 500, fontSize: 26, letterSpacing: "0.12em", color: C.url, opacity: url * (1 - salida) }}>{p.url ?? "summit.drea.com.ar"}</div>
        <Barrido frame={f} s0={5.0} s1={5.7} dir={1} />
      </div>
    </AbsoluteFill>
  );
};
