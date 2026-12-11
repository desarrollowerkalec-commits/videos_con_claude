// Placa de presentación de orador — tarjeta de vidrio DREA (1920×1080, 6 s). Props = lo único que cambia por orador.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, FPS, Fondo, Barrido, Tarjeta, Wordmark, prog, useFonts } from "./kit";

export type PlacaProps = {
  nombre: string;          // "Vane Monroe" (confirmar escritura con la persona)
  charla: string;          // título de la charla
  kicker?: string;         // default "CHARLA"
  bajada?: string;         // opcional, 1–2 líneas
  foto: string;            // archivo en public/ (ej. "foto.jpg")
  fotoW: number; fotoH: number;           // tamaño original
  caraX: number; caraY: number; recorte: number; // centro de la cara y ancho del recorte, en px de la foto original
  url?: string;
};

export const PlacaOrador: React.FC<PlacaProps> = (p) => {
  useFonts();
  const f = useCurrentFrame(); const t = f / FPS;
  const D = 420; const s = D / p.recorte;
  // tamaños adaptativos: nombres largos y títulos largos no deben desbordar la columna de 880 px
  const nameSize = Math.max(72, Math.min(112, Math.floor(880 / (p.nombre.length * 0.6))));
  const titleSize = p.charla.length <= 60 ? 44 : 38;
  const escena = interpolate(t, [0, 0.45, 5.55, 6], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const salida = interpolate(t, [5.0, 5.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const blurSalida = salida * 18;
  const tarjeta = prog(f, 0.55, 1.15);
  const logo = prog(f, 0.95, 1.5);
  const foto = prog(f, 1.15, 1.95);
  const kick = prog(f, 1.6, 2.1);
  const titulo = prog(f, 2.25, 2.85);
  const baj = prog(f, 2.55, 3.1);
  const url = prog(f, 2.8, 3.3);
  const palabras = p.nombre.split(" ");
  const ang = 200 + t * 18;

  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: C.font, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: escena }}>
        <Fondo frame={f} />
        <Barrido frame={f} s0={0.3} s1={1.15} dir={1} />
        <Tarjeta style={{ opacity: tarjeta, transform: `scale(${0.965 + 0.035 * tarjeta}) translateY(${(1 - tarjeta) * 18}px)`, filter: `blur(${blurSalida}px)` }}>
          <div style={{ position: "absolute", left: 64, top: 48, opacity: logo, filter: `blur(${(1 - logo) * 10}px)` }}><Wordmark size={34} /></div>

          {/* foto circular con anillo en degradé */}
          <div style={{ position: "absolute", left: 90, top: 158, width: D + 20, height: D + 20, borderRadius: "50%",
            background: `conic-gradient(from ${ang}deg, #23D99A, #18C1D1, #C6A94F, #18C1D1, #23D99A)`,
            boxShadow: "0 0 70px rgba(35,217,154,.28)", opacity: foto, transform: `scale(${0.86 + 0.14 * foto})`, filter: `blur(${(1 - foto) * 14}px)` }}>
            <div style={{ position: "absolute", inset: 10, borderRadius: "50%", overflow: "hidden", background: "#0A2B2E" }}>
              <Img src={staticFile(p.foto)} style={{ position: "absolute", width: p.fotoW * s, height: p.fotoH * s,
                left: D / 2 - p.caraX * s, top: D / 2 - p.caraY * s }} />
            </div>
          </div>

          {/* texto */}
          <div style={{ position: "absolute", left: 640, top: 158, width: 880, height: D + 20, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 27, letterSpacing: "0.5em", color: C.kicker, opacity: kick, transform: `translateY(${(1 - kick) * 10}px)` }}>
              {(p.kicker ?? "CHARLA")}
            </div>
            <div style={{ marginTop: 22, display: "flex", flexWrap: "nowrap", whiteSpace: "nowrap", gap: `0 ${Math.round(nameSize * 0.25)}px`, fontWeight: 700, fontSize: nameSize, lineHeight: 1.04, letterSpacing: "-0.02em" }}>
              {palabras.map((w, i) => {
                const q = prog(f, 1.75 + i * 0.14, 2.35 + i * 0.14);
                return <span key={i} style={{ opacity: q, filter: `blur(${(1 - q) * 14}px)`, transform: `translateY(${(1 - q) * 16}px)`,
                  background: C.grad, backgroundSize: `${100 * palabras.length}% 100%`, backgroundPosition: `${(i / Math.max(1, palabras.length - 1)) * 100}% 0`,
                  WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{w}</span>;
              })}
            </div>
            <div style={{ marginTop: 30, width: 72, height: 10, borderRadius: 5, background: C.barrita, opacity: titulo, transform: `scaleX(${titulo})`, transformOrigin: "left" }} />
            <div style={{ marginTop: 30, fontWeight: 500, fontSize: titleSize, lineHeight: 1.18, color: C.texto, opacity: titulo, transform: `translateY(${(1 - titulo) * 14}px)`, textWrap: "balance" as any }}>{p.charla}</div>
            {p.bajada && <div style={{ marginTop: 22, fontWeight: 500, fontSize: 28, lineHeight: 1.3, color: C.bajada, textWrap: "balance" as any, opacity: baj }}>{p.bajada}</div>}
          </div>
        </Tarjeta>
        <div style={{ position: "absolute", top: 952, left: 0, right: 0, textAlign: "center", fontWeight: 500, fontSize: 26, letterSpacing: "0.12em", color: C.url, opacity: url * (1 - salida) }}>
          {p.url ?? "summit.drea.com.ar"}
        </div>
        <Barrido frame={f} s0={5.0} s1={5.7} dir={1} />
      </div>
    </AbsoluteFill>
  );
};
