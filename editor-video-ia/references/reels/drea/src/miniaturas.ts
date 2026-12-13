import type { MiniProps } from "./Miniatura";
export const MINIATURAS: (MiniProps & { id: string })[] = [
  { id: "mini-daniela", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Del CRM", l2: "al ARM", bajada: "Agentes de IA para tu inmobiliaria",
    nombre: "Daniela Werkalec", foto: "fotos/daniela.jpg", pos: "50% 6%" },
  // Victor Olivari — portada de la clase (Hotmart). Foto de 480×480: panel cuadrado para no estirarla.
  { id: "mini-victor", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Tasaciones,", l2: "ventas y alquileres con IA", size: 118,
    bajada: "Cómo usar inteligencia artificial sin dejar de saber tasar", nombre: "Victor Olivari", foto: "fotos/victor.jpg", pos: "50% 20%", panelW: 600, panelH: 600 },
];
