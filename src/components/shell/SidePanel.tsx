import { useEffect, useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  BookmarkCheck,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Film,
  Flag,
  GitBranch,
  Mic,
  Scale,
  ShieldCheck,
  TrendingUp,
  Video,
  X,
} from "lucide-react";
import { useDemo } from "./DemoContext";
import { useShortlist } from "./ShortlistContext";
import BrandLogo from "@/components/ui/BrandLogo";
import { ATHLETES_BY_ID, photoFor } from "@/lib/athletes";
import { APPROVALS, CAMPAIGNS, DEALS, type Deal, type DealStage } from "@/lib/mockData";
import { FLAGS } from "@/routes/university/UniversityFlagged";

type Role = "sponsor" | "university" | "athlete";

interface SidePanelProps {
  role: Role;
  accent: string;
}

type TabDef = { id: string; icon: React.ElementType; label: string };

const TABS_BY_ROLE: Record<Role, TabDef[]> = {
  sponsor: [
    { id: "shortlist", icon: BookmarkCheck, label: "Shortlist" },
    { id: "pipeline", icon: GitBranch, label: "Pipeline" },
    { id: "activity", icon: Activity, label: "Activity" },
  ],
  university: [
    { id: "flags", icon: Flag, label: "Flags" },
    { id: "approvals", icon: ShieldCheck, label: "Approvals" },
    { id: "activity", icon: Activity, label: "Activity" },
  ],
  athlete: [
    { id: "deadlines", icon: CalendarClock, label: "Deadlines" },
    { id: "earnings", icon: DollarSign, label: "Earnings" },
    { id: "studio", icon: Film, label: "Studio" },
  ],
};

function storageKey(role: Role) {
  return `playr:sidepanel:${role}`;
}

interface PanelState {
  open: boolean;
  tab: string;
}

function readInitial(role: Role): PanelState {
  const tabs = TABS_BY_ROLE[role];
  const fallback = { open: true, tab: tabs[0].id };
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(storageKey(role));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PanelState>;
    const tab = tabs.find((t) => t.id === parsed.tab)?.id ?? fallback.tab;
    return { open: parsed.open ?? true, tab };
  } catch {
    return fallback;
  }
}

export default function SidePanel({ role, accent }: SidePanelProps) {
  const [state, setState] = useState<PanelState>(() => readInitial(role));

  useEffect(() => {
    setState(readInitial(role));
  }, [role]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(storageKey(role), JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [role, state]);

  const { open, tab } = state;
  const tabs = TABS_BY_ROLE[role];

  return (
    <aside
      className={`relative hidden lg:flex shrink-0 flex-col border-l border-white/5 bg-ink-950/60 h-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? "w-[320px]" : "w-12"
      }`}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-1 px-2 py-2 border-b border-white/5">
          <button
            type="button"
            onClick={() => setState((s) => ({ ...s, open: !s.open }))}
            aria-label={open ? "Collapse side panel" : "Expand side panel"}
            className="grid h-8 w-8 place-items-center rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
          >
            {open ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>

          {open && (
            <div className="ml-1 flex items-center gap-1">
              {tabs.map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={t.label}
                    title={t.label}
                    onClick={() => setState((s) => ({ ...s, tab: t.id }))}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[11.5px] font-medium transition-colors ${
                      active
                        ? "bg-white/[0.10] text-white"
                        : "text-text-secondary hover:text-text-primary hover:bg-white/[0.05]"
                    }`}
                    style={active ? { boxShadow: `inset 0 -2px 0 ${accent}` } : undefined}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden xl:inline">{t.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {!open && (
          <div className="flex flex-col items-center gap-1 py-3">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setState((s) => ({ ...s, open: true, tab: t.id }))}
                  aria-label={`Open ${t.label}`}
                  title={t.label}
                  className={`grid h-8 w-8 place-items-center rounded-lg transition-colors ${
                    active
                      ? "bg-white/[0.08] text-text-primary"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </button>
              );
            })}
          </div>
        )}

        {open && (
          <div className="flex-1 min-h-0 overflow-y-auto custom-scroll p-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${role}:${tab}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {tab === "activity" && <ActivityFeed role={role} />}
                {role === "sponsor" && tab === "shortlist" && (
                  <ShortlistTray accent={accent} />
                )}
                {role === "sponsor" && tab === "pipeline" && (
                  <SponsorPipeline accent={accent} />
                )}
                {role === "university" && tab === "flags" && <UniversityFlagsPane />}
                {role === "university" && tab === "approvals" && (
                  <UniversityApprovalsPane />
                )}
                {role === "athlete" && tab === "deadlines" && <AthleteDeadlinesPane />}
                {role === "athlete" && tab === "earnings" && <AthleteEarningsPane />}
                {role === "athlete" && tab === "studio" && <AthleteStudioPane />}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </aside>
  );
}

// --- shared bits ---

function PaneTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-1 pb-2">
      <div className="text-[10px] uppercase tracking-[0.18em] text-text-muted">{children}</div>
      {right}
    </div>
  );
}

