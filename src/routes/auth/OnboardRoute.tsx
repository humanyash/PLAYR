import { useEffect } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import OnboardingFlow, { type OnboardingStep } from "@/components/shell/OnboardingFlow";
import {
  useOnboardingStatus,
  type OnboardingKey,
} from "@/components/shell/OnboardingContext";
import { LOGOS, type Logo } from "@/lib/logos";

import { SPONSOR_ONBOARDING_STEPS } from "../sponsor/onboarding/steps";
import { UNIVERSITY_ONBOARDING_STEPS } from "../university/onboarding/steps";
import { ATHLETE_ONBOARDING_STEPS } from "../athlete/onboarding/steps";

interface RoleConfig {
  role: string;
  subtitle: string;
  accent: string;
  logo?: Logo;
  steps: OnboardingStep[];
  home: string;
}

const ROLE_CONFIG: Record<OnboardingKey, RoleConfig> = {
  sponsor: {
    role: "Nike NIL",
    subtitle: "Sponsor workspace",
    accent: "#F43F5E",
    logo: LOGOS.nike,
    steps: SPONSOR_ONBOARDING_STEPS,
    home: "/sponsor",
  },
  university: {
    role: "University of Colorado",
    subtitle: "NIL compliance",
    accent: "#A78BFA",
    logo: LOGOS.colorado,
    steps: UNIVERSITY_ONBOARDING_STEPS,
    home: "/university",
  },
  athlete: {
    role: "Marcus Jenkins",
    subtitle: "Colorado · WR",
    accent: "#F97316",
    logo: LOGOS.colorado,
    steps: ATHLETE_ONBOARDING_STEPS,
    home: "/athlete",
  },
};

function isRoleKey(v: string | undefined): v is OnboardingKey {
  return v === "sponsor" || v === "university" || v === "athlete";
}

export default function OnboardRoute() {
  const { role } = useParams<{ role: string }>();
  const navigate = useNavigate();

  if (!isRoleKey(role)) {
    return <Navigate to="/signup" replace />;
  }

  return <OnboardRunner roleKey={role} onDone={(home) => navigate(home)} />;
}

function OnboardRunner({
  roleKey,
  onDone,
}: {
  roleKey: OnboardingKey;
  onDone: (home: string) => void;
}) {
  const config = ROLE_CONFIG[roleKey];
  const { complete } = useOnboardingStatus(roleKey);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [roleKey]);

  const finish = () => {
    complete();
    onDone(config.home);
  };

  return (
    <AuthLayout wide>
      <OnboardingFlow
        role={config.role}
        roleSubtitle={config.subtitle}
        accent={config.accent}
        logo={config.logo}
        steps={config.steps}
        onFinish={finish}
      />
    </AuthLayout>
  );
}
