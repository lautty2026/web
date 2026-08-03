import { Club } from "@/types/game";

// Lista base de clubes. Podés sumar más sin tocar el motor del juego:
// el engine sólo necesita id, tier y prestige para tomar decisiones.
export const CLUBS: Club[] = [
  // ---- Ascenso argentino (arranque de carrera) ----
  { id: "atlanta", name: "Atlanta", country: "Argentina", tier: "ascenso", prestige: 28, colors: ["#1E3A8A", "#F6F8F4"] },
  { id: "chacarita", name: "Chacarita Juniors", country: "Argentina", tier: "ascenso", prestige: 30, colors: ["#000000", "#F6F8F4"] },
  { id: "almagro", name: "Almagro", country: "Argentina", tier: "ascenso", prestige: 27, colors: ["#7F1D1D", "#F6F8F4"] },
  { id: "flandria", name: "Flandria", country: "Argentina", tier: "ascenso", prestige: 22, colors: ["#000000", "#EAB308"] },
  { id: "sacachispas", name: "Sacachispas", country: "Argentina", tier: "ascenso", prestige: 20, colors: ["#166534", "#F6F8F4"] },
  { id: "deportivo_moron", name: "Deportivo Morón", country: "Argentina", tier: "ascenso", prestige: 29, colors: ["#166534", "#F6F8F4"] },
  { id: "estudiantes_ba", name: "Estudiantes (BA)", country: "Argentina", tier: "ascenso", prestige: 26, colors: ["#7C2D12", "#F6F8F4"] },
  { id: "san_telmo", name: "San Telmo", country: "Argentina", tier: "ascenso", prestige: 24, colors: ["#7F1D1D", "#F6F8F4"] },
  { id: "villa_dalmine", name: "Villa Dálmine", country: "Argentina", tier: "ascenso", prestige: 25, colors: ["#0C4A6E", "#F6F8F4"] },
  { id: "brown_adrogue", name: "Brown de Adrogué", country: "Argentina", tier: "ascenso", prestige: 23, colors: ["#000000", "#EAB308"] },

  // ---- Primera División Argentina ----
  { id: "river_plate", name: "River Plate", country: "Argentina", tier: "primera", prestige: 92, colors: ["#F6F8F4", "#B91C1C"] },
  { id: "boca_juniors", name: "Boca Juniors", country: "Argentina", tier: "primera", prestige: 92, colors: ["#0C1B4D", "#EAB308"] },
  { id: "racing_club", name: "Racing Club", country: "Argentina", tier: "primera", prestige: 80, colors: ["#38BDF8", "#F6F8F4"] },
  { id: "independiente", name: "Independiente", country: "Argentina", tier: "primera", prestige: 78, colors: ["#B91C1C", "#F6F8F4"] },
  { id: "san_lorenzo", name: "San Lorenzo", country: "Argentina", tier: "primera", prestige: 76, colors: ["#0C1B4D", "#B91C1C"] },
  { id: "estudiantes_lp", name: "Estudiantes de La Plata", country: "Argentina", tier: "primera", prestige: 74, colors: ["#F6F8F4", "#B91C1C"] },
  { id: "velez", name: "Vélez Sarsfield", country: "Argentina", tier: "primera", prestige: 73, colors: ["#1D4ED8", "#F6F8F4"] },
  { id: "newells", name: "Newell's Old Boys", country: "Argentina", tier: "primera", prestige: 72, colors: ["#B91C1C", "#000000"] },
  { id: "rosario_central", name: "Rosario Central", country: "Argentina", tier: "primera", prestige: 71, colors: ["#F6F8F4", "#1D4ED8"] },
  { id: "talleres", name: "Talleres de Córdoba", country: "Argentina", tier: "primera", prestige: 70, colors: ["#0C1B4D", "#F6F8F4"] },
  { id: "huracan", name: "Huracán", country: "Argentina", tier: "primera", prestige: 65, colors: ["#F97316", "#F6F8F4"] },
  { id: "argentinos_jrs", name: "Argentinos Juniors", country: "Argentina", tier: "primera", prestige: 62, colors: ["#F6F8F4", "#B91C1C"] },
  { id: "banfield", name: "Banfield", country: "Argentina", tier: "primera", prestige: 58, colors: ["#166534", "#F6F8F4"] },
  { id: "lanus", name: "Lanús", country: "Argentina", tier: "primera", prestige: 60, colors: ["#7F1D1D", "#EAB308"] },
  { id: "gimnasia_lp", name: "Gimnasia La Plata", country: "Argentina", tier: "primera", prestige: 57, colors: ["#0C4A6E", "#F6F8F4"] },

  // ---- Europa media (segunda parada) ----
  { id: "famalicao", name: "Famalicão", country: "Portugal", tier: "europa_media", prestige: 55, colors: ["#F6F8F4", "#000000"] },
  { id: "leganes", name: "Leganés", country: "España", tier: "europa_media", prestige: 52, colors: ["#0C4A6E", "#F6F8F4"] },
  { id: "cremonese", name: "Cremonese", country: "Italia", tier: "europa_media", prestige: 50, colors: ["#7F1D1D", "#38BDF8"] },
  { id: "fc_utrecht", name: "FC Utrecht", country: "Países Bajos", tier: "europa_media", prestige: 53, colors: ["#B91C1C", "#F6F8F4"] },
  { id: "amiens_sc", name: "Amiens SC", country: "Francia", tier: "europa_media", prestige: 48, colors: ["#1D4ED8", "#F6F8F4"] },
  { id: "wisla_krakow", name: "Wisła Kraków", country: "Polonia", tier: "europa_media", prestige: 46, colors: ["#F6F8F4", "#B91C1C"] },
  { id: "estoril", name: "Estoril Praia", country: "Portugal", tier: "europa_media", prestige: 51, colors: ["#F97316", "#000000"] },

  // ---- Europa top (consagración) ----
  { id: "real_betis", name: "Real Betis", country: "España", tier: "europa_top", prestige: 78, colors: ["#166534", "#F6F8F4"] },
  { id: "sevilla_fc", name: "Sevilla FC", country: "España", tier: "europa_top", prestige: 80, colors: ["#F6F8F4", "#B91C1C"] },
  { id: "atalanta", name: "Atalanta", country: "Italia", tier: "europa_top", prestige: 82, colors: ["#0C1B4D", "#38BDF8"] },
  { id: "benfica", name: "Benfica", country: "Portugal", tier: "europa_top", prestige: 85, colors: ["#B91C1C", "#F6F8F4"] },
  { id: "porto", name: "FC Porto", country: "Portugal", tier: "europa_top", prestige: 84, colors: ["#38BDF8", "#F6F8F4"] },
  { id: "ajax", name: "Ajax", country: "Países Bajos", tier: "europa_top", prestige: 83, colors: ["#F6F8F4", "#B91C1C"] },
  { id: "atletico_madrid", name: "Atlético de Madrid", country: "España", tier: "europa_top", prestige: 90, colors: ["#7F1D1D", "#F6F8F4"] },
  { id: "borussia_dortmund", name: "Borussia Dortmund", country: "Alemania", tier: "europa_top", prestige: 88, colors: ["#EAB308", "#000000"] },
  { id: "inter_milan", name: "Inter de Milán", country: "Italia", tier: "europa_top", prestige: 91, colors: ["#0C1B4D", "#000000"] },
  { id: "fc_barcelona", name: "FC Barcelona", country: "España", tier: "europa_top", prestige: 96, colors: ["#1D4ED8", "#B91C1C"] },
  { id: "real_madrid", name: "Real Madrid", country: "España", tier: "europa_top", prestige: 97, colors: ["#F6F8F4", "#EAB308"] },
  { id: "manchester_city", name: "Manchester City", country: "Inglaterra", tier: "europa_top", prestige: 96, colors: ["#38BDF8", "#F6F8F4"] },
  { id: "psg", name: "Paris Saint-Germain", country: "Francia", tier: "europa_top", prestige: 93, colors: ["#0C1B4D", "#B91C1C"] },
];

export function getClubById(id: string): Club {
  const club = CLUBS.find((c) => c.id === id);
  if (!club) throw new Error(`Club no encontrado: ${id}`);
  return club;
}

export function clubsByTier(tier: Club["tier"]): Club[] {
  return CLUBS.filter((c) => c.tier === tier);
}

/** Clubes de arranque: siempre ascenso argentino, como manda la tradición. */
export function startingClubs(): Club[] {
  return clubsByTier("ascenso");
}
