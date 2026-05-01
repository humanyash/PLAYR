import { motion } from "framer-motion";
import { Check, Mic, Play, Sparkles } from "lucide-react";
import { LOGOS, type Logo } from "@/lib/logos";
import BrandLogo from "../ui/BrandLogo";

export interface StudioStep {
  label: string;
  done?: boolean;
  active?: boolean;
}

const DEFAULT_STEPS: StudioStep[] = [
  { label: "Introduce yourself", done: true },
  { label: "Mention the product", done: true },
  { label: "Share your experience", active: true },
  { label: "Close with CTA" },
];

interface PlayerStudioMockProps {
  eyebrow?: string;
  title?: string;
  steps?: StudioStep[];
  brandLogo?: Logo;
  timecode?: string;
  guidedLabel?: string;
  primaryCta?: string;
  secondaryCta?: string;
}

export default function PlayerStudioMock({
  eyebrow = "Brief · Nike × Colorado",
  title = 'Authentic "first pair" story',
  steps = DEFAULT_STEPS,
  brandLogo = LOGOS.nike,
  timecode = "REC · 00:23",
  guidedLabel = "Guided",
  primaryCta = "Preview",
  secondaryCta = "Retake",
}: PlayerStudioMockProps = {}) {
  return (
    <div className="relative flex justify-center">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[300px] rounded-[60px] bg-gradient-brand-soft blur-3xl opacity-50"
      />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative force-dark-ui"
        style={{ colorScheme: "dark" }}
      >
        <div className="relative w-[280px] h-[560px] rounded-[48px] bg-gradient-to-b from-ink-700 to-ink-900 p-[3px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
          <div className="absolute inset-0 rounded-[48px] bg-gradient-to-br from-white/20 via-white/0 to-white/10 opacity-40 pointer-events-none" />

          <div className="relative h-full w-full rounded-[45px] bg-ink-950 overflow-hidden">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 h-6 w-28 rounded-full bg-black z-20" />

            <div className="relative h-full w-full flex flex-col">
              <div className="relative h-[240px] bg-gradient-to-br from-ink-700 via-ink-800 to-ink-950 overflow-hidden">
                <motion.div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 60%, rgba(244,63,94,0.3), transparent 60%)",
                  }}
                  animate={{ opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                <div className="absolute inset-0 grid place-items-center">
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 rounded-full bg-coral-500"
                      style={{ filter: "blur(20px)" }}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                    <div className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-brand">
                      <div className="absolute inset-[2px] rounded-full bg-ink-900 grid place-items-center">
                        <Mic className="h-5 w-5 text-text-primary" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-12 inset-x-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-white/90">{timecode}</span>
                  </div>
                  <BrandLogo logo={brandLogo} height={14} mono />
                </div>

                <div className="absolute bottom-3 inset-x-4 flex gap-0.5 items-end h-8">
                  {Array.from({ length: 40 }).map((_, i) => {
                    const h = 20 + Math.sin(i * 0.4) * 40 + Math.random() * 40;
                    return (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-full bg-gradient-brand"
                        style={{ height: `${Math.min(100, h)}%` }}
                        animate={{ scaleY: [1, 0.4, 1] }}
                        transition={{
                          duration: 0.8 + (i % 3) * 0.15,
                          repeat: Infinity,
                          delay: i * 0.04,
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex-1 flex flex-col px-5 pt-5 pb-4 gap-3 overflow-hidden">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.15em] text-text-muted">
                      {eyebrow}
                    </div>
                    <div className="text-[13px] text-text-primary mt-0.5">{title}</div>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-text-secondary">
                    <Sparkles className="h-2.5 w-2.5" />
                    {guidedLabel}
                  </div>
                </div>

                <div className="flex-1 space-y-2">
                  {steps.map((step, i) => (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 ${
                        step.active
                          ? "bg-gradient-brand-soft border border-coral-500/30"
                          : step.done
                          ? "bg-white/[0.03]"
                          : "bg-white/[0.02] opacity-60"
                      }`}
                    >
                      <div
                        className={`grid h-4 w-4 place-items-center rounded-full shrink-0 ${
                          step.done
                            ? "bg-gradient-brand"
                            : step.active
                            ? "border border-coral-500 bg-coral-500/20"
                            : "border border-white/15"
                        }`}
                      >
                        {step.done && <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />}
                        {step.active && (
                          <div className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
                        )}
                      </div>
                      <div
                        className={`text-[11.5px] ${
                          step.active ? "text-text-primary font-medium" : "text-text-secondary"
                        }`}
                      >
                        {step.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 rounded-xl bg-white/5 border border-white/10 text-[11px] text-text-secondary py-2">
                    {secondaryCta}
                  </button>
                  <button className="flex-1 rounded-xl bg-gradient-brand text-[11px] text-white py-2 inline-flex items-center justify-center gap-1">
                    <Play className="h-3 w-3" />
                    {primaryCta}
                  </button>
                </div>

                <div className="rounded-lg bg-white/[0.02] border border-white/5 px-3 py-2">
                  <div className="flex items-center gap-1.5 text-[9px] text-text-muted">
                    <Check className="h-2.5 w-2.5 text-coral-500" />
                    Disclosure added automatically
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
