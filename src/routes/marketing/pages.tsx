import type { ContentSection } from "@/components/marketing/ContentPage";

interface PageDef {
  path: string;
  eyebrow: string;
  title: string;
  lede: string;
  sections: ContentSection[];
}

const PAGES: PageDef[] = [
  // Product
  {
    path: "product/athlete-cards",
    eyebrow: "Product · Athlete Cards",
    title: "Athlete Cards that read like scouting reports.",
    lede: "Every athlete on PLAYR gets a living card: verified stats, highlights, audience, brand fit, and a compliance-clean status strip. Scouts and sponsors can see what matters in fifteen seconds.",
    sections: [
      {
        title: "Signals, not vibes",
        body: "Engagement, follower quality, on-court performance, and category-level fit — pulled from verified sources and refreshed daily.",
      },
      {
        title: "University-stamped",
        body: "Cards are reviewed and signed off by each university’s compliance office, so sponsors can trust the details are current.",
      },
      {
        title: "One-tap flip",
        body: "Front shows overall, key stat, and match rating. Flip for past deals, audience breakdown, and why this athlete is (or isn’t) a fit.",
      },
      {
        title: "Filters that matter",
        body: "Filter by sport, class year, market, price band, content comfort, or past brand category. No endless scrolling.",
      },
    ],
  },
  {
    path: "product/player-studio",
    eyebrow: "Product · Player Studio",
    title: "A studio that ships deliverables, not drafts.",
    lede: "Record, cut, subtitle, brand-wrap, and export in a single workspace. Disclosures and brand-safe checks bake in automatically — no trip through five apps and a DM.",
    sections: [
      {
        title: "Five-track timeline",
        body: "Splash, video, audio, subtitles, outro. Snap clips to brand-safe templates or start from scratch — same timeline either way.",
      },
      {
        title: "Autodisclosures",
        body: "Required disclosures are stamped to the frame, captions, and description — verified before export.",
      },
      {
        title: "One-click export",
        body: "Render to the exact specs a sponsor expects: TikTok 9:16, Reels 4:5, YouTube 16:9. Attach to a deal and submit for approval in the same click.",
      },
      {
        title: "Brand kits",
        body: "Sponsors drop logos, wordmarks, and color tokens once; athletes get them as a sidebar inside Studio.",
      },
    ],
  },
  {
    path: "product/command-center",
    eyebrow: "Product · Command Center",
    title: "The compliance desk, as a surface.",
    lede: "Command Center is the university-side cockpit: every athlete, every deal, every flag, every payment — ranked by what needs attention today.",
    sections: [
      {
        title: "Live deal health",
        body: "Color-graded rails for deliverables on track, content due soon, approvals pending, and disclosures missing.",
      },
      {
        title: "Roster-wide view",
        body: "Sort by sport, earnings, brand category, or flag count. Drill into any athlete to see the whole history.",
      },
      {
        title: "Auto-flagging",
        body: "NIL rules, school policy, and title-specific rules run continuously — flags appear with plain-English reasoning.",
      },
      {
        title: "Audit trail",
        body: "Every decision is logged with timestamp, reviewer, and rationale — ready to hand to compliance officers at any moment.",
      },
    ],
  },
  {
    path: "product/matching-engine",
    eyebrow: "Product · Matching Engine",
    title: "Matches brands to athletes, not feeds to eyeballs.",
    lede: "PLAYR’s engine scores every athlete–brand pair on audience, category, performance, content fit, and compliance risk — then ranks by actual deal potential.",
    sections: [
      {
        title: "Audience × category fit",
        body: "We look at follower quality and engagement inside the brand’s exact category, not just total reach.",
      },
      {
        title: "Performance signals",
        body: "Minutes, stats, win probability, and trajectory are baked into the score — not just vanity metrics.",
      },
      {
        title: "Content fit",
        body: "Past content style, cadence, and Studio output are scored against the sponsor’s brief and brand kit.",
      },
      {
        title: "Compliance-aware",
        body: "The engine only surfaces athletes whose university policy allows the category, so no one wastes time chasing blocked deals.",
      },
    ],
  },
  {
    path: "product/compliance",
    eyebrow: "Product · Compliance",
    title: "Compliance that stays ahead of the deal.",
    lede: "Disclosures, class-year rules, category limits, and state-level NIL law — continuously checked before a deal goes live, during delivery, and after payment.",
    sections: [
      {
        title: "Rule engine",
        body: "Rules are modeled as policies with jurisdiction, scope, and exceptions. Universities can extend them without writing code.",
      },
      {
        title: "Pre-flight checks",
        body: "Every draft deal is dry-run through the rule engine — sponsors see which edits will clear compliance before they send.",
      },
      {
        title: "Disclosure vault",
        body: "Signed disclosures, endorsements, and waivers live in one verifiable vault tied to each deal.",
      },
      {
        title: "Reporting",
        body: "Board-ready PDFs and CSV exports for NCAA, state agency, and internal audit requests.",
      },
    ],
  },

  // For
  {
    path: "for/universities",
    eyebrow: "For Universities",
    title: "Run your NIL program like a revenue line, not a risk.",
    lede: "Universities use PLAYR to unify compliance, brand outreach, and student-athlete support on one dashboard — without adding headcount or dropping oversight.",
    sections: [
      {
        title: "One roster",
        body: "Every athlete, every deal, every earning — in one place, with per-sport and per-class-year cuts.",
      },
      {
        title: "Compliance, automated",
        body: "State law, conference rules, and university policy enforced on every draft deal. Human review where it matters, automation where it doesn’t.",
      },
      {
        title: "Brand relationships",
        body: "Inbound interest, active sponsors, and renewals tracked like a sales pipeline — with university as the source of truth.",
      },
      {
        title: "Athlete support",
        body: "Opportunity feeds, Studio templates, and playbooks that help athletes earn without running into trouble.",
      },
    ],
  },
  {
    path: "for/sponsors",
    eyebrow: "For Sponsors",
    title: "Sponsor real athletes, with real oversight.",
    lede: "Build campaigns, shortlist verified athletes, approve deliverables, and release payments — all in one workspace with the university co-signing every step.",
    sections: [
      {
        title: "Verified talent",
        body: "Every athlete on PLAYR is university-verified, with stats, audience, and brand fit you can trust.",
      },
      {
        title: "Campaign workflow",
        body: "Brief, shortlist, contract, track, approve, pay. One surface for your whole team.",
      },
      {
        title: "Safer by default",
        body: "Disclosures bake into deliverables. Brand-safety rules enforce before export. No late-night “did we screw up” threads.",
      },
      {
        title: "Performance, after the fact",
        body: "See actual reach, engagement, and completion rate per athlete and per campaign. Compare against your other channels.",
      },
    ],
  },
  {
    path: "for/athletes",
    eyebrow: "For Athletes",
    title: "Deals, content, and paychecks — without the chaos.",
    lede: "Athletes on PLAYR get a clean inbox of on-brand opportunities, a studio to create content, and a compliance team watching their back. One app, everything handled.",
    sections: [
      {
        title: "Opportunities you’d actually say yes to",
        body: "Pre-filtered by your sport, audience, content comfort, and university rules. No spam, no DM negotiation.",
      },
      {
        title: "Studio built for the feed",
        body: "Record, caption, and brand-wrap clips in minutes. Export formats for TikTok, Reels, and YouTube.",
      },
      {
        title: "Get paid faster",
        body: "Escrowed payments release the moment the deliverable is approved. No chasing invoices.",
      },
      {
        title: "Stay eligible",
        body: "Every deal is pre-checked against your school’s rules and your conference. Live help when something looks off.",
      },
    ],
  },
  {
    path: "for/agencies",
    eyebrow: "For Agencies",
    title: "Manage your roster inside the compliance layer.",
    lede: "Agencies and collectives use PLAYR to represent athletes without fighting the university — same surface, shared visibility, cleaner execution.",
    sections: [
      {
        title: "Shared roster",
        body: "Agents see the same athlete card as universities and sponsors — no data whispering, no version drift.",
      },
      {
        title: "Deal pipeline",
        body: "Track pitched, negotiating, contracted, delivered, and paid for every athlete you represent.",
      },
      {
        title: "Revenue reporting",
        body: "Per-athlete and per-agency earnings, payouts, and renewal forecasts — built for quarterly reviews.",
      },
      {
        title: "White-glove onboarding",
        body: "Migrate your roster, deals in flight, and historical earnings in under a week.",
      },
    ],
  },
  {
    path: "for/compliance-teams",
    eyebrow: "For Compliance Teams",
    title: "See everything. Approve quickly. Sleep better.",
    lede: "PLAYR gives compliance teams the tooling you actually need — rules as data, deals as records, disclosures as a vault.",
    sections: [
      {
        title: "Work queue, not an inbox",
        body: "Approvals, flags, and disclosures are triaged by risk — not by whoever emailed you last.",
      },
      {
        title: "Rules you can edit",
        body: "Translate your handbook into PLAYR policies. Change them in minutes, not sprints.",
      },
      {
        title: "Full audit trail",
        body: "Every decision timestamped and attributed, exportable to PDF and CSV for audits.",
      },
      {
        title: "Training built in",
        body: "Share playbooks with athletes and staff straight from the compliance console.",
      },
    ],
  },

  // Company
  {
    path: "company/about",
    eyebrow: "Company · About",
    title: "We’re building the operating system for NIL.",
    lede: "PLAYR was founded in 2026 by operators from college athletics, product, and fintech. We believe NIL is a generational shift in college sports — and it deserves a real platform, not a spreadsheet and a DM.",
    sections: [
      {
        title: "What we believe",
        body: "Universities should be the backbone of NIL. Athletes should get paid without surprises. Sponsors should buy real impact. Every deal should be verifiable.",
      },
      {
        title: "Where we are",
        body: "Headquartered in Austin, with the closed beta live across two founding universities and three brand partners. Expanding to ten more in Fall 2026.",
      },
      {
        title: "How we work",
        body: "Small team, tight feedback loops with university compliance and athletes. Ship weekly, learn faster than the rules change.",
      },
      {
        title: "Backed by",
        body: "Sports-focused funds, former conference commissioners, and a founding group of athlete advisors.",
      },
    ],
  },
  {
    path: "company/careers",
    eyebrow: "Company · Careers",
    title: "Build the system behind the next decade of NIL.",
    lede: "We’re hiring operators, engineers, and designers who care about college athletics and the athletes inside it. Come ship real work with a small team and a lot of trust.",
    sections: [
      {
        title: "Engineering",
        body: "Full-stack (TypeScript, React, Node, Postgres) and platform roles. We move fast on product, slow on schema.",
      },
      {
        title: "Product design",
        body: "Designers who can take a raw compliance workflow and make it feel like software people want to use.",
      },
      {
        title: "University success",
        body: "Former athletic department ops, compliance, and marketing folks who want to build the tool they wish they’d had.",
      },
      {
        title: "Brand partnerships",
        body: "Sports-marketing veterans who can help national brands build durable NIL programs — not one-off posts.",
      },
    ],
  },
  {
    path: "company/press",
    eyebrow: "Company · Press",
    title: "Press & media.",
    lede: "For press inquiries, interviews, or brand assets, contact press@playr.app. Select coverage and official assets below.",
    sections: [
      {
        title: "Recent coverage",
        body: "Writeups on PLAYR’s closed beta, founder interviews, and category commentary are indexed on the PLAYR Press page. Contact us for direct links.",
      },
      {
        title: "Brand assets",
        body: "Logos, wordmarks, and product screenshots in light and dark modes are available on request.",
      },
      {
        title: "Spokespeople",
        body: "Our founders and heads of compliance, product, and university success are available for interviews, panels, and podcasts.",
      },
      {
        title: "Style guide",
        body: "PLAYR is written in all caps, always. The platform serves universities, sponsors, and student-athletes — please include all three when describing the product.",
      },
    ],
  },
  {
    path: "company/partners",
    eyebrow: "Company · Partners",
    title: "Partners.",
    lede: "PLAYR works with universities, collectives, agencies, and brands to build a cleaner NIL market. Partnership tiers are below — get in touch to explore what fits.",
    sections: [
      {
        title: "University partners",
        body: "Founding university partners get white-glove onboarding, a dedicated success lead, and co-branded case studies.",
      },
      {
        title: "Brand partners",
        body: "Strategic brand partners co-build product with us — new templates, measurement, and category programs.",
      },
      {
        title: "Agency & collective partners",
        body: "Agencies and collectives can bring their full roster onto PLAYR and still retain representation — universities remain the compliance anchor.",
      },
      {
        title: "Tech partners",
        body: "Social measurement, KYC, and payments partners plug into PLAYR through clean, audited integrations.",
      },
    ],
  },
  {
    path: "company/contact",
    eyebrow: "Company · Contact",
    title: "Get in touch.",
    lede: "Whether you’re a university, brand, agency, or just curious — we want to talk. Reach the right team below.",
    sections: [
      {
        title: "Universities",
        body: "universities@playr.app — demos, onboarding, and compliance questions.",
      },
      {
        title: "Sponsors & brands",
        body: "brands@playr.app — campaign planning, shortlisting, and measurement.",
      },
      {
        title: "Athletes & agents",
        body: "athletes@playr.app — sign-in trouble, deal questions, and studio support.",
      },
      {
        title: "General",
        body: "hello@playr.app — everything else, including press, careers, and partnerships.",
      },
    ],
  },

  // Resources
  {
    path: "resources/blog",
    eyebrow: "Resources · Blog",
    title: "Notes from inside NIL.",
    lede: "Product launches, field reports from our partner universities, and the occasional deep-dive on rule changes and market trends.",
    sections: [
      {
        title: "Launch notes",
        body: "What shipped, why, and what we learned from the last round of athlete and compliance feedback.",
      },
      {
        title: "Field reports",
        body: "How universities are structuring NIL programs — staffing, compliance, revenue splits, and athlete support.",
      },
      {
        title: "Market & rules",
        body: "State-level NIL changes, NCAA policy shifts, and conference-level differentiation — explained in plain English.",
      },
      {
        title: "Design & build",
        body: "How we design compliance tooling and studio interfaces that people actually want to open.",
      },
    ],
  },
  {
    path: "resources/case-studies",
    eyebrow: "Resources · Case Studies",
    title: "How real programs run on PLAYR.",
    lede: "Field-tested case studies from our founding university and brand partners — roster size, deal volume, revenue, compliance load, and athlete satisfaction.",
    sections: [
      {
        title: "Founding university A",
        body: "Consolidated three tools into PLAYR, doubled active sponsorships, and cut compliance review time by 60%.",
      },
      {
        title: "Founding university B",
        body: "Onboarded every varsity athlete in under a week; now running the full NIL program — roster, deals, disclosures — on PLAYR.",
      },
      {
        title: "Sponsor case study",
        body: "A national footwear brand used PLAYR to run a 40-athlete campaign across eight sports with zero compliance escalations.",
      },
      {
        title: "Collective case study",
        body: "A football collective migrated 90+ athletes and ongoing deals into PLAYR without losing a single payment in flight.",
      },
    ],
  },
  {
    path: "resources/docs",
    eyebrow: "Resources · Docs",
    title: "Documentation.",
    lede: "Docs for universities, sponsors, athletes, compliance teams, and anyone extending PLAYR. Start here or jump straight to your surface.",
    sections: [
      {
        title: "Getting started",
        body: "Role-specific onboarding guides for universities, sponsors, and athletes — each walks you from signup to your first live deal.",
      },
      {
        title: "Policies & rules",
        body: "How the PLAYR rule engine works, how to model university and state policies, and how to extend them safely.",
      },
      {
        title: "Studio",
        body: "Recording, editing, captions, brand kits, disclosures, and exports — every step of the Player Studio toolchain.",
      },
      {
        title: "APIs",
        body: "Webhooks, export APIs, and SSO integrations for universities that want to wire PLAYR into their existing stack.",
      },
    ],
  },
  {
    path: "resources/security",
    eyebrow: "Resources · Security",
    title: "Security at PLAYR.",
    lede: "Athletes, universities, and sponsors trust PLAYR with personal, financial, and compliance data. Here’s how we protect it.",
    sections: [
      {
        title: "Data handling",
        body: "Encrypted in transit and at rest. Role-based access, scoped to university, sponsor, and athlete boundaries.",
      },
      {
        title: "Payments",
        body: "Payments are processed by audited, PCI-compliant partners. PLAYR never stores raw card or bank data.",
      },
      {
        title: "Compliance",
        body: "FERPA-aware. SOC 2 Type 2 in progress. Annual pen-tests by a third-party firm.",
      },
      {
        title: "Report an issue",
        body: "security@playr.app — coordinated disclosure welcomed. We respond within one business day.",
      },
    ],
  },
  {
    path: "resources/changelog",
    eyebrow: "Resources · Changelog",
    title: "What shipped, when.",
    lede: "A rolling log of what’s new in PLAYR. Updated weekly. Big releases get a separate blog post.",
    sections: [
      {
        title: "This week",
        body: "Player Studio five-track timeline, standardized Athlete Cards (280×440), and per-surface onboarding flows.",
      },
      {
        title: "Last week",
        body: "University Command Center live-deal rails, trust ticker, and Matching Engine v2 (audience × category scoring).",
      },
      {
        title: "Earlier this month",
        body: "Compliance rule engine v1, Sponsor campaign workflow end-to-end, and the closed beta onboarding for our founding universities.",
      },
      {
        title: "Coming up",
        body: "Athlete public profile, agent-collaborator roles, and exportable audit packets for compliance officers.",
      },
    ],
  },

  // Legal / Status
  {
    path: "legal/privacy",
    eyebrow: "Legal · Privacy",
    title: "Privacy policy.",
    lede: "This page summarizes how PLAYR collects, stores, and shares data. For the full legal version, contact legal@playr.app — the product surface you see here is the human-readable companion.",
    sections: [
      {
        title: "What we collect",
        body: "Account info (name, email, role), deal and payment records, content produced in Studio, and product analytics. We never collect more than we need to run the service.",
      },
      {
        title: "Who sees it",
        body: "Universities see data for their athletes. Sponsors see data for athletes they’ve shortlisted or contracted. Athletes see everything about themselves.",
      },
      {
        title: "How long we keep it",
        body: "Active account data is retained for as long as the account is active, plus the retention window required by NIL compliance. You can request deletion at any time.",
      },
      {
        title: "Your rights",
        body: "Access, correction, portability, deletion, and restriction. Email privacy@playr.app and we’ll respond within ten business days.",
      },
    ],
  },
  {
    path: "legal/terms",
    eyebrow: "Legal · Terms",
    title: "Terms of service.",
    lede: "Plain-English summary of the PLAYR terms of service. The full legal agreement is binding; this page is context for humans.",
    sections: [
      {
        title: "Who can use PLAYR",
        body: "University staff, authorized sponsors, and student-athletes affiliated with a university on PLAYR. Agencies and collectives by invitation.",
      },
      {
        title: "What you can do",
        body: "Use PLAYR to manage NIL deals end-to-end. Export your own data at any time. Invite authorized collaborators within your surface.",
      },
      {
        title: "What you can’t do",
        body: "Impersonate an athlete or university, scrape athlete profiles, or use PLAYR to coordinate inducements outside the university’s oversight.",
      },
      {
        title: "Changes",
        body: "We’ll notify you of material changes at least thirty days in advance. Continued use after notice constitutes acceptance.",
      },
    ],
  },
  {
    path: "legal/compliance",
    eyebrow: "Legal · NIL Compliance",
    title: "NIL compliance on PLAYR.",
    lede: "How PLAYR enforces university policy, state NIL law, and conference rules — and how we work with compliance officers to keep the platform aligned as rules evolve.",
    sections: [
      {
        title: "State law",
        body: "Our rule engine maintains a current model of each state’s NIL law, including exceptions and pending bills.",
      },
      {
        title: "University policy",
        body: "Each university can extend PLAYR’s base rules with its own handbook — category limits, class-year restrictions, content standards.",
      },
      {
        title: "Conference overlays",
        body: "Conference-level rules (Big 12, Pac-12, SEC, etc.) overlay university rules automatically, with conflict resolution that favors the stricter rule.",
      },
      {
        title: "Audit-ready",
        body: "Every deal, disclosure, and approval is attributable, timestamped, and exportable — so you’re always ready for the next audit.",
      },
    ],
  },
  {
    path: "status",
    eyebrow: "Status",
    title: "Platform status.",
    lede: "Operational status of PLAYR’s surfaces and integrations. All systems are green in the closed beta. We’ll publish a historical uptime log once we exit beta.",
    sections: [
      {
        title: "Core platform",
        body: "Dashboards, Athlete Cards, Matching, and Approvals — operational.",
      },
      {
        title: "Player Studio",
        body: "Recording, editing, disclosures, and exports — operational.",
      },
      {
        title: "Payments",
        body: "Escrow, deliverable-triggered releases, and reporting — operational.",
      },
      {
        title: "Integrations",
        body: "SSO, social measurement, and KYC — operational.",
      },
    ],
  },
];

export default PAGES;
