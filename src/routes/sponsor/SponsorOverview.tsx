import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Megaphone,
  Plus,
  Users,
} from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { ATHLETES_BY_INITIALS } from "@/lib/athletes";
import { ZeroStateCard } from "@/components/shell/ShellLayout";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import AthleteCard3D from "@/components/landing/AthleteCard3D";
import AthleteClip from "@/components/ui/AthleteClip";
import { clipsFor, firstClip } from "@/lib/clips";
import { useDemo } from "@/components/shell/DemoContext";

export default function SponsorOverview() {
  const { demo } = useDemo();

  return (
    <div className="max-w-[1100px] mx-auto">
      <PageHeader
        eyebrow={
          <>
            <BrandLogo logo={LOGOS.nike} height={14} mono />
            Nike NIL · Sponsor workspace
          </>
        }
        title={
          <>
            Good afternoon, <span className="font-serif italic gradient-text">Alex</span>.
          </>
        }
        description={
          demo
            ? "3 active campaigns · 2 submissions waiting for your review."
            : "No campaigns yet — create your first one to start matching with athletes."
        }
        actions={
          <Link
            to="/sponsor/campaigns/new"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-[13px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
          >
            <Plus className="h-4 w-4" />
            New campaign
          </Link>
        }
      />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { label: "Active campaigns", val: demo ? "3" : "0", trend: demo ? "+1 this week" : "", to: "/sponsor/campaigns" },
          { label: "Pending approvals", val: demo ? "2" : "0", trend: demo ? "1 due today" : "", to: "/sponsor/approvals" },
          { label: "Spend this month", val: demo ? "$8,420" : "$0", trend: demo ? "of $15k budget" : "", to: "/sponsor/payments" },
        ].map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="group rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5 hover:border-white/15 hover:bg-ink-800/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
          >
            <div className="flex items-center justify-between">
              <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">{s.label}</div>
              <ArrowUpRight className="h-3.5 w-3.5 text-text-muted group-hover:text-text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
            </div>
            <div className="mt-2 text-[28px] font-semibold tracking-tight text-text-primary">{s.val}</div>
            <div className="text-[11px] text-text-muted mt-1">{s.trend || "—"}</div>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <ZeroStateCard
          title="Active campaigns"
          description={demo ? "Your most recent campaigns." : "Campaigns you launch will show here."}
          demo={demo}
        >
          {demo ? (
            <div className="space-y-2">
              {[
                { id: "c-1", title: "First pair story", sponsor: LOGOS.nike, uni: LOGOS.colorado, n: 3, s: "2 submissions in" },
                { id: "c-2", title: "Game day fit check", sponsor: LOGOS.adidas, uni: LOGOS.asu, n: 2, s: "1 submission in" },
                { id: "c-5", title: "Heritage hours", sponsor: LOGOS.fila, uni: LOGOS.harvard, n: 2, s: "Matching now" },
              ].map((c) => (
                <Link
                  key={c.id}
                  to={`/sponsor/campaigns/${c.id}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 hover:border-white/15 hover:bg-white/[0.05] transition-colors"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-brand shrink-0">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] text-text-primary truncate">{c.title}</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-text-muted">
                      <BrandLogo logo={c.sponsor} height={12} mono={!!c.sponsor.needsInvert} />
                      <span>×</span>
                      <BrandLogo logo={c.uni} height={12} mono={!!c.uni.needsInvert} />
                      <span>· {c.n} athletes · {c.s}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-text-muted group-hover:text-text-primary" />
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Megaphone className="h-5 w-5" />}
              title="No campaigns yet"
              description="Create a campaign to match with athletes at Colorado or ASU."
              action={
                <Link
                  to="/sponsor/campaigns/new"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-[11.5px] text-white"
                >
                  <Plus className="h-3 w-3" /> New campaign
                </Link>
              }
            />
          )}
        </ZeroStateCard>

        <ZeroStateCard
          title="Shortlisted athletes"
          description={demo ? "Top matches on your open campaigns." : "Athletes you shortlist will show here."}
          demo={demo}
        >
          {demo ? (
            <div className="-mx-1 flex gap-2 overflow-x-auto pb-2 custom-scroll">
              {(["MJ", "KW", "PS"] as const).map((key) => {
                const a = ATHLETES_BY_INITIALS[key];
                if (!a) return null;
                return (
                  <Link
                    key={a.id}
                    to={`/sponsor/roster/${a.id}`}
                    className="shrink-0 px-1"
                  >
                    <AthleteCard3D
                      university={a.university}
                      athlete={a}
                      scale={0.62}
                      hideToggle
                    />
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState icon={<Users className="h-5 w-5" />} title="No shortlists yet" />
          )}
        </ZeroStateCard>
      </div>

      <ZeroStateCard
        title="Content awaiting your review"
        description={demo ? "2 submissions from Colorado athletes." : "Submissions from athletes will show here."}
        demo={demo}
        className="mt-6"
      >
        {demo ? (
          <div className="space-y-2">
            {[
              { id: "s1", a: "Marcus J.", initials: "MJ", t: 'First pair story — "My Colorado fit"', len: "1:04", when: "2h ago" },
              { id: "s2", a: "Kai W.", initials: "KW", t: "Locker room reveal", len: "0:48", when: "5h ago" },
            ].map((s) => (
              <Link
                key={s.id}
                to={`/sponsor/approvals/${s.id}`}
                className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-3 hover:border-white/15 hover:bg-white/[0.05] transition-colors"
              >
                <div className="h-14 w-20">
                  <AthleteClip
                    clip={{ ...(clipsFor(s.initials, 1)[0] ?? firstClip()), duration: s.len }}
                    variant="approval"
                    className="!aspect-auto h-full w-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] text-text-primary truncate">{s.t}</div>
                  <div className="text-[11px] text-text-muted">{s.a} · submitted {s.when}</div>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => e.preventDefault()}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-text-secondary hover:text-text-primary"
                  >
                    Revise
                  </button>
                  <button
                    type="button"
                    onClick={(e) => e.preventDefault()}
                    className="rounded-full bg-gradient-brand px-3 py-1.5 text-[11px] text-white"
                  >
                    Approve
                  </button>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState icon={<CheckCircle2 className="h-5 w-5" />} title="Nothing to review yet" />
        )}
      </ZeroStateCard>
    </div>
  );
}
