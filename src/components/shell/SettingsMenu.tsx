import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Settings,
  User,
  Bell,
  Users,
  CreditCard,
  HelpCircle,
  LogOut,
} from "lucide-react";

export default function SettingsMenu({ role }: { role: "sponsor" | "university" | "athlete" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const onSponsorSurface = pathname.startsWith("/sponsor");
  const onUniversitySurface = pathname.startsWith("/university");
  const showTeamSeats =
    (role === "sponsor" || role === "university") && (onSponsorSurface || onUniversitySurface);
  const showBillingLink = role === "university" && onUniversitySurface;

  const { accountTo, settingsTo } = useMemo(() => {
    if (pathname.startsWith("/sponsor")) {
      return { accountTo: "/sponsor/settings", settingsTo: "/sponsor/settings" as const };
    }
    if (pathname.startsWith("/university")) {
      return { accountTo: "/university/settings", settingsTo: "/university/settings" as const };
    }
    return { accountTo: "/athlete/settings", settingsTo: "/athlete/settings" as const };
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const close = () => setOpen(false);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-label="Settings"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
      >
        <Settings className="h-4 w-4 text-text-secondary" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-[calc(100%+6px)] z-50 w-60 rounded-xl border border-white/10 bg-ink-900/95 backdrop-blur-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] p-1.5"
          >
            <div>
              <Link
                to={accountTo}
                role="menuitem"
                onClick={close}
                className="w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[12.5px] text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors"
              >
                <User className="h-3.5 w-3.5 shrink-0" />
                Account
              </Link>
              <Link
                to={`${settingsTo}#notifications`}
                role="menuitem"
                onClick={close}
                className="w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[12.5px] text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors"
              >
                <Bell className="h-3.5 w-3.5 shrink-0" />
                Notifications
              </Link>
              {showTeamSeats && (
                <Link
                  to={`${settingsTo}#team`}
                  role="menuitem"
                  onClick={close}
                  className="w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[12.5px] text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors"
                >
                  <Users className="h-3.5 w-3.5 shrink-0" />
                  Team & seats
                </Link>
              )}
              {showBillingLink && (
                <Link
                  to={`${settingsTo}#billing`}
                  role="menuitem"
                  onClick={close}
                  className="w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[12.5px] text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors"
                >
                  <CreditCard className="h-3.5 w-3.5 shrink-0" />
                  Billing
                </Link>
              )}
            </div>
            <div className="mt-1 pt-1 border-t border-white/5">
              <a
                href="/resources/docs"
                role="menuitem"
                onClick={close}
                className="w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[12.5px] text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors"
              >
                <HelpCircle className="h-3.5 w-3.5 shrink-0" />
                Help & docs
              </a>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  navigate("/");
                  close();
                }}
                className="w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[12.5px] text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" />
                Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
