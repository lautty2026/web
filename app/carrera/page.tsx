"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { StatsPanel } from "@/components/StatsPanel";
import { DecisionCard } from "@/components/DecisionCard";
import { TransferOffers } from "@/components/TransferOffers";
import { CareerTimeline } from "@/components/CareerTimeline";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGameStore } from "@/store/useGameStore";

export default function CarreraPage() {
  const router = useRouter();
  const career = useGameStore((s) => s.career);
  const resolveCurrentDecision = useGameStore((s) => s.resolveCurrentDecision);
  const chooseTransfer = useGameStore((s) => s.chooseTransfer);
  const skipTransfers = useGameStore((s) => s.skipTransfers);
  const requestVoluntaryRetirement = useGameStore((s) => s.requestVoluntaryRetirement);

  const [mounted, setMounted] = useState(false);
  const [confirmingRetirement, setConfirmingRetirement] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    if (!career) {
      router.replace("/crear-jugador");
      return;
    }
    if (career.finished) {
      router.replace("/resumen");
    }
  }, [mounted, career, router]);

  if (!mounted || !career || career.finished) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-5xl px-5 py-16 text-center text-chalk-400">Cargando carrera...</main>
      </>
    );
  }

  const { player, rival, log, pendingEvent, pendingTransferOffers } = career;
  const canRetire = player.age >= 30;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-grass-400">
              Temporada {player.season} {career.isDailyRun && "· Carrera del Día"}
            </p>
            <h1 className="font-display text-2xl tracking-wide text-chalk-100 sm:text-3xl">
              {player.firstName} {player.lastName}
            </h1>
          </div>
          {canRetire && !pendingTransferOffers && (
            <Button variant="outline" size="sm" onClick={() => setConfirmingRetirement(true)}>
              Retirarme
            </Button>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="order-2 lg:order-1">
            <StatsPanel player={player} rival={rival} />
          </div>

          <div className="order-1 space-y-6 lg:order-2">
            {confirmingRetirement && (
              <Card>
                <CardContent className="space-y-4 pt-5">
                  <h2 className="font-display text-xl tracking-wide text-chalk-100">
                    ¿Colgar los botines acá?
                  </h2>
                  <p className="text-chalk-400">
                    Tu carrera queda con {player.goals} goles, {player.titles.length} títulos y un
                    overall de {player.overall}. Esto no se puede deshacer.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      variant="danger"
                      onClick={() =>
                        requestVoluntaryRetirement(
                          "Decide retirarse en sus propios términos, con la cabeza bien en alto."
                        )
                      }
                    >
                      Sí, retirarme
                    </Button>
                    <Button variant="ghost" onClick={() => setConfirmingRetirement(false)}>
                      Seguir jugando
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {!confirmingRetirement && pendingTransferOffers && pendingTransferOffers.length > 0 && (
              <TransferOffers offers={pendingTransferOffers} onChoose={chooseTransfer} onSkip={skipTransfers} />
            )}

            {!confirmingRetirement && !pendingTransferOffers && pendingEvent && (
              <DecisionCard event={pendingEvent} onChoose={resolveCurrentDecision} />
            )}

            {!confirmingRetirement && !pendingTransferOffers && !pendingEvent && (
              <Card>
                <CardContent className="pt-5 text-chalk-400">
                  No hay más decisiones disponibles por ahora. Podés retirarte cuando quieras desde acá.
                </CardContent>
              </Card>
            )}

            <div>
              <h3 className="mb-3 font-display text-lg tracking-wide text-chalk-100">Historial</h3>
              <CareerTimeline log={log} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
