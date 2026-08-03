import {
  CareerLogEntry,
  CareerState,
  Club,
  DecisionOption,
  Player,
  Position,
  RivalState,
  StatEffects,
  TransferOffer,
} from "@/types/game";
import { CLUBS, clubsByTier, getClubById, startingClubs } from "./clubs";
import { eligibleEvents } from "./events";
import { SeededRandom } from "./rng";

export const NATIONALITIES = [
  "Argentina",
  "Uruguay",
  "Brasil",
  "Chile",
  "Paraguay",
  "Colombia",
  "Perú",
  "España",
  "Italia",
  "Francia",
  "Portugal",
  "Estados Unidos",
];

export const RIVAL_NAMES = [
  "Tomás Ibarra",
  "Bruno Fassi",
  "Ezequiel Domenech",
  "Nahuel Reinoso",
  "Ivo Salcedo",
  "Franco Peralta",
];

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** Crea el estado inicial de una carrera, arrancando siempre en el ascenso argentino. */
export function createCareer(input: {
  firstName: string;
  lastName: string;
  nationality: string;
  position: Position;
  jerseyNumber: number;
  foot: Player["foot"];
  playStyle: Player["playStyle"];
  seed: string;
  isDailyRun: boolean;
}): CareerState {
  const rand = new SeededRandom(input.seed);
  const startClub = rand.pick(startingClubs());

  const baseOverall =
    input.position === "Arquero" ? rand.int(46, 56) : rand.int(48, 58);

  const player: Player = {
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    nationality: input.nationality,
    position: input.position,
    jerseyNumber: input.jerseyNumber,
    foot: input.foot,
    playStyle: input.playStyle,
    age: 17,
    season: 1,
    overall: baseOverall,
    peakOverall: baseOverall,
    goals: 0,
    assists: 0,
    matches: 0,
    marketValue: 40,
    peakMarketValue: 40,
    reputation: 0,
    morale: 70,
    fitness: 100,
    currentClubId: startClub.id,
    history: [{ clubId: startClub.id, fromSeason: 1, toSeason: null, goals: 0, assists: 0, matches: 0, titles: [] }],
    titles: [],
    injuries: [],
    retired: false,
  };

  const rival: RivalState = {
    name: rand.pick(RIVAL_NAMES),
    goals: 0,
    titles: 0,
    overall: baseOverall + rand.int(-4, 4),
  };

  const openingLog: CareerLogEntry = {
    season: 1,
    age: 17,
    headline: `Debut en las inferiores de ${startClub.name}`,
    detail: `${input.firstName} ${input.lastName} firma su primer contrato juvenil en ${startClub.name}. El sueño empieza acá.`,
    kind: "sistema",
  };

  return {
    seed: input.seed,
    isDailyRun: input.isDailyRun,
    player,
    rival,
    log: [openingLog],
    usedEventIds: [],
    finished: false,
  };
}

/** Elige el próximo evento de decisión para el jugador actual. */
export function pickNextEvent(state: CareerState, rand: SeededRandom) {
  const club = getClubById(state.player.currentClubId);
  const options = eligibleEvents({
    age: state.player.age,
    overall: state.player.overall,
    tier: club.tier,
    excludeIds: new Set(state.usedEventIds),
  });
  if (options.length === 0) return undefined;
  return rand.pick(options);
}

function applyEffects(player: Player, effects: StatEffects): Player {
  return {
    ...player,
    overall: clamp(player.overall + (effects.overall ?? 0), 35, 99),
    goals: Math.max(0, player.goals + (effects.goals ?? 0)),
    assists: Math.max(0, player.assists + (effects.assists ?? 0)),
    matches: Math.max(0, player.matches + (effects.matches ?? 0)),
    marketValue: Math.max(5, player.marketValue + (effects.marketValue ?? 0)),
    reputation: clamp(player.reputation + (effects.reputation ?? 0), -100, 100),
    morale: clamp(player.morale + (effects.morale ?? 0), 0, 100),
    fitness: clamp(player.fitness + (effects.fitness ?? 0), 0, 100),
  };
}

