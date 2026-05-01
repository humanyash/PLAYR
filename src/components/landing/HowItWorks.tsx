import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import {
  Megaphone,
  Zap,
  Handshake,
  ClipboardCheck,
  Wand2,
  CheckCircle2,
  DollarSign,
} from "lucide-react";

const STEPS = [
  {
    title: "Campaign",
    subtitle: "Brand drafts goal, budget, content type.",
    icon: Megaphone,
  },
  {
    title: "Match",
    subtitle: "System suggests athletes with why-it-fits.",
    icon: Zap,
  },
  {
    title: "Accept",
    subtitle: "Athlete accepts, declines, or counters.",
    icon: Handshake,
  },
  {
    title: "Review",
    subtitle: "University auto-checks risk & compliance.",
    icon: ClipboardCheck,
  },
  {
    title: "Create",
    subtitle: "Athlete records in Player Studio.",
    icon: Wand2,
  },
  {
    title: "Approve",
    subtitle: "Brand approves or requests revision.",
    icon: CheckCircle2,
  },
  {
    title: "Pay",
    subtitle: "Payment released. Deal closed.",
    icon: DollarSign,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  // Track progress against the icon row itself: 0% when it first enters the
  // viewport, 100% when it is vertically centered on screen. The line always
  // finishes right as the icons reach the middle of the screen.
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "center center"],
  });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const sparkleLeft = progressWidth;

  return (
    <section id="how" ref={sectionRef} className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[11px] uppercase tracking-[0.18em] text-text-muted"
          >
            Lifecycle
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 text-display-lg font-semibold text-balance"
          >
            <span className="text-text-primary">From brief to </span>
            <span className="font-serif italic gradient-text">payout</span>
            <span className="text-text-primary">, in one system.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-[15px] text-text-secondary"
          >
            Seven steps. Every one of them tracked, logged, and visible to the university.
          </motion.p>
        </div>

        <div ref={rowRef} className="mt-16 md:mt-20 relative">
          <div className="relative hidden md:block">
            <div className="absolute top-[29px] left-0 right-0 h-[2px] bg-white/8 rounded-full" />
            <motion.div
              style={{ width: progressWidth }}
              className="absolute top-[29px] left-0 h-[2px] bg-gradient-brand shadow-glow-sm rounded-full"
            />
            <motion.div
              aria-hidden
              style={{ left: sparkleLeft }}
              className="pointer-events-none absolute top-[30px] -translate-x-1/2 -translate-y-1/2"
            >
              <span className="block h-2 w-2 rounded-full bg-coral-500 shadow-[0_0_16px_rgba(244,63,94,0.9)]" />
              <span className="absolute inset-0 -m-1 rounded-full bg-coral-500/40 blur-md" />
            </motion.div>

            <div className="grid grid-cols-7 gap-2">
              {STEPS.map((step, i) => (
                <StepNode
                  key={step.title}
                  step={step}
                  index={i}
                  total={STEPS.length}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>

          <div className="md:hidden flex flex-col gap-3">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-4 p-4 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl"
                >
                  <div
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--bg-surface-elevated) 0%, var(--bg-surface) 100%)",
                    }}
                  >
                    <Icon className="h-4 w-4 text-coral-500" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-text-faint">0{i + 1}</div>
                    <div className="mt-0.5 text-[14px] font-medium text-text-primary">
                      {step.title}
                    </div>
                    <div className="text-[12px] text-text-secondary mt-0.5">
                      {step.subtitle}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 grid gap-3 md:grid-cols-3 max-w-3xl mx-auto"
        >
          {[
            { label: "Missed deadline", tone: "bg-amber-400" },
            { label: "Too many revisions", tone: "bg-orange-500" },
            { label: "Compliance flag", tone: "bg-coral-500" },
          ].map((edge) => (
            <div
              key={edge.label}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${edge.tone}`} />
              <span className="text-[12px] text-text-secondary">
                Edge case: {edge.label} → university steps in
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

interface StepNodeProps {
  step: (typeof STEPS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StepNode({ step, index, total, progress }: StepNodeProps) {
  const Icon = step.icon;
  const center = (index + 0.5) / total;
  const preRamp = 0.03;
  const postPeak = 0.05;

  const start = Math.max(0, center - preRamp);
  const peak = Math.max(0, center - 0.005);
  const end = Math.min(1, center + postPeak);

  const glow = useTransform(progress, [start, peak, end, 1], [0, 1, 1, 1]);
  const ringBorder = useTransform(
    glow,
    [0, 1],
    ["rgba(255,255,255,0.1)", "rgba(244,63,94,0.55)"]
  );
  const iconColor = useTransform(
    glow,
    [0, 1],
    ["rgba(168,161,199,1)", "rgba(244,63,94,1)"]
  );
  const haloOpacity = useTransform(glow, [0, 1], [0, 0.9]);
  const haloScale = useTransform(glow, [0, 1], [0.7, 1.15]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 25% 0px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="flex flex-col items-center text-center relative group"
    >
      <div className="relative z-10 h-[60px] w-[60px]">
        <motion.div
          aria-hidden
          className="absolute inset-[-8px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(244,63,94,0.55), rgba(249,115,22,0.25) 55%, transparent 75%)",
            opacity: haloOpacity,
            scale: haloScale,
          }}
        />
        <motion.div
          className="relative grid h-full w-full place-items-center rounded-full transition-colors group-hover:border-coral-500/40"
          style={{
            border: "1px solid",
            borderColor: ringBorder,
            background: "var(--bg-base)",
          }}
        >
          <div
            className="absolute inset-[3px] rounded-full grid place-items-center"
            style={{
              background:
                "linear-gradient(135deg, var(--bg-surface-elevated) 0%, var(--bg-surface) 100%)",
            }}
          >
            <motion.span style={{ color: iconColor }}>
              <Icon className="h-5 w-5" />
            </motion.span>
          </div>
        </motion.div>
      </div>
      <div className="mt-4 text-[12px] font-mono text-text-faint">0{index + 1}</div>
      <div className="mt-1 text-[14px] font-medium text-text-primary">{step.title}</div>
      <div className="mt-1 text-[11px] text-text-muted px-1 leading-snug">{step.subtitle}</div>
    </motion.div>
  );
}
