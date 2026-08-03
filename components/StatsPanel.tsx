import { Player, RivalState } from "@/types/game";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatMoney } from "@/lib/utils";
import { getClubById } from "@/lib/game/clubs";
import { ClubBadge } from "@/components/ClubBadge";
import { Swords } from "lucide-react";

function StatRow({ label, value, max = 100, suffix = "" }: { label: string; value: number; max?: number; suffix?: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="uppercase tracking-wide text-chalk-500">{label}</span>
        <span className="font-mono text-chalk-200">
          {Math.round(value)}
          {suffix}
        </span>
      </div>
      <Progress value={(value / max) * 100} />
    </div>
  );
}

export function StatsPanel({ player, rival }: { player: Player; rival: RivalState }) {
  const club = getClubById(player.currentClubId);
  const reputationDisplay = (player.reputation + 100) / 2; // -100..100 -> 0..100

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="space-y-4 pt-5">
          <ClubBadge club={club} size="lg" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-2 text-center">
            <div>
              <p className="font-mono text-lg text-grass-400">{player.age}</p>
              <p className="text-[10px] uppercase text-chalk-500">Edad</p>
            </div>
            <div>
              <p className="font-mono text-lg text-grass-400">{player.overall}</p>
              <p className="text-[10px] uppercase text-chalk-500">Overall</p>
            </div>
            <div>
              <p className="font-mono text-lg text-chalk-100">{player.goals}</p>
              <p className="text-[10px] uppercase text-chalk-500">Goles</p>
            </div>
            <div>
              <p className="font-mono text-lg text-chalk-100">{player.assists}</p>
              <p className="text-[10px] uppercase text-chalk-500">Asistencias</p>
            </div>
            <div>
              <p className="font-mono text-lg text-gold-400">{formatMoney(player.marketValue)}</p>
              <p className="text-[10px] uppercase text-chalk-500">Valor</p>
            </div>
            <div>
              <p className="font-mono text-lg text-chalk-100">{player.titles.length}</p>
              <p className="text-[10px] uppercase text-chalk-500">Títulos</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 pt-5">
          <StatRow label="Moral" value={player.morale} />
          <StatRow label="Estado físico" value={player.fitness} />
          <StatRow label="Reputación" value={reputationDisplay} />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 pt-5">
          <div className="flex items-center gap-2 text-chalk-300">
            <Swords className="h-4 w-4 text-redcard-500" />
            <p className="text-sm font-semibold">Tu rival: {rival.name}</p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="font-mono text-sm text-chalk-100">{rival.goals}</p>
              <p className="text-[10px] uppercase text-chalk-500">Goles</p>
            </div>
            <div>
              <p className="font-mono text-sm text-chalk-100">{rival.titles}</p>
              <p className="text-[10px] uppercase text-chalk-500">Títulos</p>
            </div>
            <div>
              <p className="font-mono text-sm text-chalk-100">{rival.overall}</p>
              <p className="text-[10px] uppercase text-chalk-500">Overall</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
