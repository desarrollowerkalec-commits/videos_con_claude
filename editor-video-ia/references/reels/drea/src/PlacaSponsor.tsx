// Placa de apertura de sponsor — tarjeta de vidrio DREA (1920×1080, 6 s). Sin logo oficial: monograma "2" con dos pulsos de "clic".
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, FPS, Fondo, Barrido, Tarjeta, Wordmark, prog, useFonts } from "./kit";

export type SponsorProps = {
  nombre: string;        // "2Clics"
  monograma: string;     // "2" (se usa si no hay ícono)
  icono?: string;        // PNG en public/ (logo oficial recortado); si está, va sobre disco blanco
  kicker?: string;       // default "SPONSOR DEL SUMMIT"
  descriptor: string;    // qué hace, una línea
  bajada?: string;       // quién presenta
  clics?: number[]; // segundos en que ocurre cada clic (opcional)
  icoBg?: string;        // fondo del disco cuando hay ícono (default blanco)
  icoW?: number;         // ancho del ícono dentro del disco (default 270)
  url?: string;
};

export const PlacaSponsor: React.FC<SponsorProps> = (p) => {
  useFonts();
  const f = useCurrentFrame(); const t = f / FPS;
  const D = 420;
  const escena = interpolate(t, [0, 0.45, 5.55, 6], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const salida = interpolate(t, [5.0, 5.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tarjeta = prog(f, 0.55, 1.15);
  const logo = prog(f, 0.95, 1.5);
  const disco = prog(f, 1.0, 1.7);
  const kick = prog(f, 1.9, 2.4);
  const titulo = prog(f, 2.2, 2.9);
  const desc = prog(f, 2.7, 3.3);
  const baj = prog(f, 3.0, 3.6);
  const url = prog(f, 3.2, 3.7);
  const ang = 200 + t * 18;
  // pulso de clic: aro que se expande y se desvanece; el disco "se hunde" un instante
  const pulso = (t0: number) => {
    const q = (t - t0) / 0.7;
    return q < 0 || q > 1 ? null : q;
  };
  const hundir = (p.clics ?? []).reduce((a, c) => { const q = (t - c) / 0.18; return q >= 0 && q <= 1 ? Math.max(a, Math.sin(q * Math.PI)) : a; }, 0);
  const letras = p.nombre.split("");

  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: C.font, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: escena }}>
        <Fondo frame={f} />
        <Barrido frame={f} s0={0.3} s1={1.15} dir={1} />
        <Tarjeta style={{ opacity: tarjeta, transform: `scale(${0.965 + 0.035 * tarjeta}) translateY(${(1 - tarjeta) * 18}px)`, filter: `blur(${salida * 18}px)` }}>
          <div style={{ position: "absolute", left: 64, top: 48, opacity: logo, filter: `blur(${(1 - logo) * 10}px)` }}><Wordmark size={34} /></div>

          {/* disco con monograma y dos pulsos de clic */}
          <div style={{ position: "absolute", left: 90, top: 158, width: D + 20, height: D + 20 }}>
            {(p.clics ?? []).map((c, i) => {
              const q = pulso(c); if (q === null) return null;
              const e = 1 - Math.pow(1 - q, 3);
              return <div key={i} style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "5px solid #23D99A", opacity: (1 - q) * 0.9, transform: `scale(${1 + e * 0.38})` }} />;
            })}
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: disco, filter: `blur(${(1 - disco) * 14}px)`,
              transform: `scale(${(0.86 + 0.14 * disco) * (1 - 0.045 * hundir)})`,
              background: `conic-gradient(from ${ang}deg, #23D99A, #18C1D1, #C6A94F, #18C1D1, #23D99A)`, boxShadow: "0 0 70px rgba(35,217,154,.28)" }}>
              <div style={{ position: "absolute", inset: 10, borderRadius: "50%", overflow: "hidden", background: p.icono ? (p.icoBg ?? "#FFFFFF") : "linear-gradient(160deg,#0C3A3F,#08242B)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {p.icono ? <Img src={staticFile(p.icono)} style={{ width: p.icoW ?? 270, height: "auto" }} /> : <span style={{ fontWeight: 700, fontSize: 250, lineHeight: 1, letterSpacing: "-0.04em", background: C.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{p.monograma}</span>}
              </div>
            </div>
          </div>

          {/* texto */}
          <div style={{ position: "absolute", left: 640, top: 158, width: 880, height: D + 20, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 27, letterSpacing: "0.5em", color: C.kicker, opacity: kick, transform: `translateY(${(1 - kick) * 10}px)` }}>{p.kicker ?? "SPONSOR DEL SUMMIT"}</div>
            <div style={{ marginTop: 22, display: "flex", whiteSpace: "nowrap", fontWeight: 700, fontSize: 136, lineHeight: 1.04, letterSpacing: "-0.02em" }}>
              {letras.map((ch, i) => {
                const q = prog(f, 1.75 + i * 0.07, 2.3 + i * 0.07);
                return <span key={i} style={{ opacity: q, filter: `blur(${(1 - q) * 14}px)`, transform: `translateY(${(1 - q) * 16}px)`,
                  background: C.grad, backgroundSize: `${100 * letras.length}% 100%`, backgroundPosition: `${(i / Math.max(1, letras.length - 1)) * 100}% 0`,
                  WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{ch}</span>;
              })}
            </div>
            <div style={{ marginTop: 30, width: 72, height: 10, borderRadius: 5, background: C.barrita, opacity: titulo, transform: `scaleX(${titulo})`, transformOrigin: "left" }} />
            <div style={{ marginTop: 30, fontWeight: 500, fontSize: 42, lineHeight: 1.18, color: C.texto, opacity: desc, transform: `translateY(${(1 - desc) * 14}px)`, textWrap: "balance" as any }}>{p.descriptor}</div>
            {p.bajada && <div style={{ marginTop: 22, fontWeight: 500, fontSize: 28, lineHeight: 1.3, color: C.bajada, opacity: baj }}>{p.bajada}</div>}
          </div>
        </Tarjeta>
        <div style={{ position: "absolute", top: 952, left: 0, right: 0, textAlign: "center", fontWeight: 500, fontSize: 26, letterSpacing: "0.12em", color: C.url, opacity: url * (1 - salida) }}>{p.url ?? "summit.drea.com.ar"}</div>
        <Barrido frame={f} s0={5.0} s1={5.7} dir={1} />
      </div>
    </AbsoluteFill>
  );
};
