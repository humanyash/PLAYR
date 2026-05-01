import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface DataRowProps {
  /** If provided, the row is a <Link> to that path. Otherwise a <button>/<div> fallback. */
  to?: string;
  onClick?: () => void;
  /** Grid template columns (CSS grid-template-columns string). Defaults sensibly. */
  columns?: string;
  children: ReactNode;
  /** Adds a chevron affordance at the end. Defaults to true when `to` is provided. */
  chevron?: boolean;
  className?: string;
  ariaLabel?: string;
}

export default function DataRow({
  to,
  onClick,
  columns = "minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) auto",
  children,
  chevron,
  className = "",
  ariaLabel,
}: DataRowProps) {
  const showChevron = chevron ?? (!!to || !!onClick);
  const baseCls = `group grid items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors ${
    to || onClick ? "hover:bg-white/[0.05] hover:border-white/15" : ""
  } ${className}`;

  const inner = (
    <>
      {children}
      {showChevron && (
        <ChevronRight className="h-4 w-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity self-center" />
      )}
    </>
  );

  const gridStyle = { gridTemplateColumns: showChevron ? `${columns} 16px` : columns };

  if (to) {
    return (
      <Link to={to} className={baseCls} style={gridStyle} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${baseCls} text-left w-full`}
        style={gridStyle}
        aria-label={ariaLabel}
      >
        {inner}
      </button>
    );
  }
  return (
    <div className={baseCls} style={gridStyle}>
      {inner}
    </div>
  );
}
