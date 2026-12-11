// Datos OFICIALES de los 9 speakers del Summit DREA 2026 (fuente: summit.drea.com.ar/speakers, 2026-12-11).
// Nombre, rol y título = web. caraX/caraY/recorte = encuadre del círculo, en píxeles de la foto ORIGINAL.
// Fotos: summit.drea.com.ar/assets/fotos/… (ver bajar-fotos.sh). Vane usa fotos que pasó Daniela.
import type { PlacaProps } from "./PlacaOrador";

export type Orador = PlacaProps & { id: string };

export const ORADORES: Orador[] = [
  { id: "daniela", nombre: "Daniela Werkalec", kicker: "APERTURA", charla: "Del CRM al ARM: agentes de IA para tu inmobiliaria",
    bajada: "Directora · Werkalec & Asociados / DREA", foto: "fotos/daniela.jpg", fotoW: 1136, fotoH: 1402, caraX: 557, caraY: 330, recorte: 640 },
  { id: "victor", nombre: "Victor Olivari", kicker: "CHARLA", charla: "Tasaciones, ventas y alquileres con IA",
    bajada: "Abogado y corredor inmobiliario · Especialista en tasaciones con IA", foto: "fotos/victor.jpg", fotoW: 480, fotoH: 480, caraX: 200, caraY: 205, recorte: 400 },
  { id: "vane", nombre: "Vane Monroe", kicker: "ENTREVISTA", charla: "Contexto, nicho y visibilidad: lo que la IA necesita saber de vos",
    bajada: "San Diego, California, EEUU", foto: "escenario.jpg", fotoW: 2000, fotoH: 1333, caraX: 985, caraY: 360, recorte: 620 },
  { id: "leo", nombre: "Leo Larrea Velasco", kicker: "CHARLA", charla: "Marca personal que genera consultas",
    bajada: "Consultor de marca personal y marketing digital", foto: "fotos/leo.jpeg", fotoW: 547, fotoH: 365, caraX: 276, caraY: 180, recorte: 360 },
  { id: "gustavo", nombre: "Gustavo Ortola", kicker: "CHARLA", charla: "InmoRadar: inteligencia de mercado con IA",
    bajada: "Creador de El Método · Socio estratégico de InmoRadar", foto: "fotos/gustavo.jpeg", fotoW: 200, fotoH: 200, caraX: 100, caraY: 90, recorte: 180 },
  { id: "zeke", nombre: "Zeke Novarino", kicker: "CHARLA", charla: "Chief AI Officer: el director de orquesta de la tecnología de tu inmobiliaria",
    bajada: "Ingeniero industrial · Chief AI Officer (CAIO)", foto: "fotos/zeke.png", fotoW: 516, fotoH: 508, caraX: 258, caraY: 254, recorte: 500 },
  { id: "milagros", nombre: "Milagros Bressani", kicker: "CHARLA", charla: "WhatsApp 2027: difusiones que cuidan tu línea y tu presupuesto",
    bajada: "Especialista en WhatsApp Marketing para inmobiliarias", foto: "fotos/milagros.jpg", fotoW: 1122, fotoH: 1402, caraX: 584, caraY: 330, recorte: 640 },
  { id: "marcos", nombre: "Marcos Lewis", kicker: "CHARLA", charla: "Contenido inmobiliario que genera consultas: equipo, drones y formatos",
    bajada: "CEO & Founder · LMTM", foto: "fotos/marcos.jpg", fotoW: 280, fotoH: 280, caraX: 140, caraY: 140, recorte: 280 },
  { id: "nelson", nombre: "Nelson Perdomo", kicker: "CHARLA", charla: "Marketing inmobiliario con IA: cómo captar, vender y operar como empresa en 2027",
    bajada: "Especialista en marketing inmobiliario · Fundador de UMIN", foto: "fotos/nelson.jpg", fotoW: 580, fotoH: 580, caraX: 262, caraY: 160, recorte: 320 },
];
