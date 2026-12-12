# Estilo de marca — DREA · drea.com.ar (formación high ticket) — SISTEMA BASE DE LA FAMILIA DREA

> **Esta es la fuente única** de color, tipografía, subtítulos, logo y fondo de la familia DREA.
> `marcas/summit-drea/estilo.md` **hereda** de acá y solo define lo que cambia (evento, oradores, alcance).
> Del sistema de Daniela Werkalec se hereda solo el PIPELINE (transcribir de verdad, proponer cortes leyendo el
> texto real, stills antes de render, zona segura de Instagram). **No** se heredan colores, fuentes, karaoke,
> remate en cascada ni placa final de Daniela: DREA tiene identidad propia.

Tono de marca: ambicioso, profesional, orientado a la transformación. Es **formación high ticket**: la estética
tiene que transmitir criterio y precio alto (sobria, tecnológica, mucho aire), no urgencia ni "oferta". Nada de
estética de lanzamiento barato: sin explosiones, sin emojis en pantalla, sin amarillo gritón.

## Referencia visual

`marcas/summit-drea/referencia/speaker-slide.webp` → placa de orador hecha por Daniela (1671×941, 16:9). Es la
estética a respetar. Ojo: es una **diapositiva con texto encima**, no el fondo limpio. Para usarlo como fondo en
video hace falta el **fondo SIN texto** (ver Pendientes).

Elementos: isotipo "D" en líneas de circuito + wordmark en blanco y verde menta · nombre con degradé
verde → cian → amarillo · rol en blanco bold · barrita amarilla · bajada en blanco · fondo azul petróleo con
**ola de luz neón** abajo (sube de izquierda a derecha).

## Color (medido sobre la placa de referencia)

| Uso | Hex | Nota |
|---|---|---|
| **Fondo base** (azul petróleo profundo) | **`#012A47`** | degradé radial: más oscuro arriba, más claro al centro |
| Fondo medio | `#01395B` | zona central del degradé |
| Fondo hacia la ola | `#00405A` | esquina inferior derecha |
| **Acento principal (verde menta neón)** | **`#08EFB3`** | "DREA", isotipo, palabras clave, bordes |
| Verde del isotipo | `#00F0A0` | casi igual; usar `#08EFB3` en gráficos |
| Ola · núcleo de luz | `#73EDD8` | línea más brillante de la ola |
| Ola · cuerpo | `#01D1BD` | turquesa de la ola |
| Ola · lado izquierdo (halo suave) | `#01746B` | verde profundo a la izquierda |
| **Cian** | `#00F0F8` | segunda mitad del degradé del nombre |
| **Verde nombre** | `#00C848` | primera mitad del degradé del nombre |
| **Amarillo (acento cálido)** | `#F8C810` | barrita bajo el rol; remate del degradé: `#FAE46E` |
| Texto | `#F7FFFF` | blanco ligeramente frío |

- Degradé de **nombres/titulares destacados**: `linear-gradient(90deg, #00C848 0%, #00F0F8 55%, #FAE46E 100%)`
  como relleno del texto (background-clip: text).
- El amarillo se usa **poco**: barrita y cierre del degradé. No como color de subtítulo.
- Sin negro puro: lo más oscuro es `#012A47`.

## Tipografía

| Uso | Fuente | Archivo |
|---|---|---|
| **Títulos** (nombres, titulares, rótulos) | **Space Grotesk Bold 700** | `editor-video-ia/assets/fonts/SpaceGrotesk-700.ttf` |
| Texto de apoyo (rol, bajada) | Space Grotesk Medium 500 / Regular 400 | `SpaceGrotesk-500.ttf`, `SpaceGrotesk-400.ttf` |

Space Grotesk es **SIL OFL** (uso comercial libre, bajada de Google Fonts). Se carga con FontFace desde
`public/fonts/` del proyecto Remotion. En la placa de referencia la bajada se ve con una grotesca tipo Inter, no
Space Grotesk; **para video se unifica todo en Space Grotesk** salvo que Daniela diga lo contrario.

## Subtítulos (propuesta — validar con un clip)

> Supuesto mío, no decidido: Daniela fijó la fuente de títulos; los subtítulos quedan como propuesta.

- **Space Grotesk Bold**, `#F7FFFF`, sentence case, **por frase** (sin karaoke): 2 líneas máx., 4–7 palabras por
  línea. En contenido de charla/formación el karaoke palabra por palabra cansa y distrae del orador.
