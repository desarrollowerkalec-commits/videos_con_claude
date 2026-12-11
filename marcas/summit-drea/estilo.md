# Estilo de marca — Summit DREA · summit.drea.com.ar

> **Herencia:** esta marca usa TODO el sistema visual de `marcas/drea/estilo.md` (paleta azul petróleo + verde
> menta, Space Grotesk, subtítulos por frase, logo, rótulo de persona, fondo con ola neón, reencuadre 9:16).
> **Leer PRIMERO `marcas/drea/estilo.md`.** Acá solo va lo que CAMBIA. Si un dato no está en este archivo, se toma
> del de DREA (y del pipeline de Daniela Werkalec).

Tono: evento con varios oradores, ambicioso y profesional. No es una voz personal: Daniela aparece como **Host**
(a veces oradora), no como "la cara de la marca" por defecto.

## Alcance de la edición (decidido con Daniela)

Material fuente: grabaciones de Zoom de varias horas (~7 h el primer bruto). Trabajo pedido: **solo cortes +
subtítulos + logo**.

- **SÍ:** cortar clips con sentido, subtitular, logo Summit DREA, rótulo de orador (nombre + rol) al empezar.
- **NO (salvo pedido expreso):** remate en cascada, motion graphics line-art, placas animadas, B-roll, música.
  Es contenido de charla: la voz del orador manda.
- Música: **ninguna** → `render.sh <carpeta> "$PWD/<carpeta>/Clip.mp4" none`.

## Lo propio de Summit

- Logo: versión **SUMMIT** (blanco) + **DREA** (verde menta) → `summit-drea-logo.png` (pendiente).
- Referencia: `marcas/summit-drea/referencia/speaker-slide.webp` (placa de orador de Daniela, "Host").
- Placa final: logo Summit DREA + `summit.drea.com.ar`.
- **Nombres y roles de oradores se confirman con Daniela** (Whisper escribe mal los nombres propios; no deducirlos
  de la transcripción). Ideal: agenda con orador y horario.

## Fuente de texto: la transcripción de Zoom (no Whisper)

Daniela pasó el `.vtt` de toda la grabación (`marcas/summit-drea/transcripcion/summit-2026-12-10.vtt`) y el mapa del
día está en `marcas/summit-drea/programa.md`. **Títulos, hooks y bajadas salen de lo que realmente se dijo**, con
tiempo y cita. Reglas: (1) subtitulado automático sin etiquetas de quién habla: confirmar contra audio antes de
atribuir una frase; (2) nombres y marcas mal escritos: usar los del programa oficial (summit.drea.com.ar); (3)
afirmaciones del orador que no se pueden verificar van atribuidas ("según X"), nunca como dato de la marca.
Si el título oficial de la web no coincide con lo que se dijo, **lo decide Daniela** (en Vane Monroe eligió el del contenido).

Plantilla de la placa de orador (Remotion): `editor-video-ia/references/reels/drea/` (props: nombre, charla, foto y
punto de la cara; kicker "ENTREVISTA" o "CHARLA" según el formato). Para renderizar: copiar `src/` a
`edicion-xxx/remotion/`, enlazar `node_modules` del motor y poner en `public/`: `fonts/SpaceGrotesk-*.ttf`,
`isotipo.png` (= `drea-isotipo-menta-recorte.png`), `patron.png` (= `drea-patron-bloques.png`) y la foto.

## Pipeline específico (Zoom largo)

1. Reducir el archivo en la compu de Daniela (720p, audio AAC 96k) y partirlo en bloques de 30–60 min.
2. Una sesión por bloque. `prep.py` transcribe de verdad; **no inventar** cortes ni texto.
3. Proponer **tabla de clips** (título, tramos, duración, gancho, orador) y esperar el OK.
4. Editar con el estilo DREA → `stills.sh` → `render.sh` con música `none`.
5. Un clip aprobado fija los subtítulos definitivos y se anota en `marcas/drea/estilo.md`.

## ⚠️ Pendiente (propio de Summit)

| Dato | Estado |
|---|---|
| Logo Summit DREA en PNG transparente | a pasar (ver también `marcas/drea/estilo.md`) |
| Lista de oradores, roles y horarios de la agenda | a pasar |
| Formato de salida de los clips (16:9 y/o 9:16) | a definir |
