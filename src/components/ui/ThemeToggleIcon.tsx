import { AnimatePresence, motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleIconProps {
  theme: "dark" | "light";
  size?: number;
}

/**
 * Sun/moon icon with a rotate-fade crossfade when the theme changes.
 */
export default function ThemeToggleIcon({ theme, size = 14 }: ThemeToggleIconProps) {
  return (
    <span
      aria-hidden
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 inline-flex items-center justify-center"
        >
          {theme === "dark" ? (
            <Sun style={{ width: size, height: size }} strokeWidth={2} />
          ) : (
            <Moon style={{ width: size, height: size }} strokeWidth={2} />
          )}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
