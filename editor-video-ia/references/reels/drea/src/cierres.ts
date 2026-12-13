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
  // Leo Larrea Velasco — [3:51:17] "qué nos hace distinto, cuál es nuestro diferencial y seguir trabajando para construir ese diferencial" ·
  // [3:51:33] "ver realmente si lo que yo creo que me diferencia es lo que las personas perciben". (Subtítulo automático: verificar contra audio.)
  { id: "cierre-leo", kicker: "EN RESUMEN", lineas: ["¿Qué nos hace distintos?", "Seguí construyéndolo."],
    bajada: "Y validarlo con lo que las personas realmente perciben, no con lo que creemos.",
    firma: "Leo Larrea Velasco · Marca personal que genera consultas" },
  // Gustavo Ortola — [4:09:39] "pensar estratégicamente implica ver lo que otros no ven para hacer lo que otros no esperan que hagamos" (lo presenta como
  // algo que "siempre muestro") · [4:08:24] "mucha mente digital, mucho método, pero mucho corazón" · [4:08:39] "el inmobiliario necesita cara".
  // Subtítulo automático de Zoom: verificar contra audio. (Reemplaza la versión anterior "Trabajar en red…", que salía de una charla de tendencias.)
  { id: "cierre-gustavo", kicker: "SU IDEA", lineas: ["Ver lo que otros no ven,", "hacer lo que otros no esperan."],
    bajada: "Mucha mente digital, mucho método y mucho corazón: el inmobiliario necesita cara.",
    firma: "Gustavo Ortola · InmoRadar: inteligencia de mercado con IA" },
  // Zeke Novarino — [4:53:39] "el consejo principal es: hacé algo mañana, algo" · [4:56:43] "no es que la IA haga magia, es que tiene acceso a herramientas
  // y datos" · [4:56:28] "2 horitas, 3 horitas de ponerse a pensar y a implementar esos primeros casos". Subtítulo automático de Zoom: verificar contra audio.
  // (Reemplaza la versión anterior "Encontrá tu nicho. Armalo a medida.")
  { id: "cierre-zeke", kicker: "SU CONSEJO", lineas: ["Hacé algo mañana.", "Algo."],
    bajada: "No es que la IA haga magia: es que tiene acceso a herramientas y datos.",
    firma: "Zeke Novarino · Chief AI Officer (CAIO)" },
  // Milagros Bressani — [5:43:33] "conversaciones, no difusión… El tipo de WhatsApp correcto, las plantillas bien utilizadas y un CRM que cuide su número".
  { id: "cierre-milagros", kicker: "PARA LLEVARTE", lineas: ["Conversaciones,", "no difusión."],
    bajada: "El WhatsApp correcto, las plantillas bien utilizadas y un CRM que cuide tu número.",
    firma: "Milagros Bressani · WhatsApp 2027: difusiones que cuidan tu línea y tu presupuesto" },
  // Marcos Lewis — [6:04:22] "no es necesariamente hacer contenido en volumen sino más bien en calidad y en profundidad del para qué lo estoy haciendo".
  { id: "cierre-marcos", kicker: "PARA LLEVARTE", lineas: ["Calidad y profundidad,", "no solo volumen."],
    bajada: "Antes de filmar, saber para qué hacés cada video.",
    firma: "Marcos Lewis · CEO & Founder, LMTM" },
  // Nelson Perdomo — [7:18:46] "recuerden que conocimientos sin acción es pérdida de tiempo, así que apliquen todo lo que dieron".
  { id: "cierre-nelson", kicker: "PARA LLEVARTE", lineas: ["Conocimiento sin acción", "es pérdida de tiempo."],
    bajada: "Volvé a ver las grabaciones y aplicá lo que viste.",
    firma: "Nelson Perdomo · Marketing inmobiliario con IA en 2027" },
  // 2clics (sponsor) — [6:06:36–6:06:51] "cargar todas tus propiedades y difundirlas en los principales portales… todas las consultas que recibas van a ir a parar a la misma aplicación. Todo centralizado en un mismo lugar" (subtítulo automático: verificar contra audio). Cierre de su demo: 6:13:54–6:14:19 (QR de registro; descuento por venir del Summit: NO se pone, no verificado).
  { id: "cierre-2clics", kicker: "SPONSOR DEL SUMMIT", lineas: ["Todo centralizado", "en un mismo lugar."],
    bajada: "Cargá tus propiedades, difundilas en los portales y recibí las consultas en la misma aplicación.",
    firma: "2clics · Sponsor del Summit DREA 2026" },
  // GFI — [8:31 y 8:50 del video GFI.mp4] "hecha por y para los corredores inmobiliarios… De colega a colega crecemos todos". Sin precios ni "gratis" (vigencia incierta; la web del Summit dice que los beneficios de empresas no van en las grabaciones).
  { id: "cierre-gfi", kicker: "SU MENSAJE FINAL", lineas: ["De colega a colega,", "crecemos todos."],
    bajada: "Una plataforma hecha por y para los corredores inmobiliarios matriculados.",
    firma: "Grupo Foro Inmobiliario · foroinmobiliario.com.ar" },
];
