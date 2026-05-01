import { LOGOS, type Logo } from "./logos";
import { ATHLETES_BY_INITIALS, type AthleteData } from "./athletes";

export type DealStage =
  | "Matching"
  | "Contracted"
  | "Recording"
  | "Review"
  | "Revision"
  | "Live"
  | "Paid";

export interface Deal {
  id: string;
  title: string;
  brand: Logo;
  university: Logo;
  athleteInitials: string;
  athleteName: string;
  campaignId: string;
  amount: number;
  amountFormatted: string;
  stage: DealStage;
  progress: number;
  due: string;
  dueShort: string;
}

export interface Campaign {
  id: string;
  slug: string;
  title: string;
  sponsor: Logo;
  university: Logo;
  status: "Draft" | "Matching" | "In review" | "Live" | "Completed";
  statusTone: string;
  budget: number;
  budgetFormatted: string;
  spent: number;
  spentFormatted: string;
  athleteCount: number;
  dueLabel: string;
  brief: string;
}

export interface Approval {
  id: string;
  dealId: string;
  athleteInitials: string;
  athleteName: string;
  brand: Logo;
  university: Logo;
  title: string;
  submittedAgo: string;
  tone: "urgent" | "standard" | "routine";
}

const money = (n: number): string =>
  `$${n.toLocaleString("en-US")}`;

export const CAMPAIGNS: Campaign[] = [
  {
    id: "c-1",
    slug: "first-pair-story",
    title: "First pair story",
    sponsor: LOGOS.nike,
    university: LOGOS.colorado,
    status: "Live",
    statusTone: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    budget: 5400,
    budgetFormatted: money(5400),
    spent: 2400,
    spentFormatted: money(2400),
    athleteCount: 3,
    dueLabel: "Fri, May 3",
    brief: "Three Colorado athletes tell the story of their first signature Nike pair — intimate, locker-room feel, 9:16.",
  },
  {
    id: "c-2",
    slug: "game-day-fit-check",
    title: "Game day fit check",
    sponsor: LOGOS.adidas,
    university: LOGOS.asu,
    status: "In review",
    statusTone: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    budget: 3200,
    budgetFormatted: money(3200),
    spent: 1280,
    spentFormatted: money(1280),
    athleteCount: 2,
    dueLabel: "Sat, May 4",
    brief: "Pre-game tunnel walk — ASU athletes showing off their game-day adidas fits in 4:5 Reels-native.",
  },
  {
    id: "c-3",
    slug: "locker-room-reveal",
    title: "Locker room reveal",
    sponsor: LOGOS.puma,
    university: LOGOS.colorado,
    status: "Matching",
    statusTone: "bg-violet-500/15 text-violet-400 border-violet-500/30",
    budget: 4500,
    budgetFormatted: money(4500),
    spent: 0,
    spentFormatted: money(0),
    athleteCount: 1,
    dueLabel: "Wed, May 8",
    brief: "Single-athlete hero spot — the unboxing and first-wear of the new Puma training drop.",
  },
  {
    id: "c-4",
    slug: "spring-signing-week",
    title: "Spring signing week",
    sponsor: LOGOS.nike,
    university: LOGOS.colorado,
    status: "Draft",
    statusTone: "bg-white/10 text-text-secondary border-white/15",
    budget: 2000,
    budgetFormatted: money(2000),
    spent: 0,
    spentFormatted: money(0),
    athleteCount: 0,
    dueLabel: "—",
    brief: "Draft brief for the Spring signing week — talent to be selected from the Command Center shortlist.",
  },
  {
    id: "c-5",
    slug: "heritage-hours",
    title: "Heritage hours",
    sponsor: LOGOS.fila,
    university: LOGOS.harvard,
    status: "Live",
    statusTone: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    budget: 4200,
    budgetFormatted: money(4200),
    spent: 1680,
    spentFormatted: money(1680),
    athleteCount: 2,
    dueLabel: "Tue, May 7",
    brief: "Harvard athletes in heritage FILA pieces — slower, editorial pace, 1080×1350 for feed + 9:16 cutdown.",
  },
  {
    id: "c-6",
    slug: "morning-miles",
    title: "Morning miles",
    sponsor: LOGOS.new_balance,
    university: LOGOS.west_virginia,
    status: "Live",
    statusTone: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    budget: 3600,
    budgetFormatted: money(3600),
    spent: 1080,
    spentFormatted: money(1080),
    athleteCount: 2,
    dueLabel: "Thu, May 9",
    brief: "WVU athletes on Morgantown trails — run-first New Balance story, dawn-lit, captured on phone.",
  },
  {
    id: "c-7",
    slug: "sunrise-sprints",
    title: "Sunrise sprints",
    sponsor: LOGOS.asics,
    university: LOGOS.asu,
    status: "Matching",
    statusTone: "bg-violet-500/15 text-violet-400 border-violet-500/30",
    budget: 2800,
    budgetFormatted: money(2800),
    spent: 0,
    spentFormatted: money(0),
    athleteCount: 1,
    dueLabel: "Fri, May 10",
    brief: "Desert dawn ASICS hero — one ASU athlete, 45s paid social cut + behind-the-scenes longform.",
  },
  {
    id: "c-8",
    slug: "campus-classics",
    title: "Campus classics",
    sponsor: LOGOS.converse,
    university: LOGOS.adams_state,
    status: "Draft",
    statusTone: "bg-white/10 text-text-secondary border-white/15",
    budget: 1800,
    budgetFormatted: money(1800),
    spent: 0,
    spentFormatted: money(0),
    athleteCount: 0,
    dueLabel: "—",
    brief: "Draft brief — Adams State classics campaign scouting for 2 lifestyle-first athletes this fall.",
  },
];

