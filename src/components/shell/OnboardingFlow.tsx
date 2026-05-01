import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import type { Logo } from "@/lib/logos";

export interface OnboardingStep {
  key: string;
  label: string;
  description?: string;
  content: ReactNode;
}

/**
 * Lets a step gate the shell's Continue button. Call with `true` when the
 * step's required inputs are NOT complete; the button will render disabled.
 * The gate is automatically cleared whenever the step changes.
 */
interface OnboardingGate {
  setBlocked: (blocked: boolean, reason?: string) => void;
}

const OnboardingGateContext = createContext<OnboardingGate | null>(null);

export function useOnboardingGate(blocked: boolean, reason?: string) {
  const ctx = useContext(OnboardingGateContext);
  useEffect(() => {
    ctx?.setBlocked(blocked, reason);
  }, [ctx, blocked, reason]);
  useEffect(() => {
    return () => ctx?.setBlocked(false);
  }, [ctx]);
}

export interface OnboardingFlowProps {
  role: string;
  roleSubtitle?: string;
  accent: string;
  logo?: Logo;
  steps: OnboardingStep[];
  onFinish: () => void;
}

export default function OnboardingFlow({
  role,
  roleSubtitle,
  accent,
  logo,
  steps,
  onFinish,
}: OnboardingFlowProps) {
  const [idx, setIdx] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [blockReason, setBlockReason] = useState<string | undefined>(undefined);
  const total = steps.length;
  const step = steps[idx];
  const isLast = idx === total - 1;
  const progress = Math.round(((idx + 1) / total) * 100);

  // Reset the gate when the step changes — each step re-registers via the hook.
  useEffect(() => {
    setBlocked(false);
    setBlockReason(undefined);
  }, [idx]);

  const gateValue = useMemo<OnboardingGate>(
    () => ({
      setBlocked: (b, reason) => {
        setBlocked(b);
        setBlockReason(b ? reason : undefined);
      },
    }),
    [],
  );

  const goNext = () => {
    if (blocked) return;
    if (isLast) onFinish();
    else setIdx((i) => Math.min(total - 1, i + 1));
  };

  const goBack = () => setIdx((i) => Math.max(0, i - 1));

  return (
    <div className="relative max-w-[1100px] mx-auto">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 inset-x-0 h-56 opacity-60"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${accent}26, transparent 70%)`,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03]"
              style={{ boxShadow: `inset 0 0 0 1px ${accent}22` }}
            >
              {logo ? (
                <BrandLogo logo={logo} height={18} mono={!!logo.needsInvert} />
              ) : (
                <Sparkles className="h-4 w-4" style={{ color: accent }} />
              )}
            </div>
            <div>
              <div
                className="text-[10.5px] uppercase tracking-[0.2em]"
                style={{ color: accent }}
              >
                Setup
              </div>
              <div className="mt-0.5 text-[18px] font-semibold tracking-tight">
                {role}
                {roleSubtitle ? (
                  <span className="text-text-muted"> · {roleSubtitle}</span>
                ) : null}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onFinish}
            className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[11.5px] text-text-muted hover:text-text-primary hover:border-white/25 hover:bg-white/[0.04] transition-colors"
          >
            Skip for now
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="text-[11px] font-medium tabular-nums text-text-muted">
            Step <span className="text-text-primary">{idx + 1}</span>
            <span className="mx-1 text-text-faint">/</span>
            {total}
          </div>
          <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${accent}, ${accent}99)` }}
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div
            className="rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium tabular-nums"
            style={{
              borderColor: `${accent}44`,
              background: `${accent}14`,
              color: accent,
            }}
          >
            {progress}% done
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-4">
            <div className="px-2 pb-2 text-[10.5px] uppercase tracking-[0.18em] text-text-muted">
              Steps
            </div>
            <ol className="flex flex-col gap-1">
              {steps.map((s, i) => {
                const state: "done" | "active" | "todo" =
                  i < idx ? "done" : i === idx ? "active" : "todo";
                return (
                  <li key={s.key}>
                    <button
                      type="button"
                      onClick={() => i < idx && setIdx(i)}
                      disabled={i > idx}
                      className={`w-full flex items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors ${
                        state === "active"
                          ? "bg-white/[0.06]"
                          : state === "done"
                            ? "hover:bg-white/[0.04] cursor-pointer"
                            : "cursor-default"
                      }`}
                    >
                      <span
                        className="relative grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-mono"
                        style={
                          state === "done"
                            ? {
                                background: accent,
                                color: "#0B0817",
                              }
                            : state === "active"
                              ? {
                                  border: `1px solid ${accent}`,
                                  color: accent,
                                  background: `${accent}14`,
                                }
                              : {
                                  border: "1px solid rgba(255,255,255,0.12)",
                                  color: "rgba(168,161,199,0.7)",
                                  background: "rgba(255,255,255,0.02)",
                                }
                        }
                      >
                        {state === "done" ? (
                          <Check className="h-3 w-3" strokeWidth={3} />
                        ) : (
                          i + 1
                        )}
                        {state === "active" && (
                          <motion.span
                            className="absolute inset-0 rounded-full"
                            style={{ border: `1px solid ${accent}` }}
                            animate={{
                              scale: [1, 1.35],
                              opacity: [0.6, 0],
                            }}
                            transition={{
                              duration: 1.8,
                              repeat: Infinity,
                              ease: "easeOut",
                            }}
                          />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`text-[12.5px] truncate ${
                            state === "todo"
                              ? "text-text-muted"
                              : "text-text-primary"
                          }`}
                        >
                          {s.label}
                        </div>
                        {s.description && (
                          <div className="mt-0.5 text-[10.5px] text-text-muted line-clamp-2">
                            {s.description}
                          </div>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="relative rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-6 md:p-8 overflow-hidden min-h-[420px]">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full opacity-25 blur-3xl"
              style={{ background: accent }}
            />
            <div className="relative flex flex-col h-full">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <div
                    className="text-[11px] uppercase tracking-[0.18em]"
                    style={{ color: accent }}
                  >
                    Step {idx + 1} of {total}
                  </div>
                  <div className="mt-1 text-[22px] font-semibold tracking-tight">
                    {step.label}
                  </div>
                  {step.description && (
                    <div className="mt-1 text-[13px] text-text-secondary max-w-[620px]">
                      {step.description}
                    </div>
                  )}
                </div>
              </div>

              <div className="relative flex-1 mt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step.key}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <OnboardingGateContext.Provider value={gateValue}>
                      {step.content}
                    </OnboardingGateContext.Provider>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/5 pt-5">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={idx === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[12px] text-text-secondary hover:text-text-primary hover:border-white/25 hover:bg-white/[0.04] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="h-3 w-3" />
                  Back
                </button>

                <div className="flex items-center gap-3">
                  {blocked && blockReason && (
                    <span className="text-[11px] text-text-muted">{blockReason}</span>
                  )}
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={blocked}
                    aria-disabled={blocked}
                    title={blocked ? blockReason : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-medium transition-all ${
                      blocked
                        ? "bg-white/[0.06] text-text-muted cursor-not-allowed border border-white/10"
                        : "bg-gradient-brand text-white shadow-glow-sm hover:shadow-glow"
                    }`}
                  >
                    {isLast ? "Open dashboard" : "Continue"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
