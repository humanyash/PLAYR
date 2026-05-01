import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CheckCircle2, FileText, Megaphone } from "lucide-react";
import { useDemo } from "./DemoContext";

const MOCK_ITEMS = [
  { id: "1", title: "Brief approved", body: "Nike · First pair story — you can record now.", when: "20m ago", icon: CheckCircle2, tone: "text-emerald-400" },
  { id: "2", title: "Revision requested", body: "adidas · Locker room reveal needs 4s shorter intro.", when: "2h ago", icon: FileText, tone: "text-amber-400" },
  { id: "3", title: "New opportunity", body: "Puma matched you at 76% — Game day fit check.", when: "5h ago", icon: Megaphone, tone: "text-coral-400" },
];

interface NotificationsMenuProps {
  notificationCount?: number;
  /** Base path for “View all” (e.g. /athlete/deals) */
  viewAllTo?: string;
}

export default function NotificationsMenu({ notificationCount, viewAllTo }: NotificationsMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { demo } = useDemo();

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const count = demo && notificationCount && notificationCount > 0 ? notificationCount : 0;
  const items = demo ? MOCK_ITEMS : [];

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-label="Notifications"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative grid h-9 w-9 place-items-center rounded-full hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
      >
        <Bell className="h-4 w-4 text-text-secondary" />
        {count > 0 && (
          <span
            className="absolute top-1.5 right-1.5 grid h-4 min-w-4 px-1 place-items-center rounded-full bg-coral-500 text-[9px] font-medium text-white"
            aria-hidden
          >
            {count}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-[calc(100%+6px)] z-50 w-[min(100vw-2rem,320px)] max-h-[min(70vh,420px)] overflow-hidden flex flex-col rounded-xl border border-white/10 bg-ink-900/95 backdrop-blur-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/5">
              <span className="text-[11px] font-medium text-text-primary">Notifications</span>
              {count > 0 && (
                <span className="text-[10px] text-text-muted tabular-nums">{count} new</span>
              )}
            </div>
            <div className="flex-1 overflow-y-auto custom-scroll p-1.5">
              {!demo ? (
                <p className="px-2 py-4 text-[12px] text-text-muted text-center">
                  Turn on demo data to preview alerts.
                </p>
              ) : items.length === 0 ? (
                <p className="px-2 py-4 text-[12px] text-text-muted text-center">You&apos;re all caught up.</p>
              ) : (
                <ul className="space-y-0.5">
                  {items.map((i) => {
                    const Icon = i.icon;
                    return (
                      <li key={i.id}>
                        <button
                          type="button"
                          role="menuitem"
                          className="w-full flex gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-white/5 transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          <Icon className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${i.tone}`} />
                          <div className="min-w-0 flex-1">
                            <div className="text-[12px] text-text-primary">{i.title}</div>
                            <div className="text-[10.5px] text-text-muted leading-snug">{i.body}</div>
                            <div className="text-[10px] text-text-faint mt-0.5 font-mono">{i.when}</div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            {viewAllTo && demo && (
              <div className="border-t border-white/5 p-1.5">
                <Link
                  to={viewAllTo}
                  onClick={() => setOpen(false)}
                  className="block w-full rounded-lg px-2.5 py-2 text-center text-[11.5px] font-medium text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors"
                >
                  View all activity
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
