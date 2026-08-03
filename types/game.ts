// Tipos centrales de "El Camino". Todo el motor del juego gira alrededor de estas formas.

export type Position =
  | "Arquero"
  | "Defensor"
  | "Mediocampista"
  | "Enganche"
  | "Delantero";

export type Foot = "Derecho" | "Izquierdo" | "Ambidiestro";

export type PlayStyle = "Cabulero" | "Habilidoso";

export type ClubTier =
  | "ascenso" // Primera B/C/D, Federal A, etc.
  | "primera" // Primera División Argentina
  | "europa_media" // Ligas europeas medias / segundas divisiones
  | "europa_top"; // Grandes ligas europeas

export interface Club {
  id: string;
  name: string;
  country: string;
  tier: ClubTier;
  prestige: number; // 1-100, define exigencia de hinchada y calidad de rivales
  colors: [string, string]; // dos colores hex para el escudo simplificado
}

export interface ClubStint {
  clubId: string;
  fromSeason: number;
  toSeason: number | null; // null = todavía sigue ahí
  goals: number;
  assists: number;
  matches: number;
  titles: string[];
}

export interface StatEffects {
  overall?: number;
  goals?: number;
  assists?: number;
  matches?: number;
  marketValue?: number; // en miles de USD
  reputation?: number; // -100 a 100
  morale?: number; // 0 a 100
  fitness?: number; // 0 a 100, riesgo de lesión inverso
  injuryChance?: number; // 0 a 1, probabilidad extra de lesión esa temporada
}

export interface DecisionOption {
  id: string;
  label: string;
  description?: string;
  effects: StatEffects;
  /** Si esta opción puede disparar un cambio de club */
  forcesTransfer?: boolean;
}

export interface DecisionEvent {
  id: string;
  category: "entrenamiento" | "vida" | "conflicto" | "oferta" | "lesion" | "media" | "narrativa";
  title: string;
  description: string;
  minAge?: number;
  maxAge?: number;
  minOverall?: number;
  requiresTier?: ClubTier[];
  options: DecisionOption[];
  /** peso relativo para el sorteo, default 1 */
  weight?: number;
}

export interface TransferOffer {
  club: Club;
  wageBoost: number; // multiplicador aproximado de reputación/valor
  reason: string;
}

export interface RivalState {
  name: string;
  goals: number;
  titles: number;
  overall: number;
}

export interface Player {
  firstName: string;
  lastName: string;
  nationality: string;
  position: Position;
  jerseyNumber: number;
  foot: Foot;
  playStyle: PlayStyle;

  age: number;
  season: number; // temporada actual, arranca en 1

  overall: number; // 40-99
  peakOverall: number;
  goals: number;
  assists: number;
  matches: number;
  marketValue: number; // en miles de USD
  peakMarketValue: number;
  reputation: number; // -100 a 100
  morale: number; // 0-100
  fitness: number; // 0-100

  currentClubId: string;
  history: ClubStint[];
  titles: string[];
  injuries: { season: number; description: string }[];

  retired: boolean;
  retirementReason?: string;
}

export interface CareerState {
  seed: string;
  isDailyRun: boolean;
  player: Player;
  rival: RivalState;
  log: CareerLogEntry[];
  usedEventIds: string[];
  pendingEvent?: DecisionEvent;
  pendingTransferOffers?: TransferOffer[];
  finished: boolean;
}

export interface CareerLogEntry {
  season: number;
  age: number;
  headline: string;
  detail: string;
  kind: "decision" | "transfer" | "titulo" | "lesion" | "retiro" | "sistema";
}

export interface SavedCareerSummary {
  id: string;
  playerName: string;
  nationality: string;
  position: Position;
  seasons: number;
  goals: number;
  assists: number;
  peakOverall: number;
  peakMarketValue: number;
  titles: number;
  finalClub: string;
  createdAt: string;
}