export const DEALS: Deal[] = [
  {
    id: "d-mj-nike",
    title: "First pair story — hero spot",
    brand: LOGOS.nike,
    university: LOGOS.colorado,
    athleteInitials: "MJ",
    athleteName: "Marcus Jenkins",
    campaignId: "c-1",
    amount: 2400,
    amountFormatted: money(2400),
    stage: "Live",
    progress: 62,
    due: "Fri, May 3",
    dueShort: "May 3",
  },
  {
    id: "d-kw-adidas",
    title: "Locker room reveal — supporting",
    brand: LOGOS.adidas,
    university: LOGOS.colorado,
    athleteInitials: "KW",
    athleteName: "Kai Williams",
    campaignId: "c-3",
    amount: 1600,
    amountFormatted: money(1600),
    stage: "Revision",
    progress: 48,
    due: "Mon, May 6",
    dueShort: "May 6",
  },
  {
    id: "d-ps-puma",
    title: "Spring signing week — teaser",
    brand: LOGOS.puma,
    university: LOGOS.asu,
    athleteInitials: "PS",
    athleteName: "Priya Shah",
    campaignId: "c-4",
    amount: 1400,
    amountFormatted: money(1400),
    stage: "Matching",
    progress: 18,
    due: "Wed, May 8",
    dueShort: "May 8",
  },
  {
    id: "d-jl-nike",
    title: "First pair story — highlight",
    brand: LOGOS.nike,
    university: LOGOS.asu,
    athleteInitials: "JL",
    athleteName: "Jordan Lee",
    campaignId: "c-1",
    amount: 2400,
    amountFormatted: money(2400),
    stage: "Live",
    progress: 73,
    due: "Sun, May 5",
    dueShort: "May 5",
  },
  {
    id: "d-tn-adidas",
    title: "Game day fit check — lead",
    brand: LOGOS.adidas,
    university: LOGOS.colorado,
    athleteInitials: "TN",
    athleteName: "Tori Nakamura",
    campaignId: "c-2",
    amount: 900,
    amountFormatted: money(900),
    stage: "Review",
    progress: 85,
    due: "Thu, May 2",
    dueShort: "May 2",
  },
  {
    id: "d-lv-fila",
    title: "Heritage hours — editorial",
    brand: LOGOS.fila,
    university: LOGOS.harvard,
    athleteInitials: "LV",
    athleteName: "Luca Venturi",
    campaignId: "c-5",
    amount: 1680,
    amountFormatted: money(1680),
    stage: "Live",
    progress: 58,
    due: "Tue, May 7",
    dueShort: "May 7",
  },
  {
    id: "d-sc-fila",
    title: "Heritage hours — supporting",
    brand: LOGOS.fila,
    university: LOGOS.harvard,
    athleteInitials: "SC",
    athleteName: "Sloane Carter",
    campaignId: "c-5",
    amount: 1120,
    amountFormatted: money(1120),
    stage: "Contracted",
    progress: 25,
    due: "Tue, May 7",
    dueShort: "May 7",
  },
  {
    id: "d-rb-nb",
    title: "Morning miles — hero",
    brand: LOGOS.new_balance,
    university: LOGOS.west_virginia,
    athleteInitials: "RB",
    athleteName: "Riley Brown",
    campaignId: "c-6",
    amount: 1800,
    amountFormatted: money(1800),
    stage: "Recording",
    progress: 35,
    due: "Thu, May 9",
    dueShort: "May 9",
  },
  {
    id: "d-em-nb",
    title: "Morning miles — supporting",
    brand: LOGOS.new_balance,
    university: LOGOS.west_virginia,
    athleteInitials: "EM",
    athleteName: "Emma Meadows",
    campaignId: "c-6",
    amount: 1080,
    amountFormatted: money(1080),
    stage: "Live",
    progress: 52,
    due: "Thu, May 9",
    dueShort: "May 9",
  },
  {
    id: "d-ps-asics",
    title: "Sunrise sprints — desert hero",
    brand: LOGOS.asics,
    university: LOGOS.asu,
    athleteInitials: "PS",
    athleteName: "Priya Shah",
    campaignId: "c-7",
    amount: 1650,
    amountFormatted: money(1650),
    stage: "Matching",
    progress: 12,
    due: "Fri, May 10",
    dueShort: "May 10",
  },
];