- **Palabra clave** (1 por frase, no más): `#08EFB3`, mismo peso. Sin script ni fuente aparte.
- Sombra suave oscura (`0 4px 14px rgba(1,20,36,.65)`); **sin caja de fondo**.
- Posición **16:9 (1920×1080):** centrados, y ≈ 82–90 % del alto, ancho máx. ≈ 70 %, ~52 px.
- Posición **9:16 (1080×1920):** centrados, y ≈ 62 % del alto, ~72 px. Zona segura: nada debajo de y ≈ 1500 ni a la
  derecha de x ≈ 940; arriba libre hasta y ≈ 250.

## Logo

- Isotipo "D" (líneas de circuito) + wordmark: **SUMMIT** en blanco y **DREA** en verde menta (versión Summit).
  La versión de **DREA a secas** (drea.com.ar) puede variar: **a confirmar con Daniela** si es el mismo isotipo
  con solo "DREA".
- **Isotipo "D" (listo, sacado de la diapositiva `presentacion_IA_Visual_Inmobiliaria_2026_SEPT`):**
  `editor-video-ia/assets/logos/drea-isotipo-menta.png` (`#08EFB3`) y `drea-isotipo-blanco.png` (`#F7FFFF`),
  1200×1200 con transparencia. Ojo: el original es un **raster de 300×300** (en la diapositiva era gris, para
  fondo claro); lo recoloreé desde su máscara y lo escalé ×4 con bordes afilados. Sirve hasta ~400 px de ancho; para
  más grande o impresión hace falta el **vector** original.
- **Wordmark** ("SUMMIT DREA" / "DREA" en texto): **NO está en esa diapositiva**. Hasta tener el archivo, sale de
  la pieza de video del espacio publicitario (isotipo + texto en Space Grotesk Bold) o se escribe en fuente.
  Pendiente: `drea-logo.png` y `summit-drea-logo.png` completos.

## Tarjeta de vidrio (placa oficial de presentación — pieza "Inicio Espacio Publicitario v2")

Pieza hecha por Daniela con Claude en el chat (5 s, 1920×1080, 30 fps, H.264 + audio). **El código original no
está en este repo**: se reconstruye en Remotion desde estas medidas. Referencias: `marcas/drea/referencia/
placa-vidrio-fotograma.png` (fotograma a los 3 s) y `placa-vidrio-secuencia.png` (hoja de contactos).

**Geometría (1920×1080):**
- Tarjeta: x 167→1754, y 217→937 (**1587×720**, ≈ 83 % × 67 % del cuadro), radio ≈ 16 px, borde de 1 px
  translúcido (`rgba(255,255,255,.25)` aprox.), relleno vidrio esmerilado (backdrop-blur) casi transparente;
  dentro se ve el bokeh del fondo. Centrada en x, algo baja en y (el centro de la tarjeta cae en y ≈ 577).
- Logo (isotipo + wordmark) centrado arriba, y ≈ 250→375, isotipo ≈ 130 px de alto.
- Kicker "INICIO DEL": caps, tracking muy abierto (~0.5 em), ≈ 28 px, y ≈ 480, verde `#2ECB96`.
- Titular: Space Grotesk **Bold ≈ 130 px**, y ≈ 540→660. Primera palabra `#E6ECF2`; segunda con degradé.
- Bajada: Space Grotesk Regular ≈ 38 px, `#8DA8B5`, y ≈ 708.
- URL: **fuera y debajo de la tarjeta**, y ≈ 952, ≈ 26 px, tracking abierto, `#758B97`.

**Color en esta pieza (más apagado que la placa de orador; usar esta variante dentro de la tarjeta de vidrio):**
- Isotipo `#1EC985`, "DREA" `#12C07D`, "SUMMIT" `#EFF1F5`.
- Degradé de la palabra destacada, de izq. a der.: `#23D99A` → `#1FD2B2` → `#1ACBC1` → `#18C1D1` → `#50B8AE` →
  `#A7AE65` → `#C6A94F` (cierra en **ámbar apagado**, no en amarillo vivo).
- Fondo: negro azulado `#0E3030` con bokeh verde `#1D4443` a la izquierda y azul petróleo a la derecha.

