import { forwardRef } from "react";
import { Player, RivalState } from "@/types/game";
import { getClubById } from "@/lib/game/clubs";
import { formatMoney, initials } from "@/lib/utils";

export const ShareCard = forwardRef<HTMLDivElement, { player: Player; rival: RivalState; peakOverall: number; peakMarketValue: number }>(
  ({ player, rival, peakOverall, peakMarketValue }, ref) => {
    const club = getClubById(player.currentClubId);
    const clubsPlayed = player.history.map((h) => getClubById(h.clubId).name);
    const won = player.goals + player.titles.length * 5 > rival.goals + rival.titles * 5;

    return (
      <div
        ref={ref}
        className="player-card mx-auto w-full max-w-md overflow-hidden p-8"
        style={{ background: "linear-gradient(180deg, #122417 0%, #070F0B 100%)" }}
      >
        <span className="jersey-number-watermark -right-6 -top-10">{player.jerseyNumber}</span>
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-grass-400">El Camino</span>
            <span className="font-mono text-xs text-chalk-500">
              {player.retired ? "Retirado" : `Temporada ${player.season}`}
            </span>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-grass-500 font-display text-xl text-grass-400">
              {initials(player.firstName, player.lastName)}
            </div>
            <div>
              <p className="font-display text-2xl leading-tight tracking-wide text-chalk-100">
                {player.firstName} {player.lastName}
              </p>
              <p className="text-sm text-chalk-400">
                {player.position} · {player.nationality} · #{player.jerseyNumber}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-pitch-900/60 py-3">
              <p className="font-mono text-xl text-chalk-100">{player.goals}</p>
              <p className="text-[10px] uppercase text-chalk-500">Goles</p>
            </div>
            <div className="rounded-xl bg-pitch-900/60 py-3">
              <p className="font-mono text-xl text-chalk-100">{player.assists}</p>
              <p className="text-[10px] uppercase text-chalk-500">Asistencias</p>
            </div>
            <div className="rounded-xl bg-pitch-900/60 py-3">
              <p className="font-mono text-xl text-gold-400">{player.titles.length}</p>
              <p className="text-[10px] uppercase text-chalk-500">Títulos</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-pitch-900/60 py-3">
              <p className="font-mono text-lg text-grass-400">{peakOverall}</p>
              <p className="text-[10px] uppercase text-chalk-500">Overall máximo</p>
            </div>
            <div className="rounded-xl bg-pitch-900/60 py-3">
              <p className="font-mono text-lg text-gold-400">{formatMoney(peakMarketValue)}</p>
              <p className="text-[10px] uppercase text-chalk-500">Valor máximo</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-[10px] uppercase tracking-wide text-chalk-500">Clubes</p>
            <p className="mt-1 text-sm text-chalk-300">{clubsPlayed.join(" → ")}</p>
          </div>

          <div className="mt-4">
            <p className="text-[10px] uppercase tracking-wide text-chalk-500">
              Vs. {rival.name}
            </p>
            <p className="mt-1 text-sm text-chalk-300">
              {won ? "Terminaste arriba de tu rival." : "Tu rival terminó arriba esta vez."} ({rival.goals} goles,{" "}
              {rival.titles} títulos)
            </p>
          </div>

          <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-widest text-chalk-600">
            elcamino.vercel.app
          </p>
        </div>
      </div>
    );
  }
);
ShareCard.displayName = "ShareCard";
