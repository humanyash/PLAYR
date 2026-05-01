export const palette = {
  base: "#07060D",
  surface: "#0F0B1E",
  surfaceElevated: "#1A1233",
  fireDeep: "#991B1B",
  fireCore: "#DC2626",
  fireMid: "#F97316",
  fireBright: "#FBBF24",
  coral: "#F43F5E",
  orange: "#F97316",
  gold: "#FBBF24",
  textPrimary: "#F5F3FF",
  textSecondary: "#A8A1C7",
  textMuted: "#6B6686",
} as const;

export const gradients = {
  brand:
    "linear-gradient(135deg, #991B1B 0%, #DC2626 30%, #F97316 65%, #FBBF24 100%)",
  brandSoft:
    "linear-gradient(135deg, rgba(153,27,27,0.35) 0%, rgba(220,38,38,0.3) 30%, rgba(249,115,22,0.3) 65%, rgba(251,191,36,0.35) 100%)",
} as const;

export const motionEasing = [0.22, 1, 0.36, 1] as const;