**Línea de tiempo (aprox.):**
| t | evento |
|---|---|
| 0.0 s | negro |
| 0.3–0.8 s | entra desde negro; **barrido de vidrio en diagonal** cruza el cuadro y deja la tarjeta |
| 0.8–1.2 s | el logo aparece (isotipo se dibuja/se enfoca, luego el texto) |
| 1.2–1.8 s | titular entra con **blur → nítido**, palabra por palabra |
| 1.8–2.3 s | bajada y URL hacen fade-in |
| 2.3–4.2 s | sostiene (bokeh se mueve despacio) |
| 4.2–4.8 s | un segundo barrido de vidrio en diagonal borra el texto con blur |
| 4.8–5.0 s | a negro |

Audio: tiene pista de sonido propia (promedio −14 dB, pico −0.9 dB). **Revisar el nivel antes de mezclarlo** con la
voz de un orador.

**Reuso para placa de orador:** misma tarjeta, la foto del orador en círculo a la izquierda o arriba del nombre,
nombre con degradé, rol en blanco, barrita amarilla; el patrón de bloques esfumado detrás.

## Placa de cierre de charla

Misma tarjeta de vidrio, animación y sonido que la de presentación (`drea-placa-sonido.wav`), **sin foto y con el mensaje
centrado** (el titular va a ancho completo, ≈ 100 px). Estructura: kicker ("EL DESAFÍO", "EN RESUMEN"…) · titular de
1–2 líneas con degradé · barrita amarilla · bajada de 1–2 líneas · firma abajo ("Nombre · título de la charla") · URL
fuera de la tarjeta. **El texto sale de lo que el orador dijo en el cierre de su charla** (cita y tiempo en
`editor-video-ia/references/reels/drea/src/cierres.ts`), nunca inventado. Componente: `PlacaCierre.tsx`.
Daniela (Del CRM al ARM): "Deleguen lo repetitivo. Potencien lo humano." + desafío de 30 días [0:40:03–0:41:36].

## Patrón de bloques "esfumado"

- Es el isotipo ampliado y repetido en diagonal (bloques con curvas cóncavas), usado como **textura de fondo**.
- Archivo: `editor-video-ia/assets/logos/drea-patron-bloques.png` (1000×1000, transparente, color `#98D0B8`).
  En la diapositiva original va al **≈ 20 % de opacidad** sobre blanco; sobre el azul petróleo usar **6–12 %**.
- Uso: una o dos tiras grandes cortadas por el borde (nunca centradas), en diagonal ascendente hacia la derecha
  (igual que la ola), con **blur suave y máscara de degradé** para que se esfume hacia el centro. Nunca detrás del
  texto principal ni del subtítulo.
- Posición en clip: esquina **superior izquierda**, ancho ≈ 18 % del cuadro en 16:9; en 9:16 ≈ 38 % del ancho,
  dentro de la zona segura (y ≥ 250). Fijo durante todo el clip.

## Rótulo de persona (lower-third)

Nombre en Space Grotesk Bold con el degradé de nombre · rol en blanco Medium · barrita amarilla `#F8C810`
(72×10 px, redondeada) · bajada opcional. Aparece 4–5 s al empezar cada clip (fade + leve desplazamiento).

## Fondo y placas

- Fondo = el que armó Daniela (azul petróleo + ola neón): placas de apertura/cierre, rótulos sin cámara, bandas
  al reencuadrar 16:9 → 9:16.
- Reencuadre 16:9 → 9:16 de un Zoom: **recuadro de la persona arriba (bordes redondeados, borde fino `#08EFB3`)
  sobre el fondo de marca**, subtítulos debajo. Evita recortar a la fuerza caras de Zoom mal encuadradas.
- Placa final: **logo + URL de la marca** (drea.com.ar / summit.drea.com.ar) sobre el fondo. Sin firma personal.

## ⚠️ Pendiente

| Dato | Estado |
|---|---|
| **Fondo limpio sin texto** (PNG/MP4 en 16:9; ideal también 9:16) | Daniela pasó solo la placa con texto |
| **Logos** DREA y Summit DREA en PNG transparente (completo + isotipo) | a pasar |
| ¿DREA usa el mismo isotipo y paleta, o hay variantes para la formación? | a confirmar |
| Formato de salida por pieza: 16:9 y/o 9:16 | a definir por proyecto |
| Subtítulos: frase vs. karaoke | a validar con el primer clip |
| Música de marca para contenido promocional de DREA | ninguna por ahora |