export const DEALS_BY_ID: Record<string, Deal> = DEALS.reduce(
  (acc, d) => {
    acc[d.id] = d;
    return acc;
  },
  {} as Record<string, Deal>,
);

export const DEALS_BY_CAMPAIGN: Record<string, Deal[]> = CAMPAIGNS.reduce(
  (acc, c) => {
    acc[c.id] = DEALS.filter((d) => d.campaignId === c.id);
    return acc;
  },
  {} as Record<string, Deal[]>,
);

export const APPROVALS: Approval[] = [
  {
    id: "a-mj-nike",
    dealId: "d-mj-nike",
    athleteInitials: "MJ",
    athleteName: "Marcus Jenkins",
    brand: LOGOS.nike,
    university: LOGOS.colorado,
    title: "First pair story — hero spot",
    submittedAgo: "20m",
    tone: "urgent",
  },
  {
    id: "a-kw-adidas",
    dealId: "d-kw-adidas",
    athleteInitials: "KW",
    athleteName: "Kai Williams",
    brand: LOGOS.adidas,
    university: LOGOS.colorado,
    title: "Locker room reveal — supporting cut",
    submittedAgo: "2h",
    tone: "standard",
  },
  {
    id: "a-tn-adidas",
    dealId: "d-tn-adidas",
    athleteInitials: "TN",
    athleteName: "Tori Nakamura",
    brand: LOGOS.adidas,
    university: LOGOS.colorado,
    title: "Game day fit check — final",
    submittedAgo: "6h",
    tone: "routine",
  },
  {
    id: "a-lv-fila",
    dealId: "d-lv-fila",
    athleteInitials: "LV",
    athleteName: "Luca Venturi",
    brand: LOGOS.fila,
    university: LOGOS.harvard,
    title: "Heritage hours — editorial cut",
    submittedAgo: "3h",
    tone: "standard",
  },
  {
    id: "a-rb-nb",
    dealId: "d-rb-nb",
    athleteInitials: "RB",
    athleteName: "Riley Brown",
    brand: LOGOS.new_balance,
    university: LOGOS.west_virginia,
    title: "Morning miles — 45s hero",
    submittedAgo: "5h",
    tone: "routine",
  },
];

export function athleteFor(initials: string): AthleteData | undefined {
  return ATHLETES_BY_INITIALS[initials as keyof typeof ATHLETES_BY_INITIALS];
}
