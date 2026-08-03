import { Club } from "@/types/game";

const TIER_LABEL: Record<Club["tier"], string> = {
  ascenso: "Ascenso",
  primera: "Primera",
  europa_media: "Europa",
  europa_top: "Europa",
};

export function ClubBadge({ club, size = "md" }: { club: Club; size?: "sm" | "md" | "lg" }) {
  const dims = size === "sm" ? "h-8 w-8 text-[10px]" : size === "lg" ? "h-14 w-14 text-sm" : "h-10 w-10 text-xs";
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex ${dims} shrink-0 items-center justify-center rounded-full border-2 font-display`}
        style={{ borderColor: club.colors[0], background: `${club.colors[0]}22`, color: club.colors[0] }}
        title={club.name}
      >
        {club.name.slice(0, 2).toUpperCase()}
      </div>
      <div>
        <p className="text-sm font-semibold text-chalk-100">{club.name}</p>
        <p className="text-xs text-chalk-500">
          {club.country} · {TIER_LABEL[club.tier]}
        </p>
      </div>
    </div>
  );
}
