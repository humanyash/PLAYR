import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Briefcase, GraduationCap, User, Check } from "lucide-react";
import AuthLayout from "./AuthLayout";
import type { OnboardingKey } from "@/components/shell/OnboardingContext";

type Role = OnboardingKey;

const ROLES: { id: Role; label: string; accent: string; Icon: typeof Briefcase }[] = [
  { id: "sponsor", label: "Sponsor", accent: "#F43F5E", Icon: Briefcase },
  { id: "university", label: "University", accent: "#A78BFA", Icon: GraduationCap },
  { id: "athlete", label: "Athlete", accent: "#F97316", Icon: User },
];

function markOnboarded(role: Role) {
  try {
    window.localStorage.setItem(`playr_onboarded_${role}`, "true");
  } catch {
    // ignore
  }
}

export default function Signin() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("sponsor");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    markOnboarded(role);
    navigate(`/${role}`);
  };

  return (
    <AuthLayout>
      <div className="mb-6 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10.5px] uppercase tracking-[0.18em] text-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          Welcome back
        </div>
        <h1 className="mt-3 text-[28px] font-semibold tracking-tight">
          Sign in to <span className="font-serif italic gradient-text">PLAYR</span>
        </h1>
        <p className="mt-2 text-[13.5px] text-text-secondary">
          Pick the workspace you want to open and drop right in.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="relative rounded-2xl border border-white/10 bg-ink-800/60 backdrop-blur-2xl p-6 md:p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]"
      >
        <div>
          <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted mb-2.5">
            Workspace
          </div>
          <div className="grid grid-cols-3 gap-2">
            {ROLES.map((r) => {
              const selected = role === r.id;
              const Icon = r.Icon;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`relative flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-all ${
                    selected
                      ? "border-transparent bg-gradient-brand-soft"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                  style={
                    selected ? { boxShadow: `inset 0 0 0 1px ${r.accent}66` } : undefined
                  }
                >
                  <span
                    className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03]"
                    style={selected ? { color: r.accent } : undefined}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[12px] text-text-primary">{r.label}</span>
                  {selected && (
                    <span
                      className="absolute top-1.5 right-1.5 grid h-3.5 w-3.5 place-items-center rounded-full"
                      style={{ background: r.accent }}
                    >
                      <Check className="h-2.5 w-2.5 text-ink-950" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-4">
          <TextField
            label="Email"
            type="email"
            required
            placeholder="you@company.com"
            value={email}
            onChange={setEmail}
          />
          <TextField
            label="Password"
            type="password"
            required
            placeholder="••••••••"
            value={password}
            onChange={setPassword}
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-[11.5px]">
          <label className="inline-flex items-center gap-1.5 text-text-muted">
            <input type="checkbox" className="h-3 w-3 rounded border-white/20 bg-white/5" />
            Remember me
          </label>
          <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="mt-6 group relative w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-[13.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow overflow-hidden"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out"
          />
          <span className="relative z-10">Open dashboard</span>
          <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>

        <div className="mt-4 text-center text-[12px] text-text-muted">
          New to PLAYR?{" "}
          <Link to="/signup" className="text-text-secondary hover:text-text-primary transition-colors">
            Create an account
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.15em] text-text-muted mb-1.5">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[13.5px] text-text-primary placeholder:text-text-faint focus:border-coral-500/50 focus:outline-none focus:ring-2 focus:ring-coral-500/25 transition-colors"
      />
    </label>
  );
}
