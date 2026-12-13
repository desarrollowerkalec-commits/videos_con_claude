import type { MiniProps } from "./Miniatura";
export const MINIATURAS: (MiniProps & { id: string })[] = [
  { id: "mini-daniela", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Del CRM", l2: "al ARM", bajada: "Agentes de IA para tu inmobiliaria",
    nombre: "Daniela Werkalec", foto: "fotos/daniela.jpg", pos: "50% 6%" },
  // Victor Olivari — portada de la clase (Hotmart). Foto de 480×480: panel cuadrado para no estirarla.
  { id: "mini-victor", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Tasaciones,", l2: "ventas y alquileres con IA", size: 118,
    bajada: "Cómo usar inteligencia artificial sin dejar de saber tasar", nombre: "Victor Olivari", foto: "fotos/victor.jpg", pos: "50% 20%", panelW: 600, panelH: 600 },
  // Vane Monroe — título B (contenido real de la charla), no el de la web.
  { id: "mini-vane", kicker: "SUMMIT DREA 2026 · ENTREVISTA", l1: "Lo que la IA", l2: "necesita saber\nde vos", size: 118,
    bajada: "Contexto, nicho y visibilidad", nombre: "Vane Monroe", foto: "escenario.jpg", pos: "48% 30%" },
  // Leo Larrea Velasco — gancho [3:18:39] "Si no te conocen, ¿cómo te van a contratar?" (subtítulo automático: verificar contra audio).
  { id: "mini-leo", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Si no te conocen,", l2: "¿cómo te van a\ncontratar?", size: 118,
    bajada: "Marca personal que genera consultas", nombre: "Leo Larrea Velasco", foto: "fotos/leo.jpeg", pos: "50% 30%", panelW: 600, panelH: 600 },
  // Gustavo Ortola — gancho [4:09:39] "pensar estratégicamente implica ver lo que otros no ven…" (subtítulo automático: verificar contra audio).
  // Foto de 200×200: marco chico para no pixelarla.
  { id: "mini-gustavo", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Ver lo que otros", l2: "no ven.", size: 130,
    bajada: "InmoRadar: inteligencia de mercado con IA", nombre: "Gustavo Ortola", foto: "fotos/gustavo.jpeg", pos: "50% 30%", panelW: 480, panelH: 480 },
  // Zeke Novarino — gancho [4:53:39] "el consejo principal es: hacé algo mañana, algo" (subtítulo automático: verificar contra audio). Foto 516×508.
  { id: "mini-zeke", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Hacé algo", l2: "mañana. Algo.", size: 140,
    bajada: "Chief AI Officer:\nel director de orquesta de la\ntecnología de tu inmobiliaria", nombre: "Zeke Novarino", foto: "fotos/zeke.png", pos: "50% 25%", panelW: 560, panelH: 560 },
  // Milagros Bressani — gancho [5:43:33] "conversaciones, no difusión" (subtítulo automático: verificar contra audio). Foto 1122×1402.
  { id: "mini-milagros", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Conversaciones,", l2: "no difusión.", size: 128,
    bajada: "WhatsApp para inmobiliarias:\nplantillas y CRM\nque cuidan tu número", nombre: "Milagros Bressani", foto: "fotos/milagros.jpg", pos: "50% 25%", panelW: 600, panelH: 720 },
  // Marcos Lewis — gancho [5:53:48] "tiene que tener definido previamente el para qué y para quién" (subtítulo automático: verificar contra audio). Foto 280×280 (la más chica: marco chico para no pixelar).
  { id: "mini-marcos", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Antes de filmar:", l2: "¿para qué y\npara quién?", size: 112,
    bajada: "Video inmobiliario:\nestrategia, equipo, drones e IA", nombre: "Marcos Lewis", foto: "fotos/marcos.jpg", pos: "50% 25%", panelW: 380, panelH: 380 },
  // 2clics (sponsor) — gancho [6:08:05] "hago un clic, elijo página web y 2 clics y listo, difundido" (subtítulo automático: verificar contra audio). Sin foto: va el logo oficial sobre panel blanco.
  { id: "mini-2clics", kicker: "SUMMIT DREA 2026 · SPONSOR", l1: "Cargá una vez.", l2: "Difundí con\ndos clics.", size: 116,
    bajada: "Propiedades, portales y consultas\nen un solo lugar", nombre: "2clics", foto: "logos/2clics-logo-recorte.png", pos: "50% 50%", panelW: 600, panelH: 360, logo: true },
  // GFI — gancho: cierre del video [8:50] "De colega a colega crecemos todos" (audio transcripto con Whisper). Logo oficial sobre panel negro.
  { id: "mini-gfi", kicker: "SUMMIT DREA 2026 · PRESENTACIÓN", l1: "De colega", l2: "a colega.", size: 150,
    bajada: "Grupo Foro Inmobiliario:\nla plataforma de los\ncorredores matriculados", nombre: "GFI", foto: "logos/gfi-logo.png", pos: "50% 50%", panelW: 560, panelH: 560, logo: true, panelBg: "#000000" },
  // Nelson Perdomo — gancho [7:02:49] "Llévense esta palabra: simplicidad" (subtítulo automático: verificar contra audio). Foto 580×580.
  { id: "mini-nelson", kicker: "SUMMIT DREA 2026 · CLASE", l1: "Llevate una palabra:", l2: "simplicidad.", size: 104,
    bajada: "Marca, tráfico, automatización\ny escala: el Método Inercia con IA", nombre: "Nelson Perdomo", foto: "fotos/nelson.jpg", pos: "50% 22%", panelW: 520, panelH: 560 },
];
