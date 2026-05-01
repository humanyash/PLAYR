import { ChevronRight } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";

export default function UniversitySettings() {
  return (
    <div className="max-w-[900px] mx-auto">
      <PageHeader
        eyebrow={<>Settings</>}
        title={<>Workspace</>}
        description="Team access, calendar, and athletic department integrations."
      />

      <div className="mt-8 space-y-6">
        <Section
          id="team"
          title="Team"
          rows={[
            { l: "jamie@colorado.edu", r: "NIL lead · Admin" },
            { l: "coach.pierce@colorado.edu", r: "Coach · Viewer" },
            { l: "advisor@colorado.edu", r: "Athlete advisor" },
          ]}
        />
        <Section
          id="notifications"
          title="Notifications"
          rows={[
            { l: "Deal pending approval", r: "Email + Slack" },
            { l: "Flagged deal risk", r: "Slack + SMS" },
            { l: "Weekly compliance digest", r: "Email" },
          ]}
        />
        <Section
          id="calendar"
          title="Academic calendar"
          rows={[
            { l: "Fall finals blackout", r: "Dec 10–17" },
            { l: "Spring finals blackout", r: "May 1–8" },
            { l: "Team travel auto-pause", r: "Enabled" },
          ]}
        />
        <Section
          id="billing"
          title="Billing"
          rows={[
            { l: "Plan", r: "Conference · 5 sports" },
            { l: "Seats included", r: "8 of 12 used" },
            { l: "Invoice contact", r: "finance@colorado.edu" },
          ]}
        />
        <Section
          id="integrations"
          title="Integrations"
          rows={[
            { l: "Teamworks roster", r: "Synced · 340 athletes" },
            { l: "Banner SIS", r: "Connected" },
            { l: "Slack", r: "#cu-nil" },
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
