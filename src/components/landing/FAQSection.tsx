import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, Calendar, Mail, ArrowUpRight } from "lucide-react";
import GradientButton from "../ui/GradientButton";

interface FAQ {
  q: string;
  a: string;
}

const FAQS: FAQ[] = [
  {
    q: "Who is PLAYR built for?",
    a: "Universities that want to run a compliant, high-velocity NIL program; brands that want trustworthy athletes to execute with; and athletes who'd rather focus on creating than chasing invoices. Everyone lives on the same record.",
  },
  {
    q: "Does PLAYR replace our existing NIL software?",
    a: "In most cases, yes — it replaces the scattered mix of spreadsheets, DocuSign, Slack threads, and half-built marketplace tools with one system that stretches from discovery to payout. We'll import your existing roster and open deals during onboarding.",
  },
  {
    q: "How does compliance actually work?",
    a: "Universities configure NIL rules once (policy docs, class-eligibility flags, sport-specific constraints, disclosure language). PLAYR auto-flags issues, blocks only the truly non-compliant, and suggests interventions for the grey-area cases instead of just saying 'no'.",
  },
  {
    q: "How are athletes protected?",
    a: "Every contract is machine-readable and human-explained. Rate ranges are benchmarked against real deal data. Missed-deadline risks are predicted and surfaced early to the university — not left to surprise the athlete on payday. Disclosures are added automatically.",
  },
  {
    q: "What does Player Studio include?",
    a: "A full pro editor wrapped in a guided flow: multi-clip recording, trim / cut / merge, auto-subtitles with baked-in compliance disclosure, brand-tied splash and outro templates, royalty-free music, and one-tap export at the right spec for each platform.",
  },
  {
    q: "How much does PLAYR cost?",
    a: "University seat-based during closed beta, with a capped transaction fee on approved brand deals. Athletes never pay anything. Brands pay only when content ships and the university approves — we share real pricing during the first call.",
  },
  {
    q: "When can we start?",
    a: "Closed beta opens for Fall 2026 cohorts. Universities get white-glove onboarding and go live in about two weeks. Brands are activated in days once their university partners are ready.",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32 border-t border-white/5">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(124,58,237,0.15), transparent 60%), radial-gradient(ellipse 40% 40% at 80% 100%, rgba(244,63,94,0.1), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1080px] px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-text-secondary backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
            Closed beta · Fall 2026
          </div>
          <h2 className="mt-5 text-display-lg font-semibold text-balance">
            <span className="text-text-primary">The questions</span>{" "}
            <span className="font-serif italic gradient-text">everyone asks.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] text-text-secondary">
            If you're about to email us one of these, skim here first. If it's still unanswered,
            book a call with the team.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 md:grid-cols-[1.15fr_1fr]">
          <div className="divide-y divide-white/8 border-y border-white/8">
            {FAQS.map((faq, i) => {
              const isOpen = openIdx === i;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span className="text-[11px] font-mono text-text-faint w-6 shrink-0">
                      0{i + 1}
                    </span>
                    <span
                      className={`flex-1 text-[15.5px] md:text-[16.5px] font-medium tracking-tight transition-colors ${
                        isOpen ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full border shrink-0 transition-all ${
                        isOpen
                          ? "border-coral-500/40 bg-gradient-brand-soft text-text-primary rotate-180"
                          : "border-white/10 bg-white/[0.03] text-text-secondary group-hover:border-white/25"
                      }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-10 pr-10 pb-6 text-[14px] text-text-secondary leading-relaxed max-w-xl">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="md:sticky md:top-28 h-max">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-[24px] p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-white/15 shadow-card"
            >
              <div className="relative rounded-[23px] bg-ink-800/70 backdrop-blur-xl overflow-hidden p-6 md:p-7">
                <div
                  aria-hidden
                  className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-brand-soft blur-3xl opacity-60"
                />

                <div className="relative">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
                    Still have questions
                  </div>
                  <h3 className="mt-3 text-[22px] font-semibold tracking-tight text-text-primary">
                    Talk to the team behind PLAYR.
                  </h3>
                  <p className="mt-3 text-[13.5px] text-text-secondary leading-relaxed">
                    20 minutes with someone who can actually answer. No demo script, no sales
                    deck — just questions about your program.
                  </p>

                  <div className="mt-5 space-y-2.5">
                    <a
                      href="mailto:hello@playr.app"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 hover:border-white/25 hover:bg-white/[0.06] transition-colors group"
                    >
                      <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-brand">
                        <Mail className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-[12.5px] text-text-primary">hello@playr.app</div>
                        <div className="text-[10.5px] text-text-muted">
                          Responses within the same business day
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-text-muted group-hover:text-text-primary group-hover:rotate-[-45deg] transition-all" />
                    </a>

                    <a
                      href="#"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 hover:border-white/25 hover:bg-white/[0.06] transition-colors group"
                    >
                      <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-brand">
                        <Calendar className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-[12.5px] text-text-primary">Book a 20-min intro</div>
                        <div className="text-[10.5px] text-text-muted">
                          Mon–Fri · 30-day closed beta onboarding
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-text-muted group-hover:text-text-primary group-hover:rotate-[-45deg] transition-all" />
                    </a>
                  </div>

                  <div className="mt-6 border-t border-white/8 pt-5">
                    <div className="flex items-center gap-2 text-[11px] text-text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      2 universities onboarded · 3 founding brand partners
                    </div>
                    <GradientButton size="md" className="mt-3 w-full">
                      Request university access
                    </GradientButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
