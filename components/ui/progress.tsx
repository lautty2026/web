import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number; // 0-100
  className?: string;
  barClassName?: string;
}

export function Progress({ value, className, barClassName }: ProgressProps) {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-pitch-700", className)}>
      <div
        className={cn("h-full rounded-full bg-grass-500 transition-all duration-500", barClassName)}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}
