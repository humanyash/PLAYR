import { ChevronRight } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";

export default function SponsorSettings() {
  return (
    <div className="max-w-[900px] mx-auto">
      <PageHeader
        eyebrow={<>Workspace settings</>}
        title={<>Workspace</>}
        description="Team, billing, legal, notifications, and integrations."
      />

      <div className="mt-8 space-y-6">
        <Section
          id="team"
          title="Team"
          rows={[
            { l: "alex@nike.com", r: "Admin" },
            { l: "sam@nike.com", r: "Reviewer" },
            { l: "jamie@nike.com", r: "Viewer" },
          ]}
        />
        <Section
          id="notifications"
          title="Notifications"
          rows={[
            { l: "New submission from athlete", r: "Email + Slack" },
            { l: "Deadline risk alerts", r: "Slack" },
            { l: "Weekly performance digest", r: "Email" },
          ]}
        />
        <Section
          id="integrations"
          title="Integrations"
          rows={[
            { l: "Slack", r: "Connected to #nike-nil" },
            { l: "Google Drive", r: "Not connected" },
            { l: "Salesforce", r: "Not connected" },
          ]}
        />
        <Section
          id="legal"
          title="Legal"
          rows={[
            { l: "Master services agreement", r: "Signed Apr 2026" },
            { l: "Data processing addendum", r: "Signed Apr 2026" },
            { l: "SOC 2 Type II report", r: "View →" },
          ]}
        />
      </div>
    </div>
  );
}

function Section({ id, title, rows }: { id: string; title: string; rows: { l: string; r: string }[] }) {
  return (
    <div id={id} className="scroll-mt-20">
      <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted px-1 mb-2">{title}</div>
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
