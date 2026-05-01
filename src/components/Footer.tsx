import { Link } from "react-router-dom";
import PlayrLogo from "./ui/Logo";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

interface FooterLink {
  label: string;
  to: string;
}

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Athlete Cards", to: "/product/athlete-cards" },
      { label: "Player Studio", to: "/product/player-studio" },
      { label: "Command Center", to: "/product/command-center" },
      { label: "Matching engine", to: "/product/matching-engine" },
      { label: "Compliance", to: "/product/compliance" },
    ],
  },
  {
    title: "For",
    links: [
      { label: "Universities", to: "/for/universities" },
      { label: "Sponsors", to: "/for/sponsors" },
      { label: "Athletes", to: "/for/athletes" },
      { label: "Agencies", to: "/for/agencies" },
      { label: "Compliance teams", to: "/for/compliance-teams" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/company/about" },
      { label: "Careers", to: "/company/careers" },
      { label: "Press", to: "/company/press" },
      { label: "Partners", to: "/company/partners" },
      { label: "Contact", to: "/company/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", to: "/resources/blog" },
      { label: "Case studies", to: "/resources/case-studies" },
      { label: "Docs", to: "/resources/docs" },
      { label: "Security", to: "/resources/security" },
      { label: "Changelog", to: "/resources/changelog" },
    ],
  },
];

const BOTTOM_LINKS: FooterLink[] = [
  { label: "Privacy", to: "/legal/privacy" },
  { label: "Terms", to: "/legal/terms" },
  { label: "NIL compliance", to: "/legal/compliance" },
  { label: "Status", to: "/status" },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5 bg-ink-950">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2 flex flex-col gap-5">
            <Link to="/" className="inline-flex">
              <PlayrLogo />
            </Link>
            <p className="text-sm text-text-secondary max-w-xs">
              The university-centered NIL execution platform. Discovery, execution, and oversight — on one system.
            </p>
            <div className="flex gap-2">
              {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-text-secondary hover:text-text-primary hover:border-white/30 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">{col.title}</div>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[13px] text-text-secondary hover:text-text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-white/5">
          <div className="text-[12px] text-text-muted">
            A{" "}
            <a
              href="https://www.humandesign.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-dotted underline-offset-[3px] text-text-secondary hover:text-text-primary transition-colors"
            >
              Human
            </a>{" "}
            Venture
          </div>
          <div className="flex gap-5 text-[12px] text-text-muted">
            {BOTTOM_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="hover:text-text-secondary transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
