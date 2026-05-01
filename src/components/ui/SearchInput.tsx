import { Search, X } from "lucide-react";
import type { InputHTMLAttributes } from "react";

interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Optional keyboard shortcut hint, e.g. "/" or "⌘K" */
  shortcut?: string;
  className?: string;
}

/**
 * Reusable contextual search input. Rounded pill with a magnifier icon,
 * optional clear button once the input has value, and an optional keyboard
 * shortcut kbd hint. Theme-aware via the existing bg-white/* overrides.
 */
export default function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
  shortcut,
  className = "",
  ...rest
}: SearchInputProps) {
  return (
    <div
      className={`flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 focus-within:border-white/25 hover:bg-white/[0.04] transition-colors ${className}`}
    >
      <Search className="h-3.5 w-3.5 text-text-muted shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 min-w-0 bg-transparent outline-none text-[12.5px] text-text-primary placeholder:text-text-muted"
        {...rest}
      />
      {value.length > 0 ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="grid h-5 w-5 place-items-center rounded-full text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors"
        >
          <X className="h-3 w-3" />
        </button>
      ) : shortcut ? (
        <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[9.5px] text-text-muted font-mono">
          {shortcut}
        </kbd>
      ) : null}
    </div>
  );
}
