import coloradoLogo from "@/assets/logos/colorado.svg";
import asuLogo from "@/assets/logos/asu.svg";
import harvardLogo from "@/assets/logos/Harvard_Crimson_logo_2020.svg";
import westVirginiaLogo from "@/assets/logos/20150608194834!West_Virginia_Mountaineers_logo.svg";
import adamsStateLogo from "@/assets/logos/Adams_State_Grizzlies_ASU_logo.svg";

import nikeLogo from "@/assets/logos/nike.svg";
import adidasLogo from "@/assets/logos/adidas.svg";
import pumaLogo from "@/assets/logos/puma.svg";
import asicsLogo from "@/assets/logos/Asics-Logo.wine.svg";
import converseLogo from "@/assets/logos/Converse_(shoe_company)-Logo.wine.svg";
import filaLogo from "@/assets/logos/Fila_(company)-Logo.wine.svg";
import newBalanceLogo from "@/assets/logos/New_Balance-Logo.wine.svg";
import yonexLogo from "@/assets/logos/Yonex-Logo.wine.svg";

export type LogoType = "university" | "brand";

export interface Logo {
  id: string;
  name: string;
  shortName: string;
  type: LogoType;
  src: string;
  accent: string;
  accentSoft: string;
  /** Optional multiplier applied to rendered height. adidas reads small
   * at a given height vs. Nike/Puma, so it gets 1.35. */
  renderScale?: number;
  needsInvert?: boolean;
}

export type LogoKey =
  | "colorado"
  | "asu"
  | "harvard"
  | "west_virginia"
  | "adams_state"
  | "nike"
  | "adidas"
  | "puma"
  | "asics"
  | "converse"
  | "fila"
  | "new_balance"
  | "yonex";

export const LOGOS: Record<LogoKey, Logo> = {
  colorado: {
    id: "colorado",
    name: "University of Colorado Boulder",
    shortName: "Colorado",
    type: "university",
    src: coloradoLogo,
    accent: "#CFB87C",
    accentSoft: "#3a2e12",
  },
  asu: {
    id: "asu",
    name: "Arizona State University",
    shortName: "ASU",
    type: "university",
    src: asuLogo,
    accent: "#FFC627",
    accentSoft: "#8C1D40",
  },
  harvard: {
    id: "harvard",
    name: "Harvard University",
    shortName: "Harvard",
    type: "university",
    src: harvardLogo,
    accent: "#A51C30",
    accentSoft: "#3b0b14",
  },
  west_virginia: {
    id: "west_virginia",
    name: "West Virginia University",
    shortName: "West Virginia",
    type: "university",
    src: westVirginiaLogo,
    accent: "#EAAA00",
    accentSoft: "#002855",
  },
  adams_state: {
    id: "adams_state",
    name: "Adams State Grizzlies",
    shortName: "Adams State",
    type: "university",
    src: adamsStateLogo,
    accent: "#3C8A2E",
    accentSoft: "#13320D",
  },

  nike: {
    id: "nike",
    name: "Nike",
    shortName: "Nike",
    type: "brand",
    src: nikeLogo,
    accent: "#F5F3FF",
    accentSoft: "#1a1a1a",
    needsInvert: true,
  },
  adidas: {
    id: "adidas",
    name: "adidas",
    shortName: "adidas",
    type: "brand",
    src: adidasLogo,
    accent: "#F5F3FF",
    accentSoft: "#1a1a1a",
    needsInvert: true,
    renderScale: 1.35,
  },
  puma: {
    id: "puma",
    name: "PUMA",
    shortName: "Puma",
    type: "brand",
    src: pumaLogo,
    accent: "#F5F3FF",
    accentSoft: "#1a1a1a",
    needsInvert: true,
  },
  asics: {
    id: "asics",
    name: "ASICS",
    shortName: "Asics",
    type: "brand",
    src: asicsLogo,
    accent: "#F5F3FF",
    accentSoft: "#0B1F78",
    needsInvert: true,
  },
  converse: {
    id: "converse",
    name: "Converse",
    shortName: "Converse",
    type: "brand",
    src: converseLogo,
    accent: "#F5F3FF",
    accentSoft: "#101820",
    needsInvert: true,
  },
  fila: {
    id: "fila",
    name: "FILA",
    shortName: "Fila",
    type: "brand",
    src: filaLogo,
    accent: "#F5F3FF",
    accentSoft: "#002F6C",
    needsInvert: true,
  },
  new_balance: {
    id: "new_balance",
    name: "New Balance",
    shortName: "New Balance",
    type: "brand",
    src: newBalanceLogo,
    accent: "#CF102D",
    accentSoft: "#1a1a1a",
  },
  yonex: {
    id: "yonex",
    name: "Yonex",
    shortName: "Yonex",
    type: "brand",
    src: yonexLogo,
    accent: "#0A6E3A",
    accentSoft: "#003920",
  },
};

export const UNIVERSITIES: Logo[] = [
  LOGOS.colorado,
  LOGOS.asu,
  LOGOS.harvard,
  LOGOS.west_virginia,
  LOGOS.adams_state,
];

export const BRANDS: Logo[] = [
  LOGOS.nike,
  LOGOS.adidas,
  LOGOS.puma,
  LOGOS.asics,
  LOGOS.new_balance,
  LOGOS.converse,
  LOGOS.fila,
  LOGOS.yonex,
];

export const ALL_LOGOS: Logo[] = [...UNIVERSITIES, ...BRANDS];
