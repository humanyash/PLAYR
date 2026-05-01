import { motion } from "framer-motion";

interface SwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export default function Switch({
  checked,
  onChange,
  label,
  description,
  disabled,
}: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`w-full flex items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
        checked
          ? "border-coral-500/30 bg-coral-500/[0.06]"
          : "border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
      } ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
    >
      <span
        className={`relative mt-0.5 h-4 w-7 shrink-0 rounded-full transition-colors ${
          checked ? "bg-gradient-brand" : "bg-white/15"
        }`}
      >
        <motion.span
          className="absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm"
          animate={{ x: checked ? 14 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </span>
      {(label || description) && (
        <span className="min-w-0 flex-1">
          {label && (
            <span className="block text-[12.5px] text-text-primary">
              {label}
            </span>
          )}
          {description && (
            <span className="mt-0.5 block text-[11px] text-text-muted leading-snug">
              {description}
            </span>
          )}
        </span>
      )}
    </button>
  );
}
