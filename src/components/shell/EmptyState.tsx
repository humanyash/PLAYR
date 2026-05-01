import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({ icon, title, description, action, className = "" }: EmptyStateProps) {
  return (
    <div className={`py-12 text-center ${className}`}>
      <div className="inline-flex flex-col items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-full border border-white/10 text-text-muted">
          {icon}
        </div>
        <div className="text-[14px] text-text-secondary">{title}</div>
        {description && (
          <div className="text-[12px] text-text-muted max-w-sm">{description}</div>
        )}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  );
}
