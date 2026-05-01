import type { ReactNode } from "react";
import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface Pill {
  id: string;
  label: string;
  count?: number;
}

interface FilterBarProps {
  search?: string;
  onSearch?: (v: string) => void;
  placeholder?: string;
  pills?: Pill[];
  activePill?: string;
  onPillChange?: (id: string) => void;
  rightActions?: ReactNode;
}

export default function FilterBar({
  search,
  onSearch,
  placeholder = "Search…",
  pills,
  activePill,
  onPillChange,
  rightActions,
}: FilterBarProps) {
  const [internal, setInternal] = useState("");
  const value = search ?? internal;

  const handleChange = (v: string) => {
    if (onSearch) onSearch(v);
    else setInternal(v);
  };

  return (
    <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-3">
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2 focus-within:border-coral-500/30 transition-colors">
          <Search className="h-3.5 w-3.5 text-text-muted" />
          <input
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-[13px] text-text-primary outline-none placeholder:text-text-muted"
          />
          {value && (
            <button
              type="button"
              onClick={() => handleChange("")}
              aria-label="Clear search"
              className="grid h-5 w-5 place-items-center rounded-full text-text-muted hover:text-text-primary hover:bg-white/10"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {rightActions ? (
            rightActions
          ) : (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary hover:border-white/25 transition-colors"
            >
              <SlidersHorizontal className="h-3 w-3" />
              Filters
            </button>
          )}
        </div>
      </div>

      {pills && pills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pills.map((p) => {
            const active = activePill === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onPillChange?.(p.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] transition-colors ${
                  active
                    ? "border-coral-500/40 bg-coral-500/10 text-text-primary"
                    : "border-white/10 bg-white/[0.02] text-text-secondary hover:text-text-primary hover:bg-white/[0.06]"
                }`}
              >
                {p.label}
                {typeof p.count === "number" && (
                  <span
                    className={`rounded-full px-1.5 text-[10px] font-mono ${
                      active
                        ? "bg-coral-500/20 text-text-primary"
                        : "bg-white/10 text-text-muted"
                    }`}
                  >
                    {p.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