// --- Activity ---

function ActivityFeed({ role }: { role: Role }) {
  const { demo } = useDemo();
  if (!demo) {
    return (
      <div>
        <PaneTitle>Activity</PaneTitle>
        <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.015] p-4 text-[12px] text-text-muted">
          Nothing has happened yet. Turn on demo data to see a live feed.
        </div>
      </div>
    );
  }

  const baseItems = [
    {
      icon: CheckCircle2,
      tone: "text-emerald-400",
      title: "Marcus Jenkins submitted",
      body: "First pair story · hero spot",
      when: "20m ago",
    },
    {
      icon: Flag,
      tone: "text-amber-400",
      title: "Kai Williams revision",
      body: "Locker room reveal · supporting",
      when: "2h ago",
    },
    {
      icon: ShieldCheck,
      tone: "text-violet-400",
      title: "Compliance cleared",
      body: "Priya Shah × Puma",
      when: "4h ago",
    },
    {
      icon: TrendingUp,
      tone: "text-coral-400",
      title: role === "athlete" ? "Your reach +34%" : "Jordan Lee reach +34%",
      body: "MoM for First pair story",
      when: "7h ago",
    },
  ];

  return (
    <div>
      <PaneTitle>Activity</PaneTitle>
      <ul className="space-y-2">
        {baseItems.map((i, idx) => {
          const Icon = i.icon;
          return (
            <li
              key={idx}
              className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
            >
              <div className="flex items-start gap-2.5">
                <Icon className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${i.tone}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] text-text-primary truncate">{i.title}</div>
                  <div className="text-[10.5px] text-text-muted truncate">{i.body}</div>
                </div>
                <div className="text-[10px] text-text-muted font-mono">{i.when}</div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// --- Sponsor: Shortlist ---

function ShortlistTray({ accent }: { accent: string }) {
  const { ids, remove, clear } = useShortlist();
  return (
    <div>
      <PaneTitle
        right={
          ids.length > 0 ? (
            <button
              type="button"
              onClick={clear}
              className="text-[10.5px] text-text-muted hover:text-text-primary transition-colors"
            >
              Clear
            </button>
          ) : undefined
        }
      >
        Shortlist ({ids.length})
      </PaneTitle>

      {ids.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.015] p-4 text-[12px] text-text-muted">
          Pick athletes from Discover or Roster. They'll stack here for quick compare + export.
        </div>
      ) : (
        <>
          <ul className="space-y-1.5">
            {ids.map((id) => {
              const a = ATHLETES_BY_ID[id];
              const photo = a?.photo ?? photoFor(a?.initials ?? "");
              return (
                <li
                  key={id}
                  className="group flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] px-2.5 py-2"
                >
                  <div className="relative h-8 w-8 shrink-0 rounded-full p-[1.5px] bg-gradient-brand overflow-hidden">
                    <div className="h-full w-full rounded-full overflow-hidden bg-ink-900 grid place-items-center">
                      {photo ? (
                        <img
                          src={photo}
                          alt={a?.name ?? id}
                          className="h-full w-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-[10px] font-semibold text-text-primary">
                          {a?.initials ?? id.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] text-text-primary truncate">
                      {a?.name ?? id}
                    </div>
                    <div className="text-[10.5px] text-text-muted truncate">
                      {a?.positionShort ?? "—"} · {a?.rateLow ?? "—"}–{a?.rateHigh ?? "—"}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(id)}
                    aria-label={`Remove ${a?.name ?? id} from shortlist`}
                    className="grid h-6 w-6 place-items-center rounded-md text-text-muted hover:text-text-primary hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </li>
              );
            })}
          </ul>

          <Link
            to={`/sponsor/compare?ids=${ids.join(",")}`}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-brand px-3 py-2 text-[12px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
            style={{ boxShadow: `0 0 0 1px ${accent}33` }}
          >
            <Scale className="h-3.5 w-3.5" />
            Compare {ids.length > 1 ? `${Math.min(ids.length, 3)} athletes` : "athlete"}
          </Link>
        </>
      )}
    </div>
  );
}

// --- Sponsor: Pipeline ---

const STAGE_ORDER: DealStage[] = [
  "Matching",
  "Contracted",
  "Recording",
  "Review",
  "Revision",
  "Live",
  "Paid",
];
const STAGE_TONE: Record<DealStage, string> = {
  Matching: "bg-violet-500/60",
  Contracted: "bg-sky-500/60",
  Recording: "bg-amber-500/60",
  Review: "bg-amber-500/80",
  Revision: "bg-coral-500/80",
  Live: "bg-emerald-500/70",
  Paid: "bg-emerald-500",
};

function PaneZeroState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  action?: { to: string; label: string };
}) {
  return (
    <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-4 text-center">
      <div className="mx-auto grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-text-muted">
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="mt-2 text-[12px] text-text-primary">{title}</div>
      <div className="mt-1 text-[11px] text-text-muted leading-snug">{description}</div>
      {action && (
        <Link
          to={action.to}
          className="mt-3 inline-flex items-center justify-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-text-primary hover:bg-white/[0.08]"
        >
          {action.label}
          <ChevronRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}

function SponsorPipeline({ accent }: { accent: string }) {
  const { demo } = useDemo();
  const counts = useMemo(() => {
    const c: Record<DealStage, number> = {
      Matching: 0,
      Contracted: 0,
      Recording: 0,
      Review: 0,
      Revision: 0,
      Live: 0,
      Paid: 0,
    };
    DEALS.forEach((d) => {
      c[d.stage] = (c[d.stage] ?? 0) + 1;
    });
    return c;
  }, []);
  const total = DEALS.length || 1;
  const drafts = CAMPAIGNS.filter((c) => c.status === "Draft");

  if (!demo) {
    return (
      <div>
        <PaneTitle>Pipeline</PaneTitle>
        <PaneZeroState
          icon={GitBranch}
          title="No deals in the pipeline yet"
          description="Turn on demo data to see stage counts and drafts ready to launch."
        />
      </div>
    );
  }

  return (
    <div>
      <PaneTitle
        right={
          <Link
            to="/sponsor/campaigns"
            className="text-[10.5px] text-text-muted hover:text-text-primary transition-colors"
          >
            View deals
          </Link>
        }
      >
        Pipeline
      </PaneTitle>

      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[11px] text-text-secondary leading-snug">
            <span className="font-semibold text-text-primary tabular-nums">{total}</span> active
            placements across stages
          </p>
        </div>
        <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-white/5 ring-1 ring-white/5">
          {STAGE_ORDER.map((stage) => {
            const pct = (counts[stage] / total) * 100;
            if (pct === 0) return null;
            return (
              <Link
                key={stage}
                to={`/sponsor/campaigns`}
                title={`${stage}: ${counts[stage]} — open campaigns`}
                className={`${STAGE_TONE[stage]} min-w-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 transition-[filter] hover:brightness-110`}
                style={{ width: `${pct}%` }}
              />
            );
          })}
        </div>
        <ul className="mt-3 space-y-0.5">
          {STAGE_ORDER.map((stage) => {
            const count = counts[stage];
            return (
              <li key={stage}>
                <Link
                  to="/sponsor/campaigns"
                  className="flex items-center justify-between rounded-lg px-1.5 py-1 text-[11.5px] text-text-secondary hover:bg-white/[0.04] hover:text-text-primary transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${STAGE_TONE[stage]}`}
                    />
                    <span className="truncate">{stage}</span>
                  </span>
                  <span
                    className={`font-mono tabular-nums shrink-0 ${count === 0 ? "text-text-faint" : "text-text-muted"}`}
                  >
                    {count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-3">
        <PaneTitle>Drafts ready to launch</PaneTitle>
        {drafts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.015] p-3 text-[11.5px] text-text-muted">
            No drafts pending.
          </div>
        ) : (
          <ul className="space-y-1.5">
            {drafts.map((d) => (
              <li
                key={d.id}
                className="rounded-xl border border-white/5 bg-white/[0.02] px-2.5 py-2"
              >
                <div className="flex items-center gap-2">
                  <BrandLogo logo={d.sponsor} height={12} mono={!!d.sponsor.needsInvert} />
                  <span className="flex-1 text-[11.5px] text-text-primary truncate">
                    {d.title}
                  </span>
                  <Link
                    to={`/sponsor/campaigns/${d.id}`}
                    className="text-[10.5px] hover:underline"
                    style={{ color: accent }}
                  >
                    Open
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
        <Link
          to="/sponsor/campaigns"
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-primary hover:bg-white/[0.06] transition-colors"
        >
          Go to Campaigns
          <ChevronRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

// --- University: Flags ---

function UniversityFlagsPane() {
  const { demo } = useDemo();
  const items = demo ? FLAGS.slice(0, 3) : [];
  if (!demo) {
    return (
      <div>
        <PaneTitle>Top flags</PaneTitle>
        <PaneZeroState
          icon={ShieldCheck}
          title="Nothing flagged"
          description="Compliance issues, missed deadlines, and policy drift will land here."
        />
      </div>
    );
  }
  return (
    <div>
      <PaneTitle
        right={
          <Link
            to="/university/flagged"
            className="text-[10.5px] text-text-muted hover:text-text-primary transition-colors"
          >
            All
          </Link>
        }
      >
        Top flags
      </PaneTitle>
      <ul className="space-y-2">
        {items.map((f) => (
          <li key={f.id}>
            <Link
              to={`/university/flagged/${f.id}`}
              className={`group block rounded-xl border px-3 py-2.5 transition-colors ${
                f.tone === "amber"
                  ? "border-amber-500/25 bg-amber-500/[0.04] hover:border-amber-500/45"
                  : "border-coral-500/25 bg-coral-500/[0.04] hover:border-coral-500/45"
              }`}
            >
              <div className="flex items-start gap-2">
                <AlertTriangle
                  className={`h-3.5 w-3.5 mt-0.5 ${
                    f.tone === "amber" ? "text-amber-400" : "text-coral-400"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[12px] text-text-primary">
                    <span className="truncate">{f.ath}</span>
                    <span className="text-text-muted">×</span>
                    <BrandLogo logo={f.brand} height={10} mono={!!f.brand.needsInvert} />
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-text-muted truncate">
                    {f.reason}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9.5px] uppercase tracking-wide ${
                    f.tone === "amber"
                      ? "bg-amber-500/15 text-amber-300"
                      : "bg-coral-500/15 text-coral-300"
                  }`}
                >
                  {f.severity}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- University: Approvals ---

function UniversityApprovalsPane() {
  const { demo } = useDemo();
  if (!demo) {
    return (
      <div>
        <PaneTitle>Awaiting review</PaneTitle>
        <PaneZeroState
          icon={CheckCircle2}
          title="Approvals queue is empty"
          description="New submissions from athletes show up here with a one-tap decision row."
        />
      </div>
    );
  }
  const items = APPROVALS.slice(0, 3);
  return (
    <div>
      <PaneTitle
        right={
          <Link
            to="/university/approvals"
            className="text-[10.5px] text-text-muted hover:text-text-primary transition-colors"
          >
            Queue
          </Link>
        }
      >
        Awaiting review
      </PaneTitle>
      <ul className="space-y-2">
        {items.map((a) => (
          <li
            key={a.id}
            className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
          >
            <div className="flex items-center gap-2">
              <BrandLogo logo={a.brand} height={12} mono={!!a.brand.needsInvert} />
              <span className="text-text-muted">×</span>
              <BrandLogo logo={a.university} height={12} mono={!!a.university.needsInvert} />
              <span className="ml-auto text-[10px] font-mono text-text-muted">
                {a.submittedAgo}
              </span>
            </div>
            <div className="mt-1 text-[12px] text-text-primary truncate">{a.title}</div>
            <div className="mt-0.5 text-[10.5px] text-text-muted truncate">
              {a.athleteName}
            </div>
            <Link
              to={`/university/approvals`}
              className="mt-2 inline-flex items-center gap-1 text-[10.5px] text-coral-300 hover:text-coral-200"
            >
              Review
              <ChevronRight className="h-3 w-3" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- Athlete: Deadlines ---

function AthleteDeadlinesPane() {
  const { demo } = useDemo();
  const myDeals = useMemo<Deal[]>(() => {
    return DEALS.filter((d) => d.athleteInitials === "MJ").slice(0, 3);
  }, []);
  if (!demo) {
    return (
      <div>
        <PaneTitle>Next deadlines</PaneTitle>
        <PaneZeroState
          icon={CalendarClock}
          title="No deadlines on your plate"
          description="Open Opportunities to see new briefs you can accept."
          action={{ to: "/athlete", label: "See opportunities" }}
        />
      </div>
    );
  }
  return (
    <div>
      <PaneTitle
        right={
          <Link
            to="/athlete/deals"
            className="text-[10.5px] text-text-muted hover:text-text-primary transition-colors"
          >
            All
          </Link>
        }
      >
        Next deadlines
      </PaneTitle>
      <ul className="space-y-2">
        {myDeals.map((d) => (
          <li
            key={d.id}
            className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
          >
            <div className="flex items-center gap-2">
              <BrandLogo logo={d.brand} height={12} mono={!!d.brand.needsInvert} />
              <span className="text-text-muted">×</span>
              <BrandLogo logo={d.university} height={12} mono={!!d.university.needsInvert} />
              <span className="ml-auto text-[10px] font-mono text-text-muted">
                {d.dueShort}
              </span>
            </div>
            <div className="mt-1 text-[12px] text-text-primary truncate">{d.title}</div>
            <div className="mt-1.5 h-1 w-full rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full bg-gradient-brand"
                style={{ width: `${d.progress}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <Link
        to="/athlete/studio"
        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-primary hover:bg-white/[0.06] transition-colors"
      >
        <Video className="h-3 w-3" />
        Open Player Studio
      </Link>
    </div>
  );
}

// --- Athlete: Earnings ---

function AthleteEarningsPane() {
  const { demo } = useDemo();
  const chartId = useId().replace(/:/g, "");
  // Mirrors AthleteEarnings.tsx summary tiles so the pane and the full page
  // always agree on the numbers.
  const tiles = demo
    ? [
        { label: "YTD", value: "$4,450", hint: "+18% vs last year" },
        { label: "This month", value: "$1,200", hint: "3 payouts scheduled" },
        { label: "Pending", value: "$1,800", hint: "2 deals in review" },
        { label: "Avg deal", value: "$1,113", hint: "across 4 payouts" },
      ]
    : [
        { label: "YTD", value: "—", hint: "Demo data off" },
        { label: "This month", value: "—", hint: "Demo data off" },
        { label: "Pending", value: "—", hint: "Demo data off" },
        { label: "Avg deal", value: "—", hint: "Demo data off" },
      ];
  return (
    <div>
      <PaneTitle>Earnings</PaneTitle>
      <ul className="space-y-1.5">
        {tiles.map((t) => (
          <li
            key={t.label}
            className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-text-muted">
              {t.label}
            </div>
            <div className="mt-0.5 text-[15px] font-semibold text-text-primary">
              {t.value}
            </div>
            <div className="text-[10.5px] text-text-muted">{t.hint}</div>
          </li>
        ))}
      </ul>

      {!demo && (
        <div className="mt-3 rounded-xl border border-dashed border-white/10 bg-white/[0.015] px-3 py-2.5 text-[11px] text-text-muted">
          Turn on demo data to populate earnings.
        </div>
      )}

      {demo && (
      <div className="mt-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 min-w-0 w-full overflow-hidden">
        <div className="text-[10px] uppercase tracking-[0.18em] text-text-muted">
          Last 12 weeks
        </div>
        <svg
          viewBox="0 0 120 36"
          preserveAspectRatio="none"
          className="mt-2 block w-full h-16"
          aria-hidden
        >
          <defs>
            <linearGradient id={`earn-spark-${chartId}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--chart-primary, #dc2626)" stopOpacity="0.5" />
              <stop offset="1" stopColor="var(--chart-primary, #dc2626)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon
            fill={`url(#earn-spark-${chartId})`}
            points="0,28 10,24 20,26 30,22 40,20 50,22 60,17 70,19 80,14 90,12 100,15 110,9 120,6 120,36 0,36"
          />
          <polyline
            fill="none"
            stroke="var(--chart-primary, #dc2626)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            points="0,28 10,24 20,26 30,22 40,20 50,22 60,17 70,19 80,14 90,12 100,15 110,9 120,6"
          />
        </svg>
      </div>
      )}

      <Link
        to="/athlete/earnings"
        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-primary hover:bg-white/[0.06] transition-colors"
      >
        Open Earnings
        <ChevronRight className="h-3 w-3" />
      </Link>
    </div>
  );
}

// --- Athlete: Studio ---

function AthleteStudioPane() {
  const shortcuts = [
    { label: "New recording", icon: Video },
    { label: "Open latest draft", icon: Film },
    { label: "Record voice intro", icon: Mic },
  ];
  return (
    <div>
      <PaneTitle>Player Studio</PaneTitle>
      <div className="grid grid-cols-1 gap-1.5">
        {shortcuts.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              to="/athlete/studio"
              className="group flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/[0.02] px-2.5 py-2 hover:bg-white/[0.06] hover:border-white/15 transition-colors"
            >
              <span className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-white/[0.02] text-coral-300 shrink-0">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="flex-1 text-[12.5px] text-text-primary">{s.label}</span>
              <ChevronRight className="h-3 w-3 text-text-muted" />
            </Link>
          );
        })}
      </div>
      <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.01] p-3">
        <div className="text-[10px] uppercase tracking-[0.18em] text-text-muted">
          Today's tip
        </div>
        <div className="mt-1.5 text-[11.5px] text-text-secondary leading-snug">
          Record at 9:16 in Studio — the auto-disclosure chip bakes in before export, so it's
          ready for every feed.
        </div>
      </div>
    </div>
  );
}
