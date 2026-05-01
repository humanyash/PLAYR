import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface PageHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export default function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
    >
      <div className="min-w-0">
        {eyebrow && (
          <div className="flex items-center gap-2 text-[12px] text-text-muted">{eyebrow}</div>
        )}
        <h1 className="mt-2 text-display-md font-semibold tracking-tight text-text-primary">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-[14px] text-text-secondary max-w-2xl">{description}</p>
        )}
      </div>
      {actions && <div className="shrink-0 flex items-center gap-2">{actions}</div>}
    </motion.div>
  );
}
