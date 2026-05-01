import { motion } from "framer-motion";
import AnimatedCounter from "../ui/AnimatedCounter";

const STATS = [
  {
    label: "in NIL volume routed through PLAYR",
    value: 12,
    prefix: "$",
    suffix: "M+",
    caption: "across campaigns, content, and payout",
  },
  {
    label: "deal completion rate",
    value: 99.8,
    suffix: "%",
    decimals: 1,
    caption: "vs ~58% industry average",
  },
  {
    label: "avg university approval time",
    value: 24,
    suffix: "hr",
    caption: "from submission to sponsor review",
  },
];

export default function StatsBackbone() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 [background:radial-gradient(ellipse_at_center,rgba(220,38,38,0.18)_0%,var(--bg-base)_70%)] dark:[background:radial-gradient(ellipse_at_center,rgba(220,38,38,0.04)_0%,var(--bg-base)_78%)]"
      />

      <div className="opacity-100 dark:opacity-30">
        <RadialBurst />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="text-[11px] uppercase tracking-[0.18em] text-text-muted">By the numbers</div>
          <h2 className="mt-4 text-display-lg font-semibold text-balance">
            <span className="text-text-primary">The backbone of</span>{" "}
            <span className="font-serif italic gradient-text">college NIL.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] text-text-secondary">
            Built for universities that refuse to be passive, brands that need execution, and athletes who want to get paid on time.
          </p>
        </motion.div>

        <div className="mt-14 md:mt-16 grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.65, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center px-8 py-8 md:py-0 first:pl-0 last:pr-0"
            >
              <div className="text-[clamp(2.8rem,5.5vw,4.5rem)] font-semibold tracking-[-0.04em] leading-none">
                <span className="gradient-text">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </span>
              </div>
              <div className="mt-3 text-[13.5px] font-medium text-text-secondary">{stat.label}</div>
              <div className="mt-1.5 text-[12px] text-text-muted max-w-[200px]">{stat.caption}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RadialBurst() {
  const lines = Array.from({ length: 48 });
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px]">
        <svg viewBox="0 0 800 800" className="w-full h-full">
          <defs>
            <radialGradient id="burstFade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#DC2626" stopOpacity="0.8" />
              <stop offset="40%" stopColor="#F97316" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
            </radialGradient>
            <mask id="burstMask">
              <rect width="100%" height="100%" fill="url(#burstFade)" />
            </mask>
          </defs>
          <g mask="url(#burstMask)" stroke="#DC2626" strokeOpacity="0.35" strokeWidth="0.5">
            {lines.map((_, i) => {
              const angle = (i / lines.length) * Math.PI * 2;
              const x = 400 + Math.cos(angle) * 380;
              const y = 400 + Math.sin(angle) * 380;
              return <line key={i} x1="400" y1="400" x2={x} y2={y} />;
            })}
          </g>
        </svg>
      </div>

      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[200px] w-[200px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(251,191,36,0.45) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
