import {
  Home,
  Inbox,
  Video,
  Wallet,
  Calendar,
  User,
  ShieldCheck,
  Settings2,
} from "lucide-react";
import ShellLayout from "@/components/shell/ShellLayout";
import { LOGOS } from "@/lib/logos";

export default function AthleteLayout() {
  return (
    <ShellLayout
      role="athlete"
      accent="#F97316"
      roleLabel="Athlete · Colorado"
      switcherLabel="Marcus Jenkins"
      activeLogo={LOGOS.colorado}
      notificationCount={3}
      onboardingKey="athlete"
      onboardingHome="/athlete"
      sidebar={[
        {
          items: [
            { label: "Home", icon: <Home className="h-4 w-4" />, to: "/athlete", end: true },
            { label: "Opportunities", icon: <Inbox className="h-4 w-4" />, to: "/athlete/opportunities", badgeDemo: "3" },
            { label: "Active deals", icon: <Calendar className="h-4 w-4" />, to: "/athlete/deals", badgeDemo: "2" },
            { label: "Player Studio", icon: <Video className="h-4 w-4" />, to: "/athlete/studio" },
            { label: "Earnings", icon: <Wallet className="h-4 w-4" />, to: "/athlete/earnings" },
          ],
        },
        {
          title: "You",
          items: [
            { label: "Profile", icon: <User className="h-4 w-4" />, to: "/athlete/profile" },
            { label: "Safety & disclosures", icon: <ShieldCheck className="h-4 w-4" />, to: "/athlete/safety" },
            { label: "Settings", icon: <Settings2 className="h-4 w-4" />, to: "/athlete/settings" },
          ],
        },
      ]}
    />
  );
}
