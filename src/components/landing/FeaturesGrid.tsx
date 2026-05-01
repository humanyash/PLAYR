import { motion } from "framer-motion";
import {
  Sparkles,
  MessageSquare,
  ShieldAlert,
  Scale,
  ToggleRight,
  LayoutDashboard,
} from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Intelligent matching",
    desc: "Not just tags. Creator capability, reliability, availability, budget fit, and campaign type — all weighted.",
  },
  {
    icon: MessageSquare,
    title: "Explainability layer",
    desc: "Every match shows why it fits, what will happen, and what to watch out for. No black boxes.",
  },
  {
    icon: ShieldAlert,
    title: "Edge-case handling",
    desc: "Missed deadlines, too many revisions, payment delays — each becomes a flag, a status, a notification.",
  },
  {
    icon: Scale,
    title: "Compliance guardrails",
    desc: "University sets thresholds and restricted categories once. The system enforces them quietly.",
  },
  {
    icon: ToggleRight,
    title: "Demo mode, flipped on",
    desc: "A developer switch to instantly populate demos — zero state to fully active platform in one click.",
  },
  {
    icon: LayoutDashboard,
    title: "Zero-state that teaches",
    desc: "Not greyed-out chaos. Structured empty states that explain the system before the data arrives.",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="text-center">
          <div className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
            What makes it feel real
          </div>
          <h2 className="mt-4 text-display-lg font-semibold text-balance">
            <span className="text-text-primary">Nothing fake. </span>
            <span className="font-serif italic gradient-text">Everything that matters.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] text-text-secondary">
            We removed the analytics noise and the fake features. What's left are the six things NIL teams actually need.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/8 via-white/3 to-white/8 hover:from-coral-500/30 hover:via-white/5 hover:to-orange-500/30 transition-all duration-500"
              >
                <div className="relative rounded-[15px] bg-ink-800/60 backdrop-blur-xl p-6 h-full overflow-hidden">
                  <div
                    aria-hidden
                    className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-brand-soft opacity-0 group-hover:opacity-60 blur-2xl transition-opacity duration-500"
                  />
                  <div className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="relative mt-5 text-[16px] font-semibold tracking-tight text-text-primary">
                    {f.title}
                  </h3>
                  <p className="relative mt-2 text-[13.5px] text-text-secondary leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
