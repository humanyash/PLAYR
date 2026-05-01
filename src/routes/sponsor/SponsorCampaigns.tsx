import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Filter, Plus, Megaphone } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import SearchInput from "@/components/ui/SearchInput";
import { useDemo } from "@/components/shell/DemoContext";
import { CAMPAIGNS } from "@/lib/mockData";

export default function SponsorCampaigns() {
  const { demo } = useDemo();
  const [query, setQuery] = useState("");
  const source = demo ? CAMPAIGNS : [];
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return source;
    return source.filter((c) =>
      [c.title, c.status, c.university?.name].some((v) =>
        typeof v === "string" ? v.toLowerCase().includes(q) : false,
      ),
    );
  }, [query, source]);

  return (
    <div className="max-w-[1200px] mx-auto">
      <PageHeader
        eyebrow={<>Nike NIL · Campaigns</>}
        title={
          <>
            All <span className="font-serif italic gradient-text">campaigns</span>
          </>
        }
        description="From draft through payout, track every campaign Nike has with its university partners."
        actions={
          <Link
            to="/sponsor/campaigns/new"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            New campaign
          </Link>
        }
      />

      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search campaigns by name, status, university"
          className="min-w-[260px]"
        />
        {["All", "Live", "In review", "Draft"].map((f, i) => (
          <button
            key={f}
            type="button"
            className={`rounded-full border px-3 py-1.5 text-[11.5px] transition-colors ${
              i === 0
                ? "border-coral-500/40 bg-coral-500/10 text-text-primary"
                : "border-white/10 bg-white/[0.02] text-text-secondary hover:text-text-primary hover:bg-white/[0.04]"
            }`}
          >
            {f}
          </button>
        ))}
        <button
          type="button"
          className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary hover:bg-white/[0.04]"
        >
          <Filter className="h-3 w-3" /> Filters
        </button>
      </div>

      <div className="mt-5 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl overflow-hidden">
        <div className="grid grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_1fr_auto] px-5 py-3 text-[10.5px] uppercase tracking-[0.15em] text-text-muted border-b border-white/5">
          <div>Campaign</div>
          <div>Status</div>
          <div>Athletes</div>
          <div>Budget / spent</div>
          <div>Due</div>
          <div className="w-8" />
        </div>
        {rows.length === 0 ? (
          <EmptyState
            icon={<Megaphone className="h-5 w-5" />}
            title="No campaigns to show"
            description="Toggle demo data on from the top bar to preview how this fills in."
          />
        ) : (
          rows.map((c) => (
            <Link
              key={c.id}
              to={`/sponsor/campaigns/${c.id}`}
              className="group grid grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_1fr_auto] items-center px-5 py-3.5 border-b border-white/5 last:border-b-0 hover:bg-white/[0.03] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-brand-soft border border-white/10">
                  <Megaphone className="h-4 w-4 text-coral-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] text-text-primary truncate">{c.title}</div>
                  <div className="flex items-center gap-1.5 text-[10.5px] text-text-muted">
                    <BrandLogo logo={c.sponsor} height={10} mono={!!c.sponsor.needsInvert} />
                    <span>×</span>
                    <BrandLogo logo={c.university} height={10} mono={false} />
                  </div>
                </div>
              </div>
              <div>
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] ${c.statusTone}`}>
                  {c.status}
                </span>
              </div>
              <div className="text-[12px] text-text-primary">{c.athleteCount}</div>
              <div>
                <div className="text-[12px] text-text-primary">{c.spentFormatted}</div>
                <div className="text-[10.5px] text-text-muted">of {c.budgetFormatted}</div>
              </div>
              <div className="text-[12px] text-text-secondary font-mono tabular-nums">{c.dueLabel}</div>
              <div className="w-8 text-right opacity-0 group-hover:opacity-100 transition-opacity text-[12px] text-coral-400">
                Open →
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
