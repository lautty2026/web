import { DecisionEvent } from "@/types/game";

// Pool de eventos. El engine filtra por edad/overall/tier y sortea entre los que
// cumplen la condición. Para agregar contenido nuevo, alcanza con sumar un objeto acá.
export const EVENTS: DecisionEvent[] = [
  {
    id: "doble_turno",
    category: "entrenamiento",
    title: "Doble turno",
    description:
      "El preparador físico te propone sumar una práctica extra por la tarde, además de la de la mañana.",
    options: [
      {
        id: "acepta",
        label: "Aceptar y meterle todos los días",
        effects: { overall: 3, fitness: -8, morale: -2 },
      },
      {
        id: "dosifica",
        label: "Dosificar: entrenar bien pero cuidar el cuerpo",
        effects: { overall: 1, fitness: 2, morale: 2 },
      },
      {
        id: "rechaza",
        label: "Rechazar, ya venís muy exigido",
        effects: { overall: 0, fitness: 6, morale: -3 },
      },
    ],
  },
  {
    id: "oferta_representante",
    category: "vida",
    title: "Se te acerca un representante",
    description:
      "Un representante te promete abrirte puertas en Europa. Pide firmar ya un contrato de representación.",
    minAge: 17,
    options: [
      {
        id: "firma",
        label: "Firmar con él",
        effects: { reputation: 4, marketValue: 15, morale: 2 },
      },
      {
        id: "espera",
        label: "Esperar y averiguar referencias",
        effects: { reputation: 1 },
      },
      {
        id: "rechaza",
        label: "Rechazar, todavía es pronto",
        effects: { morale: 1 },
      },
    ],
  },
  {
    id: "conflicto_dt",
    category: "conflicto",
    title: "Cruce con el DT",
    description:
      "El técnico te bajó del equipo titular sin avisarte antes y en la conferencia dijo que 'te falta compromiso'.",
    minAge: 18,
    options: [
      {
        id: "responde_publico",
        label: "Responderle en los medios",
        effects: { reputation: -6, morale: 4, marketValue: -5 },
      },
      {
        id: "habla_privado",
        label: "Pedirle una charla en privado",
        effects: { morale: 3, overall: 1 },
      },
      {
        id: "calla_trabaja",
        label: "Callar y responder en la cancha",
        effects: { overall: 2, morale: -2, reputation: 3 },
      },
    ],
  },
  {
    id: "hinchada_presiona",
    category: "conflicto",
    title: "La hinchada te banca... por ahora",
    description:
      "Veniste de hacer dos partidos flojos. En la previa del clásico, un grupo de hinchas te espera en el predio.",
    minAge: 18,
    options: [
      {
        id: "les_habla",
        label: "Pararte y hablar con ellos",
        effects: { reputation: 5, morale: -1 },
      },
      {
        id: "ignora",
        label: "Pasar de largo, no es tu rol calmar tribunas",
        effects: { reputation: -4, morale: 1 },
      },
      {
        id: "promete_gol",
        label: "Prometerles un gol en el clásico",
        effects: { reputation: 2, morale: 3, injuryChance: 0.03 },
      },
    ],
  },
  {
    id: "lesion_leve",
    category: "lesion",
    title: "Molestia en el isquiotibial",
    description:
      "Sentiste un tirón en la entrada en calor del jueves. El cuerpo médico te evalúa antes del partido del domingo.",
    options: [
      {
        id: "juega_igual",
        label: "Jugar igual, es un partido clave",
        effects: { overall: 1, fitness: -15, injuryChance: 0.25 },
      },
      {
        id: "se_cuida",
        label: "Parar una semana y cuidarte",
        effects: { fitness: 10, morale: -1, matches: -1 },
      },
    ],
  },
  {
    id: "vida_nocturna",
    category: "vida",
    title: "Cumpleaños de un amigo de toda la vida",
    description:
      "Es jueves, mañana entrenás temprano, pero tu grupo de amigos de siempre te invita a festejar hasta tarde.",
    options: [
      {
        id: "va_igual",
        label: "Ir un rato y volver temprano",
        effects: { morale: 4, fitness: -3 },
      },
      {
        id: "se_queda",
        label: "Quedarte en casa, mañana hay práctica",
        effects: { overall: 1, morale: -2 },
      },
      {
        id: "se_prende",
        label: "Prenderte la noche entera",
        effects: { morale: 6, fitness: -10, reputation: -3 },
      },
    ],
  },
  {
    id: "nota_television",
    category: "media",
    title: "Te llaman de un programa deportivo",
    description:
      "Después de un buen partido, un canal te invita a una nota en vivo antes del entretiempo del domingo que viene.",
    minOverall: 60,
    options: [
      {
        id: "acepta_nota",
        label: "Aceptar, es buena exposición",
        effects: { reputation: 6, marketValue: 20, morale: 1 },
      },
      {
        id: "rechaza_nota",
        label: "Rechazar y enfocarte solo en jugar",
        effects: { overall: 1, reputation: -1 },
      },
    ],
  },
  {
    id: "capitania",
    category: "narrativa",
    title: "Te ofrecen la cinta de capitán",
    description:
      "El plantel te vota como candidato a capitán. El DT te pregunta si te sentís listo para el compromiso extra.",
    minAge: 22,
    minOverall: 68,
    options: [
      {
        id: "acepta_cinta",
        label: "Aceptar el desafío",
        effects: { reputation: 8, overall: 2, morale: 3 },
      },
      {
        id: "declina_cinta",
        label: "Declinar, preferís enfocarte en tu juego",
        effects: { morale: 2 },
      },
    ],
  },
  {
    id: "publicidad",
    category: "media",
    title: "Marca deportiva te ofrece contrato de imagen",
    description: "Una marca de indumentaria te ofrece ser imagen local a cambio de un contrato menor.",
    minOverall: 55,
    options: [
      {
        id: "firma_publi",
        label: "Firmar el contrato",
        effects: { marketValue: 10, reputation: 2, morale: 1 },
      },
      {
        id: "espera_mejor",
        label: "Esperar una oferta más grande",
        effects: {},
      },
    ],
  },
  {
    id: "compañero_veterano",
    category: "vida",
    title: "Consejo de un veterano",
    description:
      "Un jugador con mucha trayectoria en el plantel te invita a comer y te ofrece consejos sobre cómo manejar la carrera.",
    options: [
      {
        id: "escucha",
        label: "Escuchar con atención",
        effects: { overall: 1, morale: 3, reputation: 1 },
      },
      {
        id: "descarta",
        label: "Agradecer pero seguir a tu manera",
        effects: { morale: -1 },
      },
    ],
  },
  {
    id: "final_reñida",
    category: "narrativa",
    title: "Penal decisivo",
    description:
      "Último minuto de una final. El equipo pide un penal y el DT te mira a vos para patearlo.",
    minAge: 19,
    minOverall: 62,
    options: [
      {
        id: "pica_penal",
        label: "Pedir la pelota y patear",
        effects: { overall: 3, reputation: 10, morale: 5, marketValue: 25 },
      },
      {
        id: "cede_penal",
        label: "Cedérselo al goleador del equipo",
        effects: { reputation: 2, morale: 1 },
      },
    ],
  },
  {
    id: "sobrepeso",
    category: "entrenamiento",
    title: "Control físico de pretemporada",
    description:
      "Volviste de las vacaciones con un par de kilos de más. El preparador físico te marca un plan estricto.",
    options: [
      {
        id: "plan_estricto",
        label: "Cumplir el plan a rajatabla",
        effects: { fitness: 12, overall: 1, morale: -2 },
      },
      {
        id: "a_tu_ritmo",
        label: "Bajarlo a tu ritmo, de a poco",
        effects: { fitness: 4 },
      },
    ],
  },
  {
    id: "oferta_ascenso",
    category: "oferta",
    title: "Otro club del ascenso te quiere comprar la ficha",
    description:
      "Un club rival de la misma categoría ofrece por tu pase, prometiendo más minutos como titular.",
    requiresTier: ["ascenso"],
    options: [
      {
        id: "acepta_cambio",
        label: "Aceptar el cambio de aire",
        effects: { reputation: 1, marketValue: 5 },
        forcesTransfer: true,
      },
      {
        id: "se_queda_camiseta",
        label: "Quedarte, esta camiseta ya es tuya",
        effects: { reputation: 3, morale: 2 },
      },
    ],
  },
  {
    id: "lesion_grave",
    category: "lesion",
    title: "Mala caída",
    description: "En un choque fuerte sentís que la rodilla no responde. El diagnóstico preocupa al cuerpo técnico.",
    minAge: 20,
    options: [
      {
        id: "cirugia",
        label: "Operarte y hacer la rehabilitación completa",
        effects: { fitness: -20, overall: -3, matches: -6, morale: -4 },
      },
      {
        id: "tratamiento_conservador",
        label: "Probar con tratamiento conservador",
        effects: { fitness: -10, injuryChance: 0.15, matches: -2 },
      },
    ],
  },
  {
    id: "seleccion_juvenil",
    category: "narrativa",
    title: "Convocatoria a la selección juvenil",
    description: "El cuerpo técnico de las juveniles de tu país te sigue de cerca y te llama para una convocatoria.",
    minAge: 17,
    maxAge: 20,
    minOverall: 58,
    options: [
      {
        id: "acepta_convocatoria",
        label: "Ir con la ilusión de siempre",
        effects: { reputation: 6, marketValue: 12, overall: 1 },
      },
      {
        id: "prioriza_club",
        label: "Priorizar el club este semestre",
        effects: { overall: 2, reputation: -2 },
      },
    ],
  },
  {
    id: "peleas_vestuario",
    category: "conflicto",
    title: "Interna en el vestuario",
    description: "Dos grupos del plantel están enfrentados por reclamos con la dirigencia. Te piden que tomes partido.",
    minAge: 19,
    options: [
      {
        id: "media",
        label: "Actuar de mediador",
        effects: { reputation: 4, morale: 2 },
      },
      {
        id: "toma_partido",
        label: "Bancar a tu grupo de siempre",
        effects: { reputation: -2, morale: 3 },
      },
      {
        id: "al_margen",
        label: "Mantenerte al margen del conflicto",
        effects: { morale: -1 },
      },
    ],
  },
  {
    id: "renovacion_contrato",
    category: "oferta",
    title: "El club te ofrece renovar contrato",
    description: "La dirigencia te cita para renovar por más años, a cambio de una mejora salarial moderada.",
    minAge: 20,
    options: [
      {
        id: "renueva",
        label: "Renovar y dar señal de compromiso",
        effects: { reputation: 4, morale: 3 },
      },
      {
        id: "no_renueva",
        label: "No renovar, dejar la puerta abierta",
        effects: { marketValue: 8, reputation: -1 },
      },
    ],
  },
  {
    id: "gesto_solidario",
    category: "media",
    title: "Invitación a una obra solidaria",
    description: "Te invitan a colaborar con una fundación que trabaja con chicos del barrio donde te criaste.",
    options: [
      {
        id: "participa",
        label: "Participar activamente",
        effects: { reputation: 7, morale: 4 },
      },
      {
        id: "dona_bajo_perfil",
        label: "Colaborar de forma discreta",
        effects: { reputation: 2, morale: 2 },
      },
    ],
  },
  {
    id: "cambio_posicion",
    category: "entrenamiento",
    title: "El DT quiere probarte en otra posición",
    description:
      "El entrenador cree que podés rendir mejor un poco más retrasado o adelantado en la cancha, y te lo propone probar.",
    minAge: 18,
    options: [
      {
        id: "acepta_prueba",
        label: "Aceptar la prueba, sumar variantes",
        effects: { overall: 2, reputation: 1 },
      },
      {
        id: "rechaza_prueba",
        label: "Preferir seguir en tu posición de siempre",
        effects: { morale: 1 },
      },
    ],
  },
  {
    id: "rumor_pase",
    category: "media",
    title: "Rumor de pase en los medios",
    description:
      "Un periodista asegura que un club grande ya negocia tu pase, sin que nadie del club te haya dicho nada todavía.",
    minOverall: 65,
    options: [
      {
        id: "aviva_rumor",
        label: "No desmentirlo, dejar que corra",
        effects: { marketValue: 18, reputation: -2 },
      },
      {
        id: "desmiente",
        label: "Salir a desmentirlo públicamente",
        effects: { reputation: 3, marketValue: -5 },
      },
    ],
  },
];

/** Filtra eventos válidos para el estado actual del jugador. */
export function eligibleEvents(params: {
  age: number;
  overall: number;
  tier: "ascenso" | "primera" | "europa_media" | "europa_top";
  excludeIds: Set<string>;
}): DecisionEvent[] {
  return EVENTS.filter((e) => {
    if (params.excludeIds.has(e.id)) return false;
    if (e.minAge !== undefined && params.age < e.minAge) return false;
    if (e.maxAge !== undefined && params.age > e.maxAge) return false;
    if (e.minOverall !== undefined && params.overall < e.minOverall) return false;
    if (e.requiresTier && !e.requiresTier.includes(params.tier)) return false;
    return true;
  });
}
