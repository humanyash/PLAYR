import {
  LayoutDashboard,
  Users,
  Shield,
  AlertTriangle,
  FileCheck,
  BookOpen,
  Activity,
  Settings2,
} from "lucide-react";
import ShellLayout from "@/components/shell/ShellLayout";
import { LOGOS } from "@/lib/logos";

export default function UniversityLayout() {
  return (
    <ShellLayout
      role="university"
      accent="#A78BFA"
      roleLabel="Athletics · NIL office"
      switcherLabel="Colorado Buffaloes"
      activeLogo={LOGOS.colorado}
      notificationCount={3}
      onboardingKey="university"
      onboardingHome="/university"
      workspaces={[
        { label: "ASU Sun Devils", subtitle: "Athletics · NIL office", logo: LOGOS.asu, to: "/university" },
        { label: "Nike NIL", subtitle: "Sponsor workspace", logo: LOGOS.nike, to: "/sponsor" },
      ]}
      sidebar={[
        {
          items: [
            { label: "Command Center", icon: <LayoutDashboard className="h-4 w-4" />, to: "/university", end: true },
            { label: "Roster", icon: <Users className="h-4 w-4" />, to: "/university/roster", badgeDemo: "47" },
            { label: "Active deals", icon: <Activity className="h-4 w-4" />, to: "/university/deals", badgeDemo: "37" },
            { label: "Flagged", icon: <AlertTriangle className="h-4 w-4" />, to: "/university/flagged", badgeDemo: "2" },
            { label: "Approvals", icon: <FileCheck className="h-4 w-4" />, to: "/university/approvals", badgeDemo: "5" },
          ],
        },
        {
          title: "Policy",
          items: [
            { label: "Compliance rules", icon: <Shield className="h-4 w-4" />, to: "/university/compliance" },
            { label: "NIL playbook", icon: <BookOpen className="h-4 w-4" />, to: "/university/playbook" },
            { label: "Settings", icon: <Settings2 className="h-4 w-4" />, to: "/university/settings" },
          ],
        },
      ]}
    />
  );
}
