import { motion } from "framer-motion";

interface GlowOrbProps {
  className?: string;
  size?: number;
  color?: string;
  delay?: number;
  blur?: number;
}

export default function GlowOrb({
  className = "",
  size = 600,
  color = "#F43F5E",
  delay = 0,
  blur = 120,
}: GlowOrbProps) {
  return (
    // Wrapper carries the theme-aware opacity; inner motion.div animates freely.
    // In light mode the orb is dimmed (40%) so the cream background isn't washed out.
    <div className={`pointer-events-none absolute dark:opacity-100 opacity-40 transition-opacity duration-300 ${className}`}>
      <motion.div
        aria-hidden
        className="rounded-full"
        style={{
          width: size,
          height: size,
          background: color,
          filter: `blur(${blur}px)`,
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      />
    </div>
  );
}
