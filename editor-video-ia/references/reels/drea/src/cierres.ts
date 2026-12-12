// Placas de CIERRE (texto tomado de lo que el orador dijo; tiempos del .vtt entre corchetes).
import type { CierreProps } from "./PlacaCierre";
export type Cierre = CierreProps & { id: string };

export const CIERRES: Cierre[] = [
  // Daniela Werkalec — [0:40:03] "un desafío de los treinta días o menos, identifiquen todas las tareas que puedan ser delegables
  // y empiecen a probar…" · [0:41:17] "deleguen lo repetitivo, digitalicen todo el conocimiento usando estos agentes" · [0:41:36] "potencien lo humano".
  { id: "cierre-daniela", kicker: "EL DESAFÍO", lineas: ["Deleguen lo repetitivo.", "Potencien lo humano."],
    bajada: "En 30 días o menos, identifiquen las tareas que pueden delegar y empiecen a armar sus primeros agentes de IA.",
    firma: "Daniela Werkalec · Del CRM al ARM: agentes de IA para tu inmobiliaria" },
];
