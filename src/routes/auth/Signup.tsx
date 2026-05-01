import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Briefcase, GraduationCap, User, Check } from "lucide-react";
import AuthLayout from "./AuthLayout";

type Role = "sponsor" | "university" | "athlete";

const ROLES: { id: Role; label: string; sub: string; Icon: typeof Briefcase; accent: string }[] = [
  {
    id: "sponsor",
    label: "Sponsor",
    sub: "Brand or agency running NIL campaigns.",
    Icon: Briefcase,
    accent: "#F43F5E",
  },
  {
    id: "university",
    label: "University",
    sub: "Compliance, athletics, or NIL collective.",
    Icon: GraduationCap,
    accent: "#A78BFA",
  },
  {
    id: "athlete",
    label: "Athlete",
    sub: "Student-athlete with NIL eligibility.",
    Icon: User,
    accent: "#F97316",
  },
];

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("sponsor");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState("United States");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/onboard/${role}`);
  };

  return (
    <AuthLayout>
      <div className="mb-6 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10.5px] uppercase tracking-[0.18em] text-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-coral-500" />
          Create your workspace
        </div>
        <h1 className="mt-3 text-[28px] font-semibold tracking-tight">
          Start on <span className="font-serif italic gradient-text">PLAYR</span>
        </h1>
        <p className="mt-2 text-[13.5px] text-text-secondary">
          Pick your role — we'll tailor onboarding and drop you into the right workspace.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="relative rounded-2xl border border-white/10 bg-ink-800/60 backdrop-blur-2xl p-6 md:p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]"
      >
        <div>
          <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted mb-2.5">
            I'm signing up as
          </div>
          <div className="grid gap-2">
            {ROLES.map((r) => {
              const selected = role === r.id;
              const Icon = r.Icon;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`group relative flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                    selected
                      ? "border-transparent bg-gradient-brand-soft"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                  style={
                    selected
                      ? { boxShadow: `inset 0 0 0 1px ${r.accent}66, 0 10px 24px -16px ${r.accent}66` }
                      : undefined
                  }
                >
                  <span
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03]"
                    style={selected ? { color: r.accent } : undefined}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[13.5px] text-text-primary">{r.label}</span>
                    <span className="block text-[11.5px] text-text-muted">{r.sub}</span>
                  </span>
                  <span
                    className={`grid h-4 w-4 place-items-center rounded-full border transition-colors ${
                      selected ? "" : "border-white/20"
                    }`}
                    style={selected ? { background: r.accent, borderColor: r.accent } : undefined}
                  >
                    {selected && <Check className="h-2.5 w-2.5 text-ink-950" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-4">
          <TextField
            label="Work email"
            type="email"
            required
            placeholder="you@company.com"
            value={email}
            onChange={setEmail}
          />
          <TextField
            label="Full name"
            required
            placeholder="Your name"
            value={fullName}
            onChange={setFullName}
          />
          <SelectField
            label="Country"
            value={country}
            onChange={setCountry}
            options={["United States", "Canada", "United Kingdom", "Australia", "Other"]}
          />
        </div>

        <button
          type="submit"
          className="mt-6 group relative w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-[13.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow overflow-hidden"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out"
          />
          <span className="relative z-10">Create account</span>
          <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>

        <div className="mt-4 text-center text-[12px] text-text-muted">
          Already have an account?{" "}
          <Link to="/signin" className="text-text-secondary hover:text-text-primary transition-colors">
            Sign in
          </Link>
        </div>
      </form>

      <div className="mt-5 text-center text-[11px] text-text-muted">
        By creating an account you agree to our{" "}
        <Link to="/legal/terms" className="text-text-secondary hover:text-text-primary transition-colors">
          Terms
        </Link>{" "}
        and{" "}
        <Link to="/legal/privacy" className="text-text-secondary hover:text-text-primary transition-colors">
          Privacy policy
        </Link>
        .
      </div>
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

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.15em] text-text-muted mb-1.5">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[13.5px] text-text-primary focus:border-coral-500/50 focus:outline-none focus:ring-2 focus:ring-coral-500/25 transition-colors"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-ink-900 text-text-primary">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
