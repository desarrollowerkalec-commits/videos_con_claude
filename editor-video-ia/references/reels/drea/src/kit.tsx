// Kit visual DREA / Summit DREA (ver marcas/drea/estilo.md). Cambiar constantes SOLO acá.
import React, { useEffect, useState } from "react";
import { continueRender, delayRender, interpolate, Easing, staticFile, Img } from "remotion";

export const C = {
  bg0: "#06181C", bg1: "#0A2B2E", bg2: "#0B3346",
  menta: "#08EFB3", mentaCard: "#1EC985", drea: "#12C07D",
  texto: "#E6ECF2", wordmark: "#EFF1F5", bajada: "#8DA8B5", url: "#758B97", kicker: "#2ECB96",
  barrita: "#F8C810",
  // degradé apagado de la tarjeta de vidrio (medido en "Inicio Espacio Publicitario v2")
  grad: "linear-gradient(90deg,#23D99A 0%,#1FD2B2 22%,#18C1D1 50%,#50B8AE 72%,#A7AE65 88%,#C6A94F 100%)",
  font: "'Space Grotesk', sans-serif",
};

export const FPS = 30;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
// progreso 0→1 entre dos segundos, con easing de salida suave
export const prog = (frame: number, s0: number, s1: number) =>
  interpolate(frame / FPS, [s0, s1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

export const useFonts = () => {
  const [h] = useState(() => delayRender("fuentes"));
  useEffect(() => {
    const defs: [string, string][] = [["400", "SpaceGrotesk-400.ttf"], ["500", "SpaceGrotesk-500.ttf"], ["700", "SpaceGrotesk-700.ttf"]];
    Promise.all(defs.map(([w, f]) => new FontFace("Space Grotesk", `url(${staticFile("fonts/" + f)})`, { weight: w }).load().then((ff) => document.fonts.add(ff))))
      .then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
};

export const Fondo: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / FPS;
  const blob = (x: number, y: number, r: number, col: string, dx: number, dy: number, ph: number) => (
    <div style={{ position: "absolute", left: x + Math.sin(t * 0.5 + ph) * dx - r, top: y + Math.cos(t * 0.4 + ph) * dy - r,
      width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, ${col} 0%, transparent 68%)`, filter: "blur(10px)" }} />
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${C.bg0} 0%, ${C.bg1} 48%, ${C.bg2} 100%)` }}>
      {blob(560, 560, 520, "rgba(40,130,110,.55)", 40, 30, 0)}
      {blob(1560, 820, 420, "rgba(24,120,150,.5)", 36, 24, 2)}
      {blob(1500, 180, 300, "rgba(20,90,110,.35)", 30, 30, 4)}
      {blob(260, 900, 220, "rgba(60,180,150,.22)", 24, 24, 1)}
      {/* patrón de bloques esfumado (isotipo ampliado), muy tenue, sube en diagonal */}
      <Img src={staticFile("patron.png")} style={{ position: "absolute", right: -180, bottom: -260, width: 1100, opacity: 0.075,
        WebkitMaskImage: "linear-gradient(35deg, transparent 15%, #000 70%)", maskImage: "linear-gradient(35deg, transparent 15%, #000 70%)" }} />
    </div>
  );
};

export const Wordmark: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.32, fontFamily: C.font, fontWeight: 700, fontSize: size, letterSpacing: "-0.01em", lineHeight: 1 }}>
    <Img src={staticFile("isotipo.png")} style={{ height: size * 1.55, width: "auto" }} />
    <span style={{ color: C.wordmark }}>SUMMIT <span style={{ color: C.drea }}>DREA</span></span>
  </div>
);

// Barrido de vidrio en diagonal (entra y sale)
export const Barrido: React.FC<{ frame: number; s0: number; s1: number; dir?: 1 | -1 }> = ({ frame, s0, s1, dir = 1 }) => {
  const p = interpolate(frame / FPS, [s0, s1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  if (p <= 0 || p >= 1) return null;
  const x = dir === 1 ? -700 + p * 3300 : 2600 - p * 3300;
  return (
    <div style={{ position: "absolute", top: -100, left: x, width: 420, height: 1300, transform: "skewX(-14deg)",
      background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.13) 45%, rgba(255,255,255,.05) 100%)",
      backdropFilter: "blur(14px)", borderLeft: "1px solid rgba(255,255,255,.22)", borderRight: "1px solid rgba(255,255,255,.08)" }} />
  );
};

export const Tarjeta: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: "absolute", left: 167, top: 217, width: 1587, height: 720, borderRadius: 16,
    background: "linear-gradient(160deg, rgba(255,255,255,.085) 0%, rgba(255,255,255,.035) 100%)",
    border: "1px solid rgba(255,255,255,.24)", backdropFilter: "blur(26px)",
    boxShadow: "0 40px 90px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.2)", ...style }}>{children}</div>
);
