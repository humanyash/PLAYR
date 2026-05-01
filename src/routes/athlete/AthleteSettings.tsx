import { ChevronRight } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";

interface Row {
  l: string;
  r: string;
}

export default function AthleteSettings() {
  return (
    <div className="max-w-[900px] mx-auto">
      <PageHeader
        eyebrow={<>Workspace settings</>}
        title={<>Workspace</>}
        description="Profile visibility, notifications, payouts, and connected accounts."
      />

      <div className="mt-8 space-y-6">
        <Section
          id="account"
          title="Account"
          rows={[
            { l: "marcus.jenkins@colorado.edu", r: "Verified" },
            { l: "Phone · (303) 555-0184", r: "Verified" },
            { l: "Identity · Marcus Jenkins · WR · Jr", r: "Edit" },
          ]}
        />
        <Section
          id="notifications"
          title="Notifications"
          rows={[
            { l: "New brief from a brand", r: "Push + Email" },
            { l: "Deal approved by university", r: "Push" },
            { l: "Payout deposited", r: "Email" },
            { l: "Compliance reminder", r: "Push" },
          ]}
        />
        <Section
          id="visibility"
          title="Visibility"
          rows={[
            { l: "Show my card to verified brands", r: "On" },
            { l: "Allow DMs from represented sponsors", r: "On" },
            { l: "Appear in university roster", r: "On" },
          ]}
        />
        <Section
          id="payouts"
          title="Payouts"
          rows={[
            { l: "Default payout method", r: "Chase ••4821" },
            { l: "Backup payout method", r: "Not set" },
            { l: "Tax documents", r: "W-9 on file" },
          ]}
        />
        <Section
          id="connected"
          title="Connected accounts"
          rows={[
            { l: "Instagram · @marcusj11", r: "Connected" },
            { l: "TikTok · @marcusj11", r: "Connected" },
            { l: "YouTube · Marcus Jenkins", r: "Not connected" },
          ]}
        />
      </div>
    </div>
  );
}

function Section({
  id,
  title,
  rows,
}: {
  id: string;
  title: string;
  rows: Row[];
}) {
  return (
    <div id={id} className="scroll-mt-20">
      <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted px-1 mb-2">
        {title}
      </div>
      <div className="rounded-2xl border border-white/5 bg-ink-800/40 overflow-hidden">
        {rows.map((r, i) => (
          <button
            key={i}
            type="button"
            className="w-full flex items-center justify-between px-4 py-3 text-left border-b border-white/5 last:border-b-0 hover:bg-white/[0.03] transition-colors"
          >
            <span className="text-[12.5px] text-text-primary">{r.l}</span>
            <span className="flex items-center gap-1.5 text-[11.5px] text-text-muted">
              {r.r}
              <ChevronRight className="h-3 w-3" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
