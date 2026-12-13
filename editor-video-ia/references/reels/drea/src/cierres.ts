// Placas de CIERRE (texto tomado de lo que el orador dijo; tiempos del .vtt entre corchetes).
import type { CierreProps } from "./PlacaCierre";
export type Cierre = CierreProps & { id: string };

export const CIERRES: Cierre[] = [
  // Daniela Werkalec — [0:40:03] "un desafío de los treinta días o menos, identifiquen todas las tareas que puedan ser delegables
  // y empiecen a probar…" · [0:41:17] "deleguen lo repetitivo, digitalicen todo el conocimiento usando estos agentes" · [0:41:36] "potencien lo humano".
  { id: "cierre-daniela", kicker: "EL DESAFÍO", lineas: ["Deleguen lo repetitivo.", "Potencien lo humano."],
    bajada: "En 30 días o menos, identifiquen las tareas que pueden delegar y empiecen a armar sus primeros agentes de IA.",
    firma: "Daniela Werkalec · Del CRM al ARM: agentes de IA para tu inmobiliaria" },
  // Victor Olivari — [1:41:12] "El profesional que incorpora … inteligencia artificial no se vuelve menos humano" ·
  // [1:41:31] "Nos volvemos más disponibles, también nos volvemos más precisos y, por supuesto, eso nos vuelve más confiables" ·
  // [1:41:05] "yo soy un defensor del ser humano" · [1:37:14] "una nueva especie inmobiliaria". (Subtítulo automático de Zoom: verificar contra audio.)
  { id: "cierre-victor", kicker: "LA IDEA CENTRAL", lineas: ["Más disponibles.", "Más precisos.", "Más confiables."],
    bajada: "El profesional que incorpora inteligencia artificial no se vuelve menos humano.",
    firma: "Victor Olivari · Tasaciones, ventas y alquileres con IA" },
  // Vane Monroe — [2:26:00] "no tengan miedo, crean en ustedes mismos, empiecen por algo, paso a pasito, todo es un proceso, como en la vida,
  // es mejor empezar con miedo a jamás empezar" · [2:19:50] "pícale el botón, ¿qué te va a pasar? Nada". (Subtítulo automático de Zoom: verificar contra audio.)
  { id: "cierre-vane", kicker: "SU MENSAJE FINAL", lineas: ["Es mejor empezar con miedo", "que jamás empezar."],
    bajada: "Paso a pasito: todo es un proceso, como en la vida.",
    firma: "Vane Monroe · Contexto, nicho y visibilidad: lo que la IA necesita saber de vos" },
];
