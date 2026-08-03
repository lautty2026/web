import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { formatMoney } from "@/lib/utils";
import { Trophy } from "lucide-react";

export const metadata = { title: "Ranking" };
export const revalidate = 60;

interface RankingRow {
  id: string;
  player_name: string;
  final_club: string;
  goals: number;
  titles: number;
  peak_overall: number;
  peak_market_value: number;
}

const MOCK_ROWS: RankingRow[] = [
  { id: "1", player_name: "L. Guarnizo", final_club: "Real Madrid", goals: 312, titles: 9, peak_overall: 93, peak_market_value: 120000 },
  { id: "2", player_name: "F. Cardozo", final_club: "Manchester City", goals: 288, titles: 11, peak_overall: 91, peak_market_value: 110000 },
  { id: "3", player_name: "T. Almada Jr.", final_club: "River Plate", goals: 261, titles: 7, peak_overall: 88, peak_market_value: 65000 },
  { id: "4", player_name: "N. Bracamonte", final_club: "Inter de Milán", goals: 244, titles: 6, peak_overall: 87, peak_market_value: 72000 },
  { id: "5", player_name: "E. Duarte", final_club: "Benfica", goals: 229, titles: 8, peak_overall: 86, peak_market_value: 58000 },
];

async function getRanking(): Promise<{ rows: RankingRow[]; isMocked: boolean }> {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return { rows: MOCK_ROWS, isMocked: true };

  const { data, error } = await supabase
    .from("careers")
    .select("id, player_name, final_club, goals, titles, peak_overall, peak_market_value")
    .order("goals", { ascending: false })
    .limit(20);

  if (error || !data || data.length === 0) return { rows: MOCK_ROWS, isMocked: true };
  return { rows: data as RankingRow[], isMocked: false };
}

export default async function RankingPage() {
  const { rows, isMocked } = await getRanking();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <div className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-gold-500" />
          <h1 className="font-display text-3xl tracking-wide text-chalk-100">Ranking de leyendas</h1>
        </div>
        <p className="mt-2 text-chalk-400">
          {isMocked
            ? "Todavía no hay carreras guardadas en la base — estos son ejemplos. Terminá tu carrera y guardala para aparecer acá."
            : "Las mejores carreras guardadas por la comunidad, ordenadas por goles."}
        </p>

        <Card className="mt-6">
          <CardContent className="pt-5">
            <div className="divide-y divide-pitch-700">
              {rows.map((row, i) => (
                <div key={row.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="w-6 font-mono text-sm text-chalk-500">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-chalk-100">{row.player_name}</p>
                      <p className="text-xs text-chalk-500">{row.final_club}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <p className="font-mono text-sm text-grass-400">{row.goals}</p>
                      <p className="text-[10px] uppercase text-chalk-500">goles</p>
                    </div>
                    <div>
                      <p className="font-mono text-sm text-gold-400">{row.titles}</p>
                      <p className="text-[10px] uppercase text-chalk-500">títulos</p>
                    </div>
                    <div>
                      <p className="font-mono text-sm text-chalk-100">{formatMoney(row.peak_market_value)}</p>
                      <p className="text-[10px] uppercase text-chalk-500">pico</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