/** Simula la producción futbolística de la temporada según posición/overall/fitness. */
function simulateSeasonPerformance(player: Player, rand: SeededRandom) {
  const matchesPlayed = clamp(
    Math.round(20 + player.overall / 4 + (player.fitness - 50) / 10 + rand.int(-3, 4)),
    5,
    38
  );

  const attackFactor =
    player.position === "Delantero" ? 1 : player.position === "Enganche" ? 0.75 : player.position === "Mediocampista" ? 0.4 : player.position === "Defensor" ? 0.12 : 0.02;
  const assistFactor =
    player.position === "Enganche" ? 0.8 : player.position === "Mediocampista" ? 0.6 : player.position === "Delantero" ? 0.35 : player.position === "Defensor" ? 0.2 : 0.02;

  const overallBoost = (player.overall - 50) / 50; // ~ -0.3 a 1
  const styleBoost = player.playStyle === "Habilidoso" ? 0.15 : 0.05;

  const goals = Math.max(
    0,
    Math.round(matchesPlayed * attackFactor * (0.35 + overallBoost * 0.5 + styleBoost) * (rand.next() * 0.5 + 0.75))
  );
  const assists = Math.max(
    0,
    Math.round(matchesPlayed * assistFactor * (0.3 + overallBoost * 0.4) * (rand.next() * 0.5 + 0.75))
  );

  return { matchesPlayed, goals, assists };
}

/** Determina si hay lesión esta temporada y su severidad. */
function rollInjury(player: Player, rand: SeededRandom, extraChance: number) {
  const fitnessRisk = (100 - player.fitness) / 400; // hasta 0.25
  const baseChance = 0.06 + fitnessRisk + extraChance;
  if (!rand.chance(clamp(baseChance, 0, 0.6))) return null;

  const severe = rand.chance(0.25);
  return {
    description: severe
      ? "Lesión de gravedad que le cuesta buena parte de la temporada"
      : "Lesión muscular que lo deja afuera unas semanas",
    matchesLost: severe ? rand.int(8, 16) : rand.int(2, 6),
    overallHit: severe ? -rand.int(2, 5) : -rand.int(0, 2),
    fitnessHit: severe ? -rand.int(15, 30) : -rand.int(5, 15),
  };
}

/** Roll de título grupal al cierre de temporada, según prestigio del club y nivel del jugador. */
function rollTitle(club: Club, player: Player, rand: SeededRandom): string | null {
  const chance = clamp((club.prestige / 400) + (player.overall - 55) / 400, 0.02, 0.35);
  if (!rand.chance(chance)) return null;
  const titleNames =
    club.tier === "ascenso"
      ? ["Campeón de la reserva", "Ascenso de categoría"]
      : club.tier === "primera"
      ? ["Campeón de Liga Profesional", "Copa Argentina", "Trofeo de Campeones"]
      : club.tier === "europa_media"
      ? ["Ascenso de categoría", "Copa nacional"]
      : ["Liga local", "Copa nacional", "Fase de grupos continental superada"];
  return `${rand.pick(titleNames)} (${club.name})`;
}

/** Genera ofertas de transferencia según el nivel/reputación del jugador. */
export function rollTransferOffers(player: Player, rand: SeededRandom): TransferOffer[] {
  const currentClub = getClubById(player.currentClubId);
  const chance = clamp((player.overall - 55) / 150 + player.reputation / 400, 0.03, 0.5);
  if (!rand.chance(chance)) return [];

  const targetTier =
    currentClub.tier === "ascenso"
      ? rand.chance(0.7)
        ? "ascenso"
        : "primera"
      : currentClub.tier === "primera"
      ? player.overall >= 74 && rand.chance(0.4)
        ? "europa_media"
        : "primera"
      : currentClub.tier === "europa_media"
      ? player.overall >= 78 && rand.chance(0.35)
        ? "europa_top"
        : "europa_media"
      : "europa_top";

  const candidates = clubsByTier(targetTier).filter((c) => c.id !== currentClub.id);
  if (candidates.length === 0) return [];

  const offersCount = rand.chance(0.3) ? 2 : 1;
  const shuffled = [...candidates].sort(() => rand.next() - 0.5);
  return shuffled.slice(0, offersCount).map((club) => ({
    club,
    wageBoost: rand.int(10, 40),
    reason:
      club.prestige > currentClub.prestige
        ? "Te vieron rendir y quieren dar un salto de categoría"
        : "Buscan reforzar el plantel con tu perfil",
  }));
}

