import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  SkipBack,
  SkipForward,
} from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";
import AthleteClip from "@/components/ui/AthleteClip";
import { clipsFor, firstClip } from "@/lib/clips";

const SUBMISSIONS = [
  { id: "s1", athlete: "Marcus Jenkins", initials: "MJ", campaign: "First pair story", uni: LOGOS.colorado, len: "1:04", when: "2h ago", status: "pending" },
  { id: "s2", athlete: "Kai Williams", initials: "KW", campaign: "Locker room reveal", uni: LOGOS.colorado, len: "0:48", when: "5h ago", status: "pending" },
  { id: "s3", athlete: "Priya Shah", initials: "PS", campaign: "Game day fit check", uni: LOGOS.asu, len: "0:58", when: "1d ago", status: "revised" },
];

export default function SponsorApprovals() {
  const { id } = useParams();
  const { demo } = useDemo();

  if (id) return <ApprovalDetail id={id} />;

  return (
    <div className="max-w-[1000px] mx-auto">
      <PageHeader
        eyebrow={<>Approvals</>}
        title={
          <>
            Content <span className="font-serif italic gradient-text">awaiting review</span>
          </>
        }
        description="Every submission arrives with automatic subtitle QA, disclosure check, and brief-match score."
      />

      <div className="mt-8 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl overflow-hidden">
        {!demo ? (
          <EmptyState
            icon={<CheckCircle2 className="h-5 w-5" />}
            title="Nothing to review yet"
            description="Approve-ready submissions from your athletes will appear here."
          />
        ) : (
          SUBMISSIONS.map((s) => (
            <Link
              key={s.id}
              to={`/sponsor/approvals/${s.id}`}
              className="group grid grid-cols-[80px_1fr_auto] items-center gap-4 px-5 py-4 border-b border-white/5 last:border-b-0 hover:bg-white/[0.03] transition-colors"
            >
              <div className="relative h-20 w-14">
                <AthleteClip
                  clip={{ ...(clipsFor(s.initials, 1)[0] ?? firstClip()), duration: s.len }}
                  variant="approval"
                  className="!aspect-auto h-full w-full"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <div className="text-[13px] text-text-primary truncate">{s.campaign}</div>
                  {s.status === "revised" && (
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-400">
                      Revision
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
                  <BrandLogo logo={s.uni} height={10} mono={false} />
                  <span>{s.athlete} · submitted {s.when}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[10.5px] text-text-muted">
                  <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-emerald-400" /> Disclosure ok</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-emerald-400" /> Subtitles</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">Brief match 92</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-text-muted hidden md:inline">Open review →</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

function ApprovalDetail({ id }: { id: string }) {
  const s = SUBMISSIONS.find((x) => x.id === id) ?? SUBMISSIONS[0];

  return (
    <div className="max-w-[1100px] mx-auto">
      <Link
        to="/sponsor/approvals"
        className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary"
      >
        <ArrowLeft className="h-3 w-3" />
        Approvals
      </Link>

      <PageHeader
        eyebrow={
          <>
            <BrandLogo logo={s.uni} height={12} mono={false} />
            <span>{s.athlete}</span>
            <span className="h-1 w-1 rounded-full bg-white/15" />
            <span>{s.campaign}</span>
          </>
        }
        title={<>Review <span className="font-serif italic gradient-text">submission</span></>}
        description="Approve, request a revision, or flag to compliance. All actions are logged for the university record."
      />

      <div className="mt-6 grid lg:grid-cols-[1fr_320px] gap-5">
        <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[240px] rounded-[20px] overflow-hidden bg-black">
            <AthleteClip
              clip={clipsFor(s.initials, 1)[0] ?? firstClip()}
              variant="hero"
              className="!rounded-[20px] absolute inset-0"
              showChrome={false}
            />
            <div className="absolute bottom-4 inset-x-3 text-center z-10">
              <div className="inline-block rounded bg-black/45 px-2 py-1 text-[11px] font-semibold text-white">
                Swipe up to shop.
              </div>
            </div>
            <div className="absolute top-3 left-3 rounded-full bg-black/40 backdrop-blur-md px-2 py-0.5 text-[9px] font-mono text-white/80 z-10">
              {s.len}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <button className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-text-secondary">
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <div className="flex-1 mx-3 h-1 rounded-full bg-white/10 relative">
              <div className="absolute inset-y-0 left-0 w-[35%] rounded-full bg-gradient-brand" />
            </div>
            <button className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-text-secondary">
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Auto checks</div>
            <div className="mt-3 space-y-1.5 text-[11.5px]">
              {[
                { l: "Disclosure (#ad)", ok: true },
                { l: "Subtitles baked", ok: true },
                { l: "Product in frame ≥ 3s", ok: true },
                { l: "Brief match score", ok: true, v: "92" },
              ].map((c) => (
                <div key={c.l} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`h-3.5 w-3.5 ${c.ok ? "text-emerald-400" : "text-amber-400"}`} />
                    <span className="text-text-primary">{c.l}</span>
                  </div>
                  {c.v && <span className="text-text-secondary font-mono">{c.v}</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Decision</div>
            <div className="mt-3 space-y-2">
              <button className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm">
                <CheckCircle2 className="h-3.5 w-3.5" /> Approve & schedule
              </button>
              <button className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-[12px] text-text-secondary hover:text-text-primary">
                <MessageSquare className="h-3 w-3" /> Request revision
              </button>
              <button className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-[12px] text-text-secondary hover:text-text-primary">
                Flag to compliance
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
