import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";
import Nav from "../Nav";
import Footer from "../Footer";

export interface ContentSection {
  title: string;
  body: ReactNode;
}

interface ContentPageProps {
  eyebrow: string;
  title: string;
  lede: string;
  sections?: ContentSection[];
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  /** Role-aware demo dashboard route (e.g. /sponsor, /university, /athlete). */
  demoTo?: string;
  children?: ReactNode;
}

const DEMO_LABEL_FOR: Record<string, string> = {
  "/sponsor": "Open sponsor demo",
  "/university": "Open university demo",
  "/athlete": "Open athlete demo",
};

export default function ContentPage({
  eyebrow,
  title,
  lede,
  sections = [],
  primaryCta = { label: "Get started", to: "/signup" },
  secondaryCta = { label: "Sign in", to: "/signin" },
  demoTo,
  children,
}: ContentPageProps) {
  const demoLabel = demoTo ? DEMO_LABEL_FOR[demoTo] ?? "Try the live demo" : null;
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Nav />
      <main className="pt-32 pb-12">
        <section className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[540px]"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(124,58,237,0.22), transparent 60%), radial-gradient(ellipse 50% 50% at 80% 10%, rgba(244,63,94,0.18), transparent 60%)",
            }}
          />
          <div className="mx-auto max-w-[920px] px-5 md:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-secondary transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to PLAYR
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[11px] uppercase tracking-[0.2em] text-text-muted"
            >
              {eyebrow}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-display-lg font-semibold text-balance leading-[1.02]"
            >
              <span className="text-text-primary">{title} </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-[640px] text-[15.5px] leading-relaxed text-text-secondary"
            >
              {lede}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                to={primaryCta.to}
                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-[13.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-all overflow-hidden"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out"
                />
                <span className="relative">{primaryCta.label}</span>
                <ArrowRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              {demoTo && demoLabel && (
                <Link
                  to={demoTo}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-[13.5px] text-text-primary hover:bg-white/10 hover:border-white/25 transition-colors"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  {demoLabel}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  to={secondaryCta.to}
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-[13.5px] text-text-primary hover:bg-white/10 transition-colors"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </motion.div>
          </div>
        </section>

        {sections.length > 0 && (
          <section className="mt-16 md:mt-24">
            <div className="mx-auto max-w-[920px] px-5 md:px-8">
              <div className="grid gap-6 md:grid-cols-2">
                {sections.map((s, idx) => (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 hover:border-white/10 hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" />
                      <div>
                        <div className="text-[15px] font-medium text-text-primary">
                          {s.title}
                        </div>
                        <div className="mt-2 text-[13.5px] leading-relaxed text-text-secondary">
                          {s.body}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {children}

        <section className="mt-20">
          <div className="mx-auto max-w-[920px] px-5 md:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-ink-800/80 via-ink-900/80 to-ink-950/80 p-8 md:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 50% 60% at 80% 0%, rgba(124,58,237,0.25), transparent 60%), radial-gradient(ellipse 40% 60% at 20% 100%, rgba(244,63,94,0.22), transparent 65%)",
                }}
              />
              <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-md">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-text-muted">
                    Next step
                  </div>
                  <div className="mt-2 text-[22px] font-semibold text-text-primary">
                    Ready to run your NIL program on PLAYR?
                  </div>
                  <div className="mt-2 text-[13.5px] text-text-secondary">
                    Universities, sponsors, and athletes — one dashboard, full visibility, zero chasing.
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={primaryCta.to}
                    className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-gradient-brand px-5 py-2.5 text-[13.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-all"
                  >
                    {primaryCta.label}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  {demoTo && demoLabel && (
                    <Link
                      to={demoTo}
                      className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-[13.5px] text-text-primary hover:bg-white/10 hover:border-white/25 transition-colors"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      {demoLabel}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