/** Elige un club del mismo nivel que el actual, para decisiones que fuerzan un cambio de aire. */
function pickLateralClub(currentClub: Club, rand: SeededRandom): Club | undefined {
  const candidates = clubsByTier(currentClub.tier).filter((c) => c.id !== currentClub.id);
  if (candidates.length === 0) return undefined;
  return rand.pick(candidates);
}

export function evolveRival(rival: RivalState, rand: SeededRandom): RivalState {
  return {
    ...rival,
    goals: rival.goals + rand.int(3, 22),
    overall: clamp(rival.overall + rand.int(-2, 3), 40, 99),
    titles: rival.titles + (rand.chance(0.18) ? 1 : 0),
  };
}

export interface ResolveDecisionResult {
  state: CareerState;
  seasonSummary: CareerLogEntry[];
}

/**
 * Aplica la opción elegida por el usuario, simula la temporada completa
 * (rendimiento, lesión, título, ofertas) y devuelve el nuevo estado + el
 * resumen de esa temporada para mostrar en pantalla.
 */
export function resolveDecision(
  state: CareerState,
  option: DecisionOption,
  rand: SeededRandom
): ResolveDecisionResult {
  const logs: CareerLogEntry[] = [];
  let player = applyEffects(state.player, option.effects);

  const club = getClubById(player.currentClubId);
  const { matchesPlayed, goals, assists } = simulateSeasonPerformance(player, rand);

  player = {
    ...player,
    matches: player.matches + matchesPlayed,
    goals: player.goals + goals,
    assists: player.assists + assists,
    marketValue: Math.round(
      Math.max(5, player.marketValue * (1 + (player.overall - 55) / 220) + goals * 3 + assists * 1.5)
    ),
  };

  logs.push({
    season: player.season,
    age: player.age,
    headline: `Temporada en ${club.name}: ${goals} goles, ${assists} asistencias en ${matchesPlayed} partidos`,
    detail: `Overall actual: ${player.overall}. Valor de mercado: u$s ${player.marketValue}k.`,
    kind: "decision",
  });

  // Lesión
  const injury = rollInjury(player, rand, option.effects.injuryChance ?? 0);
  if (injury) {
    player = {
      ...player,
      matches: Math.max(0, player.matches - injury.matchesLost),
      overall: clamp(player.overall + injury.overallHit, 35, 99),
      fitness: clamp(player.fitness + injury.fitnessHit, 0, 100),
      injuries: [...player.injuries, { season: player.season, description: injury.description }],
    };
    logs.push({
      season: player.season,
      age: player.age,
      headline: injury.description,
      detail: `Perdió ${injury.matchesLost} partidos por la lesión.`,
      kind: "lesion",
    });
  } else {
    // recuperación natural de fitness si no hay lesión
    player = { ...player, fitness: clamp(player.fitness + 6, 0, 100) };
  }

  // Título
  const title = rollTitle(club, player, rand);
  if (title) {
    player = { ...player, titles: [...player.titles, title], reputation: clamp(player.reputation + 6, -100, 100) };
    logs.push({
      season: player.season,
      age: player.age,
      headline: `¡Título! ${title}`,
      detail: "Un logro más para la vitrina.",
      kind: "titulo",
    });
  }

  // actualizar el stint del club actual
  const history = player.history.map((stint) =>
    stint.clubId === player.currentClubId && stint.toSeason === null
      ? {
          ...stint,
          goals: stint.goals + goals,
          assists: stint.assists + assists,
          matches: stint.matches + matchesPlayed,
          titles: title ? [...stint.titles, title] : stint.titles,
        }
      : stint
  );
  player = { ...player, history };

  // avanzar edad/temporada y registrar picos históricos
  player = {
    ...player,
    age: player.age + 1,
    season: player.season + 1,
    peakOverall: Math.max(player.peakOverall, player.overall),
    peakMarketValue: Math.max(player.peakMarketValue, player.marketValue),
  };

  // Si la decisión elegida forzaba un cambio de club (p. ej. aceptar una oferta lateral),
  // se concreta acá mismo, ya con la temporada y el club de origen cerrados.
  if (option.forcesTransfer) {
    const targetClub = pickLateralClub(club, rand);
    if (targetClub) {
      const transferHistory = player.history.map((stint) =>
        stint.clubId === player.currentClubId && stint.toSeason === null
          ? { ...stint, toSeason: player.season - 1 }
          : stint
      );
      transferHistory.push({
        clubId: targetClub.id,
        fromSeason: player.season,
        toSeason: null,
        goals: 0,
        assists: 0,
        matches: 0,
        titles: [],
      });
      player = { ...player, currentClubId: targetClub.id, history: transferHistory };
      logs.push({
        season: player.season,
        age: player.age,
        headline: `Pasa a ${targetClub.name}`,
        detail: "Decide tomar el cambio de aire que le ofrecieron.",
        kind: "transfer",
      });
    }
  }

  const rival = evolveRival(state.rival, rand);

  // ofertas de transferencia para la próxima pantalla (si no fue transferencia forzada por la decisión)
  const pendingTransferOffers = option.forcesTransfer ? [] : rollTransferOffers(player, rand);

  // retiro forzado por edad
  let finished = state.finished;
  if (player.age >= 39) {
    player = { ...player, retired: true, retirementReason: "El cuerpo ya no da para más. Hora de colgar los botines." };
    finished = true;
    logs.push({
      season: player.season,
      age: player.age,
      headline: "Retiro",
      detail: "Después de una carrera larga, decide retirarse.",
      kind: "retiro",
    });
  }

  const newState: CareerState = {
    ...state,
    player,
    rival,
    log: [...state.log, ...logs],
    usedEventIds: [...state.usedEventIds],
    pendingTransferOffers: pendingTransferOffers.length > 0 ? pendingTransferOffers : undefined,
    finished,
  };

  return { state: newState, seasonSummary: logs };
}

