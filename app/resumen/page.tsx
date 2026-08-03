"use client";
 
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toPng } from "html-to-image";
import { Header } from "@/components/Header";
import { ShareCard } from "@/components/ShareCard";
import { CareerTimeline } from "@/components/CareerTimeline";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGameStore } from "@/store/useGameStore";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { Download, RotateCcw, Save } from "lucide-react";
 
export default function ResumenPage() {
  const router = useRouter();
  const career = useGameStore((s) => s.career);
  const resetCareer = useGameStore((s) => s.resetCareer);
 
  const [mounted, setMounted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
 
  useEffect(() => setMounted(true), []);
 
  useEffect(() => {
    if (!mounted) return;
    if (!career || !career.finished) {
      router.replace(career ? "/carrera" : "/crear-jugador");
    }
  }, [mounted, career, router]);
 
  if (!mounted || !career || !career.finished) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-3xl px-5 py-16 text-center text-chalk-400">Cargando resumen...</main>
      </>
    );
  }
 
  const { player, rival, log } = career;
 
  async function handleDownload() {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { pixelRatio: 2 });
    const link = document.createElement("a");
    link.download = `${player.firstName}-${player.lastName}-el-camino.png`;
    link.href = dataUrl;
    link.click();
  }
 
  async function handleSave() {
    // Capturamos career en una constante local antes de cualquier await.
    // Así TypeScript sabe que no es null en todo el bloque, independientemente
    // de si el estado del componente cambia durante las suspensiones del async.
    const snapshot = career;
    if (!snapshot) return;
 
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setSaving(true);
    setSaveError(null);
    try {
      const { data: userData } = await supabase.auth.getUser();
      const { error } = await supabase.from("careers").insert({
        user_id: userData.user?.id ?? null,
        player_name: `${player.firstName} ${player.lastName}`,
        nationality: player.nationality,
        position: player.position,
        seasons: player.season - 1,
        goals: player.goals,
        assists: player.assists,
        peak_overall: player.peakOverall,
        peak_market_value: player.peakMarketValue,
        titles: player.titles.length,
        final_club: player.currentClubId,
        is_daily_run: snapshot.isDailyRun,
        seed: snapshot.seed,
        full_state: snapshot,
      });
      if (error) throw error;
      setSaved(true);
    } catch {
      setSaveError("No se pudo guardar. Probá de nuevo en un rato.");
    } finally {
      setSaving(false);
    }
  }
 
  function handlePlayAgain() {
    resetCareer();
    router.push("/crear-jugador");
  }
 
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-grass-400">Fin de carrera</p>
          <h1 className="mt-1 font-display text-3xl tracking-wide text-chalk-100 sm:text-4xl">
            {player.retirementReason ?? "Carrera finalizada"}
          </h1>
        </div>
 
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <ShareCard ref={cardRef} player={player} rival={rival} peakOverall={player.peakOverall} peakMarketValue={player.peakMarketValue} />
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button onClick={handleDownload}>
                <Download className="h-4 w-4" />
                Descargar carta
              </Button>
              {isSupabaseConfigured && (
                <Button variant="secondary" onClick={handleSave} disabled={saving || saved}>
                  <Save className="h-4 w-4" />
                  {saved ? "Guardada" : saving ? "Guardando..." : "Guardar carrera"}
                </Button>
              )}
              <Button variant="outline" onClick={handlePlayAgain}>
                <RotateCcw className="h-4 w-4" />
                Jugar de nuevo
              </Button>
            </div>
            {saveError && <p className="mt-2 text-center text-sm text-redcard-500">{saveError}</p>}
          </div>
 
          <div>
            <Card>
              <CardContent className="pt-5">
                <h2 className="mb-4 font-display text-lg tracking-wide text-chalk-100">
                  La carrera completa
                </h2>
                <div className="max-h-[560px] overflow-y-auto pr-2">
                  <CareerTimeline log={log} />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
 
