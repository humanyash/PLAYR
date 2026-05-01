import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface ClickToFillProps {
  /** Shown before the user clicks. Usually describes what data will populate. */
  hint: string;
  /** Optional icon rendered in the empty state. */
  icon?: ReactNode;
  /** The filled content. Only rendered after click. */
  children: ReactNode;
  /** Controlled fill state (overrides internal state if provided). */
  filled?: boolean;
  /** Called when the user clicks the empty target. */
  onFill?: () => void;
  /** Applied to the wrapper element. */
  className?: string;
  /** Size of the empty target. */
  minHeight?: number;
}

export default function ClickToFill({
  hint,
  icon,
  children,
  filled,
  onFill,
  className = "",
  minHeight = 140,
}: ClickToFillProps) {
  const [internalFilled, setInternalFilled] = useState(false);
  const isFilled = filled ?? internalFilled;

  const handleClick = () => {
    if (isFilled) return;
    setInternalFilled(true);
    onFill?.();
  };

  return (
    <div className={`relative ${className}`}>
      <AnimatePresence mode="wait">
        {isFilled ? (
          <motion.div
            key="filled"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        ) : (
          <motion.button
            key="empty"
            type="button"
            onClick={handleClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ minHeight }}
            className="group relative w-full rounded-2xl border border-dashed border-white/15 bg-white/[0.015] px-5 py-5 text-left transition-colors hover:border-coral-500/40 hover:bg-white/[0.03]"
          >
            <div className="flex items-center gap-3 text-text-muted group-hover:text-text-primary transition-colors">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] group-hover:bg-coral-500/10 group-hover:border-coral-500/30 transition-colors">
                {icon ?? <Sparkles className="h-4 w-4" />}
              </span>
              <span className="text-[12.5px]">{hint}</span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
