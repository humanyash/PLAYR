import {
  ALargeSmall,
  Contrast,
  ZapOff,
  Type,
} from "lucide-react";
import { useAccessibility } from "./AccessibilityContext";

interface PillBtnProps {
  label: string;
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
  badge?: string;
}

function PillBtn({ label, pressed, onClick, children, badge }: PillBtnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      aria-label={label}
      title={label}
      className={`relative grid h-8 w-8 place-items-center rounded-lg border transition-colors ${
        pressed
          ? "border-coral-500/40 bg-coral-500/15 text-coral-300"
          : "border-white/8 bg-white/[0.02] text-text-secondary hover:text-text-primary hover:bg-white/[0.06]"
      }`}
    >
      {children}
      {badge && (
        <span className="absolute -bottom-1 -right-1 rounded-full bg-ink-950 border border-white/10 px-1 text-[9px] font-mono text-text-muted leading-[14px]">
          {badge}
        </span>
      )}
    </button>
  );
}

export default function A11yCluster() {
  const a11y = useAccessibility();

  return (
    <div className="mt-2 border-t border-white/5 pt-3">
      <div className="px-1.5 pb-1.5 text-[10px] uppercase tracking-[0.18em] text-text-muted">
        Accessibility
      </div>
      <div className="flex items-center gap-1.5">
        <PillBtn
          label={`Text size ${a11y.textSize} of 3`}
          pressed={a11y.textSize !== 1}
          onClick={a11y.cycleTextSize}
          badge={`${a11y.textSize}x`}
        >
          <ALargeSmall className="h-4 w-4" />
        </PillBtn>
        <PillBtn
          label="High contrast"
          pressed={a11y.highContrast}
          onClick={a11y.toggleHighContrast}
        >
          <Contrast className="h-4 w-4" />
        </PillBtn>
        <PillBtn
          label="Reduce motion"
          pressed={a11y.reduceMotion}
          onClick={a11y.toggleReduceMotion}
        >
          <ZapOff className="h-4 w-4" />
        </PillBtn>
        <PillBtn
          label="Dyslexia-friendly font"
          pressed={a11y.dyslexicFont}
          onClick={a11y.toggleDyslexicFont}
        >
          <Type className="h-4 w-4" />
        </PillBtn>
      </div>
    </div>
  );
}
