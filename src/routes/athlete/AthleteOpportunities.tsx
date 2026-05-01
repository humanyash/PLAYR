import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, Inbox, ShieldCheck, Target } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";

const OPPS = [
  { id: "o1", b: LOGOS.nike, t: "First pair story", p: "$1.2k–$2.4k", m: 94, d: "5 days", tag: "Video", why: "You score high on storytelling + you're CU Football WR. Nike's targeting this exact cohort." },
  { id: "o2", b: LOGOS.adidas, t: "Locker room reveal", p: "$800–$1.4k", m: 81, d: "7 days", tag: "Photo + video", why: "adidas is boosting budget on CU athletes under 25. You're a high-engagement fit." },
  { id: "o3", b: LOGOS.puma, t: "Game day fit check", p: "$600–$900", m: 76, d: "3 days", tag: "Video", why: "Puma wants fast turnaround and vertical content — you've delivered both before." },
];

export default function AthleteOpportunities() {
  const { id } = useParams();
  const { demo } = useDemo();

  if (id) return <OpportunityDetail id={id} />;

  const rows = demo ? OPPS : [];

  return (
    <div className="max-w-[1000px] mx-auto">
      <PageHeader
        eyebrow={<>Opportunities</>}
        title={
          <>
            Brands want to work with <span className="font-serif italic gradient-text">you</span>
          </>
        }
        description="Every offer is vetted by Colorado and ranked by how well it matches your profile."
      />

      {rows.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/5 bg-ink-800/40 p-8">
          <EmptyState
            icon={<Inbox className="h-5 w-5" />}
            title="Nothing yet"
            description="Complete your voice onboarding to start getting matched."
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {rows.map((o) => (
            <Link
              key={o.id}
              to={`/athlete/opportunities/${o.id}`}
              className="group flex items-center gap-3 rounded-2xl border border-white/5 bg-ink-800/40 px-4 py-4 hover:border-white/15 hover:bg-ink-800/60 transition-colors"
            >
              <div className="grid h-14 w-16 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
                <BrandLogo logo={o.b} height={18} mono />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="text-[14px] text-text-primary">{o.t}</div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-1.5 py-0.5 text-[10px] text-text-secondary">
                    {o.tag}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-text-muted">
                  <span>{o.p}</span>
                  <span className="h-1 w-1 rounded-full bg-white/10" />
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {o.d}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/10" />
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-emerald-400" />
                    CU approved
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[22px] font-semibold gradient-text leading-none">{o.m}</div>
                <div className="text-[9.5px] text-text-muted">match</div>
              </div>
              <span className="hidden md:inline text-[11px] text-text-muted group-hover:text-text-primary">
                Details →
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function OpportunityDetail({ id }: { id: string }) {
  const o = OPPS.find((x) => x.id === id) ?? OPPS[0];

  return (
    <div className="max-w-[900px] mx-auto">
      <Link to="/athlete/opportunities" className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary">
        <ArrowLeft className="h-3 w-3" />
        Opportunities
      </Link>

      <PageHeader
        eyebrow={
          <>
            <BrandLogo logo={o.b} height={16} mono />
            <span>×</span>
            <BrandLogo logo={LOGOS.colorado} height={16} mono={false} />
          </>
        }
        title={<>{o.t}</>}
        description={o.why}
        actions={
          <div className="flex items-center gap-2">
            <button className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary">
              Counter
            </button>
            <button className="rounded-full bg-gradient-brand px-4 py-2 text-[12px] font-medium text-white shadow-glow-sm">
              Accept offer
            </button>
          </div>
        }
      />

      <div className="mt-6 grid md:grid-cols-[1fr_280px] gap-4">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">What the brand wants</div>
            <ul className="mt-3 space-y-1.5 text-[12.5px] text-text-secondary leading-relaxed">
              <li>• One 30–60s vertical video</li>
              <li>• Product in frame for at least 3 seconds</li>
              <li>• Subtitles on · #ad auto-baked</li>
              <li>• Swipe-up CTA at the end</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
            <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
              <Target className="h-3 w-3 text-coral-500" />
              Why this fits you
            </div>
            <p className="mt-3 text-[12.5px] text-text-secondary leading-relaxed">{o.why}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Deal terms</div>
            <div className="mt-3 space-y-2 text-[12px]">
              {[
                ["Rate range", o.p],
                ["Your band", "$1,800"],
                ["Deadline", o.d],
                ["Exclusivity", "None"],
                ["Disclosure", "#ad auto-baked"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between">
                  <span className="text-text-muted">{k}</span>
                  <span className="text-text-primary">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] p-4 text-[11.5px]">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="h-3 w-3" /> Approved by Colorado compliance
            </div>
            <div className="mt-1 text-text-secondary">
              You can accept without further review. Contract and disclosure will auto-generate.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
