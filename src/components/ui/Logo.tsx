import wordmark from "@/assets/playr-wordmark.svg";

interface LogoProps {
  className?: string;
  /** Height in px. Width scales proportionally. */
  height?: number;
  /**
   * Kept for backwards compatibility. The wordmark always includes the word,
   * so this prop is a no-op now.
   */
  showWord?: boolean;
}

/**
 * PLAYR wordmark.
 *
 * Uses the provided SVG asset with an automatic invert filter in dark mode:
 * - Light mode: letters render black, counters (interior holes) render as the page background
 *   because the original white-bg rect has been stripped.
 * - Dark mode: `filter: invert()` flips letters to white and counters to black — both blend
 *   correctly with their respective backgrounds.
 */
export default function PlayrLogo({ className = "", height = 20 }: LogoProps) {
  return (
    <img
      src={wordmark}
      alt="PLAYR"
      draggable={false}
      style={{ height }}
      className={`select-none dark:invert dark:brightness-[1.02] transition-[filter] duration-300 ${className}`}
    />
  );
}
