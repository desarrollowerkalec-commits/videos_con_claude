import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, Fondo, Wordmark, useFonts } from "./kit";

export type MiniProps = { kicker: string; l1: string; l2?: string; bajada: string; nombre: string; foto: string; pos?: string; url?: string; size?: number; panelW?: number; panelH?: number; logo?: boolean; panelBg?: string };

// Miniatura 16:9 (1920×1080; YouTube la reduce a 1280×720). Texto a la izquierda, foto a la derecha.
export const Miniatura: React.FC<MiniProps> = ({ kicker, l1, l2, bajada, nombre, foto, pos = "50% 8%", url = "summit.drea.com.ar", size = 190, panelW = 660, panelH = 900, logo = false, panelBg }) => {
  useFonts();
  const grad = { background: C.grad, WebkitBackgroundClip: "text", color: "transparent" } as React.CSSProperties;
  return (
    <AbsoluteFill style={{ fontFamily: C.font }}>
      <Fondo frame={60} />
      <div style={{ position: "absolute", left: 100, top: 80 }}><Wordmark size={46} /></div>

      <div style={{ position: "absolute", left: 100, top: 300, width: 1000 }}>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "0.14em", color: C.kicker }}>{kicker}</div>
        <div style={{ marginTop: 28, fontSize: size, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.035em", ...grad }}>{l1}</div>
        {l2 && <div style={{ fontSize: size, fontWeight: 700, lineHeight: 0.98, whiteSpace: "pre-line", letterSpacing: "-0.035em", color: "#F7FFFF" }}>{l2}</div>}
        <div style={{ width: 150, height: 10, borderRadius: 5, background: C.barrita, margin: "40px 0 34px" }} />
        <div style={{ fontSize: 56, fontWeight: 500, lineHeight: 1.18, color: "#E6ECF2", whiteSpace: "pre-line", textWrap: "balance" as any }}>{bajada}</div>
      </div>

      {/* foto en marco de vidrio */}
      <div style={{ position: "absolute", right: 90, top: (1080 - panelH) / 2, width: panelW, height: panelH, borderRadius: 28, padding: 8,
        background: "linear-gradient(160deg, rgba(8,239,179,.95), rgba(24,193,209,.7) 55%, rgba(198,169,79,.8))",
        boxShadow: "0 40px 90px rgba(0,0,0,.45)" }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 21, overflow: "hidden", background: logo ? (panelBg ?? "#FFFFFF") : undefined }}>
          <Img src={staticFile(foto)} style={{ width: "100%", height: "100%", objectFit: logo ? "contain" : "cover", objectPosition: pos, padding: logo ? 56 : 0, boxSizing: "border-box" }} />
          {!logo && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 260, background: "linear-gradient(0deg, rgba(6,24,28,.92) 0%, rgba(6,24,28,0) 100%)" }} />}
          {!logo && <div style={{ position: "absolute", left: 36, bottom: 32, fontSize: 54, fontWeight: 700, color: "#F7FFFF", letterSpacing: "-0.01em" }}>{nombre}</div>}
        </div>
      </div>
      <div style={{ position: "absolute", left: 100, bottom: 70, fontSize: 30, color: C.url, letterSpacing: "0.04em" }}>{url}</div>
    </AbsoluteFill>
  );
};
