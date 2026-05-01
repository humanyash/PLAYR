import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Inbox, Video, Wallet, Zap } from "lucide-react";
import EmptyState from "@/components/shell/EmptyState";
import { ZeroStateCard } from "@/components/shell/ShellLayout";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { photoFor } from "@/lib/athletes";
import { useDemo } from "@/components/shell/DemoContext";

const OPPS = [
  { id: "o1", b: LOGOS.nike, u: LOGOS.colorado, t: "First pair story", p: "$1.2k–$2.4k", m: 94, d: "5 days", tag: "Video" },
  { id: "o2", b: LOGOS.new_balance, u: LOGOS.colorado, t: "Morning miles", p: "$800–$1.4k", m: 81, d: "7 days", tag: "Photo + video" },
  { id: "o3", b: LOGOS.asics, u: LOGOS.asu, t: "Sunrise sprints", p: "$600–$900", m: 76, d: "3 days", tag: "Video" },
];

export default function AthleteHome() {
  const { demo } = useDemo();

  return (
    <div className="max-w-[1000px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4"
      >
        <div className="relative h-16 w-16 rounded-full p-[2px] bg-gradient-brand shadow-glow-sm">
          <div className="h-full w-full rounded-full overflow-hidden bg-ink-900 grid place-items-center">
            {photoFor("MJ") ? (
              <img
                src={photoFor("MJ")}
                alt="Marcus Jenkins"
                draggable={false}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <span className="text-[20px] font-bold gradient-text">MJ</span>
            )}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-[12px] text-text-muted">
            <BrandLogo logo={LOGOS.colorado} height={14} mono={false} />
            Colorado · Wide Receiver
          </div>
          <h1 className="mt-1 text-display-md font-semibold tracking-tight">
            <span className="text-text-primary">Hey, </span>
            <span className="font-serif italic gradient-text">Marcus</span>
          </h1>
        </div>
      </motion.div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { label: "New opportunities", val: demo ? "3" : "0", trend: demo ? "ranked by fit" : "none yet", to: "/athlete/opportunities" },
          { label: "Active deals", val: demo ? "2" : "0", trend: demo ? "1 content due" : "—", to: "/athlete/deals" },
          { label: "Earnings YTD", val: demo ? "$4,280" : "$0", trend: demo ? "+$1,200 this month" : "—", to: "/athlete/earnings" },
        ].map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="group rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5 hover:border-white/15 hover:bg-ink-800/60 transition-colors"
          >
            <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">{s.label}</div>
            <div className="mt-2 text-[28px] font-semibold tracking-tight text-text-primary">{s.val}</div>
            <div className="text-[11px] text-text-muted mt-1">{s.trend}</div>
          </Link>
        ))}
      </div>

      <ZeroStateCard
        title="New opportunities"
        description={demo ? "Ranked by match score." : "Brands will start reaching out once your profile is live."}
        demo={demo}
        className="mt-6"
      >
        {demo ? (
          <div className="space-y-2">
            {OPPS.map((o, i) => (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
              >
                <Link
                  to={`/athlete/opportunities/${o.id}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-3 hover:bg-white/[0.05] hover:border-white/15 transition-colors"
                >
                  <div className="grid h-12 w-14 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
                    <BrandLogo logo={o.b} height={16} mono={!!o.b.needsInvert} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="text-[13px] text-text-primary">{o.t}</div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-1.5 py-0.5 text-[9.5px] text-text-secondary">
                        {o.tag}
                      </span>
                      {demo && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-0.5">
                          <BrandLogo logo={o.u} height={10} mono={!!o.u.needsInvert} />
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-text-muted">
                      <span>{o.p}</span>
                      <span className="h-1 w-1 rounded-full bg-white/10" />
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {o.d}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[18px] font-semibold gradient-text leading-none">{o.m}</div>
                    <div className="text-[9px] text-text-muted">match</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Inbox className="h-5 w-5" />}
            title="No opportunities yet"
            description="Complete your voice onboarding to start getting matched."
          />
        )}
      </ZeroStateCard>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <ZeroStateCard
          title="Active deal"
          description={demo ? "Nike × Colorado — first pair story." : "Deals you accept will live here."}
          demo={demo}
        >
          {demo ? (
            <div>
              <div className="flex items-center gap-2">
                <div className="grid h-10 w-12 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
                  <BrandLogo logo={LOGOS.nike} height={13} mono />
                </div>
                <div>
                  <div className="text-[13px] text-text-primary">Nike × Colorado</div>
                  <div className="text-[11px] text-text-muted">First pair story · video</div>
                </div>
                <div className="ml-auto inline-flex items-center gap-1 rounded-full border border-coral-500/30 bg-coral-500/10 px-2 py-0.5 text-[10px] text-coral-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
                  In Studio
                </div>
              </div>
              <div className="mt-4">
                <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Progress</div>
                <div className="mt-2 relative h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-gradient-brand" />
                </div>
                <div className="mt-1.5 flex justify-between text-[10px] text-text-muted">
                  <span>Brief reviewed</span>
                  <span className="text-coral-500">Recording</span>
                  <span>Submit</span>
                  <span>Paid</span>
                </div>
              </div>

              <Link
                to="/athlete/studio"
                className="mt-5 w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-brand py-2.5 text-[12px] font-medium text-white shadow-glow-sm"
              >
                <Video className="h-3.5 w-3.5" />
                Continue in Player Studio
              </Link>
            </div>
          ) : (
            <EmptyState icon={<Zap className="h-5 w-5" />} title="No active deals" />
          )}
        </ZeroStateCard>

        <ZeroStateCard
          title="Recent earnings"
          description={demo ? "Last 90 days." : "Your payouts will appear here."}
          demo={demo}
        >
          {demo ? (
            <div className="space-y-2">
              {[
                { b: LOGOS.nike, t: "Game day fit check", amt: "$1,200", date: "Apr 14" },
                { b: LOGOS.adidas, t: "Training camp vlog", amt: "$1,800", date: "Mar 22" },
                { b: LOGOS.puma, t: "Fit check short", amt: "$850", date: "Mar 3" },
              ].map((e, i) => (
                <Link
                  key={i}
                  to="/athlete/earnings"
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-white/5 transition-colors"
                >
                  <BrandLogo logo={e.b} height={12} mono />
                  <div className="flex-1 text-[12px] text-text-secondary truncate">{e.t}</div>
                  <div className="text-[11px] text-text-muted">{e.date}</div>
                  <div className="text-[12.5px] font-medium gradient-text">{e.amt}</div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState icon={<Wallet className="h-5 w-5" />} title="No earnings yet" />
          )}
        </ZeroStateCard>
      </div>
    </div>
  );
}
