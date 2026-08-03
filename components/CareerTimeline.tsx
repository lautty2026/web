import type { ElementType } from "react";
import { CareerLogEntry } from "@/types/game";
import { Trophy, Stethoscope, ArrowRightLeft, Flag, Info, Swords } from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<CareerLogEntry["kind"], ElementType> = {
  decision: Swords,
  transfer: ArrowRightLeft,
  titulo: Trophy,
  lesion: Stethoscope,
  retiro: Flag,
  sistema: Info,
};

const COLORS: Record<CareerLogEntry["kind"], string> = {
  decision: "text-chalk-400",
  transfer: "text-grass-400",
  titulo: "text-gold-400",
  lesion: "text-redcard-500",
  retiro: "text-chalk-300",
  sistema: "text-chalk-500",
};

export function CareerTimeline({ log }: { log: CareerLogEntry[] }) {
  const reversed = [...log].reverse();
  return (
    <ol className="space-y-4">
      {reversed.map((entry, idx) => {
        const Icon = ICONS[entry.kind];
        return (
          <li key={`${entry.season}-${idx}`} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pitch-800 border border-pitch-600", COLORS[entry.kind])}>
                <Icon className="h-4 w-4" />
              </div>
              {idx < reversed.length - 1 && <div className="mt-1 h-full w-px flex-1 bg-pitch-700" />}
            </div>
            <div className="pb-4">
              <p className="text-xs font-mono text-chalk-500">
                Temporada {entry.season} · {entry.age} años
              </p>
              <p className="font-semibold text-chalk-100">{entry.headline}</p>
              <p className="text-sm text-chalk-400">{entry.detail}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