/** Aplica una transferencia elegida por el usuario. */
export function applyTransfer(state: CareerState, offer: TransferOffer): CareerState {
  const player = state.player;
  const history = player.history.map((stint) =>
    stint.clubId === player.currentClubId && stint.toSeason === null
      ? { ...stint, toSeason: player.season - 1 }
      : stint
  );
  history.push({ clubId: offer.club.id, fromSeason: player.season, toSeason: null, goals: 0, assists: 0, matches: 0, titles: [] });

  const newMarketValue = Math.round(player.marketValue * (1 + offer.wageBoost / 100));
  const newPlayer: Player = {
    ...player,
    currentClubId: offer.club.id,
    marketValue: newMarketValue,
    peakMarketValue: Math.max(player.peakMarketValue, newMarketValue),
    reputation: clamp(player.reputation + 3, -100, 100),
    morale: clamp(player.morale + 6, 0, 100),
    history,
  };

  return {
    ...state,
    player: newPlayer,
    pendingTransferOffers: undefined,
    log: [
      ...state.log,
      {
        season: player.season,
        age: player.age,
        headline: `Pasa a ${offer.club.name}`,
        detail: offer.reason,
        kind: "transfer",
      },
    ],
  };
}

export function declineTransfers(state: CareerState): CareerState {
  return { ...state, pendingTransferOffers: undefined };
}

/** El jugador decide retirarse voluntariamente (siempre disponible desde los 30). */
export function retireVoluntarily(state: CareerState, reason: string): CareerState {
  return {
    ...state,
    finished: true,
    player: { ...state.player, retired: true, retirementReason: reason },
    log: [
      ...state.log,
      {
        season: state.player.season,
        age: state.player.age,
        headline: "Retiro",
        detail: reason,
        kind: "retiro",
      },
    ],
  };
}

export function canOfferVoluntaryRetirement(player: Player): boolean {
  return player.age >= 30;
}

export { CLUBS, getClubById };
