import { useState } from "react";
import {
  LayoutDashboard,
  Megaphone,
  Users,
  CheckCircle2,
  Wallet,
  BarChart3,
  BookOpen,
  Compass,
  Settings2,
} from "lucide-react";
import ShellLayout from "@/components/shell/ShellLayout";
import { LOGOS, type Logo } from "@/lib/logos";

type BrandKey = "nike" | "adidas" | "puma";

const BRAND_CONFIG: Record<BrandKey, { label: string; logo: Logo }> = {
  nike: { label: "Nike NIL", logo: LOGOS.nike },
  adidas: { label: "adidas NIL", logo: LOGOS.adidas },
  puma: { label: "Puma NIL", logo: LOGOS.puma },
};

export default function SponsorLayout() {
  const [brand, setBrand] = useState<BrandKey>("nike");
  const { label, logo } = BRAND_CONFIG[brand];

  const otherBrands = (["nike", "adidas", "puma"] as BrandKey[]).filter(
    (b) => b !== brand
  );

  return (
    <ShellLayout
      role="sponsor"
      accent="#F43F5E"
      roleLabel="Sponsor workspace"
      switcherLabel={label}
      activeLogo={logo}
      notificationCount={2}
      onboardingKey="sponsor"
      onboardingHome="/sponsor"
      workspaces={otherBrands.map((b) => ({
        label: BRAND_CONFIG[b].label,
        subtitle: "Sponsor workspace",
        logo: BRAND_CONFIG[b].logo,
        onClick: () => setBrand(b),
      }))}
      sidebar={[
        {
          items: [
            { label: "Overview", icon: <LayoutDashboard className="h-4 w-4" />, to: "/sponsor", end: true },
            { label: "Campaigns", icon: <Megaphone className="h-4 w-4" />, to: "/sponsor/campaigns", badgeDemo: "3" },
            { label: "Discover", icon: <Compass className="h-4 w-4" />, to: "/sponsor/discover" },
            { label: "Roster", icon: <Users className="h-4 w-4" />, to: "/sponsor/roster" },
            { label: "Approvals", icon: <CheckCircle2 className="h-4 w-4" />, to: "/sponsor/approvals", badgeDemo: "2" },
            { label: "Payments", icon: <Wallet className="h-4 w-4" />, to: "/sponsor/payments" },
            { label: "Analytics", icon: <BarChart3 className="h-4 w-4" />, to: "/sponsor/analytics" },
          ],
        },
        {
          title: "Workspace",
          items: [
            { label: "Brand kit", icon: <BookOpen className="h-4 w-4" />, to: "/sponsor/brand-kit" },
            { label: "Settings", icon: <Settings2 className="h-4 w-4" />, to: "/sponsor/settings" },
          ],
        },
      ]}
    />
  );
}
