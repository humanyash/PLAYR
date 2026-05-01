import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // New route without a hash: reset to top (window) and inner scrollers.
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    // Hash is present — wait a frame so the target is mounted, then scroll it
    // into view. Works for both window-level and nested overflow scrollers
    // (the app's main column) via scrollIntoView.
    const id = hash.slice(1);
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    const t = window.setTimeout(scroll, 50);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return null;
}
