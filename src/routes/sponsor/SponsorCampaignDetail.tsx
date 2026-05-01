import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  MessageSquare,
  Share2,
  Target,
} from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import BrandLogo from "@/components/ui/BrandLogo";
import { useDemo } from "@/components/shell/DemoContext";
import { CAMPAIGNS, DEALS_BY_CAMPAIGN } from "@/lib/mockData";

export default function SponsorCampaignDetail() {
  const { id = "c-1" } = useParams();
  const { demo } = useDemo();
  const campaign = CAMPAIGNS.find((c) => c.id === id) ?? CAMPAIGNS[0];
  const campaignDeals = DEALS_BY_CAMPAIGN[campaign.id] ?? [];

  const [titleHead, ...titleRest] = campaign.title.split(" ");

  return (
    <div className="max-w-[1100px] mx-auto">
      <Link
        to="/sponsor/campaigns"
        className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary"
      >
        <ArrowLeft className="h-3 w-3" />
        All campaigns
      </Link>

      <PageHeader
        eyebrow={
          <>
            <span className="font-mono">{campaign.id}</span>
            <span className="h-1 w-1 rounded-full bg-white/15" />
            <BrandLogo logo={campaign.sponsor} height={12} mono={!!campaign.sponsor.needsInvert} />
            <span>×</span>
            <BrandLogo logo={campaign.university} height={14} mono={false} />
          </>
        }
        title={
          <>
            {titleHead}{" "}
            <span className="font-serif italic gradient-text">{titleRest.join(" ")}</span>
          </>
        }
        description={campaign.brief}
        actions={
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary hover:bg-white/[0.04]">
              <Share2 className="h-3 w-3" /> Share
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary hover:bg-white/[0.04]">
              <Download className="h-3 w-3" /> Export brief
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12px] font-medium text-white shadow-glow-sm">
              Edit
            </button>
          </div>
        }
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Progress</div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {[
                { l: "Brief", s: "done" },
                { l: "Match", s: campaign.status === "Matching" ? "active" : "done" },
                {
                  l: "Create",
                  s:
                    campaign.status === "Live"
                      ? "active"
                      : campaign.status === "Completed"
                      ? "done"
                      : campaign.status === "Matching"
                      ? "todo"
                      : "active",
                },
                {
                  l: "Pay",
                  s: campaign.status === "Completed" ? "done" : "todo",
                },
              ].map((p, i) => (
                <div key={p.l} className="flex flex-col items-center text-center">
                  <div
                    className={`grid h-8 w-8 place-items-center rounded-full border ${
                      p.s === "done"
                        ? "bg-coral-500/15 border-coral-500/40 text-coral-400"
                        : p.s === "active"
                        ? "bg-gradient-brand-soft border-coral-500/40 text-text-primary animate-pulse"
                        : "bg-white/[0.02] border-white/10 text-text-muted"
                    }`}
                  >
                    {p.s === "done" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <span className="text-[10px] font-mono">{i + 1}</span>}
                  </div>
                  <div className="mt-1.5 text-[10.5px] text-text-secondary">{p.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="flex items-center justify-between">
              <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Assigned athletes</div>
              <Link
                to="/sponsor/roster"
                className="text-[11px] text-coral-400 hover:text-coral-300"
              >
                Browse roster →
              </Link>
            </div>
            {demo && campaignDeals.length > 0 ? (
              <div className="mt-3 space-y-1.5">
                {campaignDeals.map((d) => (
                  <Link
                    key={d.id}
                    to={`/sponsor/roster/${d.athleteInitials.toLowerCase()}`}
                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 hover:border-white/15 transition-colors"
                  >
                    <div className="relative grid h-8 w-8 place-items-center rounded-full bg-gradient-brand">
                      <div className="absolute inset-[2px] rounded-full bg-ink-900 grid place-items-center">
                        <span className="text-[10px] font-semibold">{d.athleteInitials}</span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12.5px] text-text-primary truncate">{d.athleteName}</div>
                      <div className="text-[10.5px] text-text-muted">
                        {d.amountFormatted} · Due {d.dueShort}
                      </div>
                    </div>
                    <div className="text-[10.5px] rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-text-secondary">
                      {d.stage}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-3 text-[12px] text-text-muted">
                No athletes assigned yet — toggle demo data or invite talent.
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Brief</div>
            <div className="mt-3 grid gap-3 text-[12.5px] text-text-secondary leading-relaxed">
              <p>{campaign.brief}</p>
              <ul className="list-disc list-inside space-y-1 text-[12px] marker:text-coral-500">
                <li>Product in frame for at least 3 seconds</li>
                <li>One clear brand-moment beat</li>
                <li>Swipe-up CTA card at end</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Targets</div>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {[
                { l: "Reach", v: "250K" },
                { l: "Engagement", v: "4.5%" },
                { l: "Clicks", v: "6K" },
                { l: "Budget", v: campaign.budgetFormatted },
              ].map((t) => (
                <div key={t.l} className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2">
                  <div className="text-[10px] text-text-muted">{t.l}</div>
                  <div className="text-[15px] text-text-primary font-semibold">{t.v}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-text-muted">
              <Target className="h-3 w-3 text-coral-500" />
              Audience: {campaign.university.shortName} students, Gen-Z US West
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Activity</div>
            <div className="mt-3 space-y-2.5 text-[11.5px]">
              {[
                { i: <CheckCircle2 className="h-3 w-3 text-emerald-400" />, t: `${campaignDeals[0]?.athleteName ?? "Athlete"} accepted`, when: "2h ago" },
                { i: <MessageSquare className="h-3 w-3 text-coral-400" />, t: "Compliance note added", when: "5h ago" },
                { i: <Clock className="h-3 w-3 text-amber-400" />, t: `Revision due ${campaignDeals[0]?.dueShort ?? campaign.dueLabel}`, when: "1d ago" },
              ].map((a, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="mt-0.5">{a.i}</div>
                  <div className="flex-1">
                    <div className="text-text-primary">{a.t}</div>
                    <div className="text-[10.5px] text-text-muted">{a.when}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
