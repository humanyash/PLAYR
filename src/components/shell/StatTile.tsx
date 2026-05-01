import type { ReactNode } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

interface StatTileProps {
  label: string;
  value: ReactNode;
  delta?: { value: string; positive?: boolean } | null;
  hint?: string;
  icon?: ReactNode;
  className?: string;
}

export default function StatTile({
  label,
  value,
  delta,
  hint,
  icon,
  className = "",
}: StatTileProps) {
  return (
    <div
      className={`rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-ink-800/60 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">{label}</div>
        {icon && <div className="text-text-muted">{icon}</div>}
      </div>
      <div className="mt-2 text-[22px] font-semibold tracking-tight text-text-primary font-mono tabular-nums">
        {value}
      </div>
      <div className="mt-1 flex items-center gap-2 text-[11px]">
        {delta && (
          <span
            className={`inline-flex items-center gap-1 font-mono tabular-nums ${
              delta.positive ? "text-emerald-400" : "text-brand-400"
            }`}
          >
            {delta.positive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {delta.value}
          </span>
        )}
        {hint && <span className="text-text-muted">{hint}</span>}
      </div>
    </div>
  );
}
