import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Shield, Clock } from "lucide-react";
import PlayrLogo from "@/components/ui/Logo";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";

/**
 * Invite landing page — entry point for athletes who received a link from their university.
 * Captures the token (a real implementation would decode school + coach context from it) and
 * launches the athlete onboarding flow with that context.
 */
export default function InviteLanding() {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();

  const accept = () => {
    navigate(`/onboard/athlete?invite=${encodeURIComponent(token ?? "")}`);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-950">
      {/* Hero glow */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(220,38,38,0.22),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,_rgba(251,191,36,0.18),transparent_70%)]" />
      </div>

      {/* Top nav */}
      <header className="relative z-10 mx-auto flex max-w-[1200px] items-center justify-between px-5 md:px-8 py-6">
        <Link to="/" className="shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50">
          <PlayrLogo height={22} />
        </Link>
        <Link
          to="/signin"
          className="text-[13px] text-text-secondary hover:text-text-primary transition-colors"
        >
          Already on PLAYR? Sign in
        </Link>
      </header>

      {/* Main card */}
      <main className="relative z-10 mx-auto max-w-[620px] px-5 md:px-8 pt-6 md:pt-12 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/10 bg-ink-900/80 backdrop-blur-xl p-7 md:p-10 shadow-card"
        >
          <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-text-muted">
            <Sparkles className="h-3 w-3 text-brand-400" />
            You've been invited
          </div>

          <div className="mt-5 flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/[0.05]">
              <BrandLogo logo={LOGOS.colorado} height={40} mono={false} />
            </div>
            <div className="text-[11px] text-text-muted">Invite from</div>
            <div className="flex-1 min-w-0" />
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-brand shadow-glow-sm">
              <div className="absolute inset-[2px] rounded-[calc(1rem-2px)] bg-ink-950/80" style={{ position: "relative" }} />
              <PlayrLogo height={18} className="relative z-10 invert" />
            </div>
          </div>

          <h1 className="mt-6 text-[28px] md:text-[34px] font-semibold tracking-tight leading-[1.1] text-text-primary text-balance">
            <span className="font-serif italic gradient-text">University of Colorado</span>{" "}
            wants you on PLAYR.
          </h1>
          <p className="mt-3 text-[14px] md:text-[15px] text-text-secondary leading-relaxed text-balance">
            Your NIL office has already pre-approved you. Claim your invite to start earning —
            safely, compliantly, and with your school guiding every deal.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <Feature icon={Shield} label="University-approved" />
            <Feature icon={Clock} label="Set up in 4 minutes" />
            <Feature icon={Sparkles} label="AI fills the rest" />
          </div>

          <button
            type="button"
            onClick={accept}
            className="group mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3.5 text-[14.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow relative overflow-hidden"
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out" />
            <span className="relative z-10">Claim your invite</span>
            <ArrowRight className="relative z-10 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <div className="mt-5 text-[11.5px] text-text-muted text-center">
            Invite code <span className="font-mono text-text-secondary">{token?.slice(0, 8)?.toUpperCase() ?? "—"}</span> · expires in 7 days
          </div>
        </motion.div>

        <div className="mt-6 text-center text-[11.5px] text-text-muted">
          Not {"Colorado"}? Paste a different invite link, or{" "}
          <a href="mailto:support@playr.com" className="underline decoration-dotted underline-offset-[3px] text-text-secondary hover:text-text-primary">
            contact support
          </a>
          .
        </div>
      </main>
    </div>
  );
}

function Feature({ icon: Icon, label }: { icon: typeof Shield; label: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-3 text-center">
      <Icon className="mx-auto h-4 w-4 text-brand-400" />
      <div className="mt-1.5 text-[11.5px] text-text-secondary leading-snug">{label}</div>
    </div>
  );
}
