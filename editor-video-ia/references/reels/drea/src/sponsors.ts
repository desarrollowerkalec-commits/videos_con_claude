// Placas de sponsors del Summit DREA 2026. Contenido de la placa = lo que el sponsor dijo en su presentación.
import type { SponsorProps } from "./PlacaSponsor";

export const SPONSORS: (SponsorProps & { id: string })[] = [
  // 2Clics — presentación pregrabada [6:05:18 → 6:14:33] (el host la presenta a las 6:05:18; habla Hernán, cofundador, desde 6:06:26).
  // OJO: programa.md lista "GFI (Rosario)" en ese tramo y "2Clics" en 3:54:26; el .vtt muestra a 2Clics a las 6:06. Logo oficial pasado por Daniela (assets/logos/2clics-logo.png); en la placa va el ícono sobre disco blanco.
  { id: "sponsor-2clics", nombre: "2clics", monograma: "2", icono: "logos/2clics-icono.png", kicker: "SPONSOR DEL SUMMIT",
    descriptor: "Cargá, difundí y gestioná tus propiedades y consultas en un solo lugar",
    bajada: "Presenta Hernán, cofundador", clics: [1.55, 2.0] },
  // GFI · Grupo Foro Inmobiliario — video enviado por Daniela (GFI.mp4, 9 min), transcripto con Whisper. Placa con lo que ellos dicen de sí mismos.
  { id: "sponsor-gfi", nombre: "GFI", monograma: "GFI", icono: "logos/gfi-logo.png", icoBg: "#000000", icoW: 330, kicker: "PRESENTA SU PLATAFORMA",
    descriptor: "La plataforma de los corredores inmobiliarios matriculados",
    bajada: "Grupo Foro Inmobiliario · 13 años de colega a colega", url: "summit.drea.com.ar" },
];
