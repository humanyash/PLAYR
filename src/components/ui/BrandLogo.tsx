import type { Logo } from "@/lib/logos";

interface BrandLogoProps {
  logo: Logo;
  className?: string;
  mono?: boolean;
  height?: number;
}

export default function BrandLogo({ logo, className = "", mono = true, height = 28 }: BrandLogoProps) {
  const invert = mono && logo.needsInvert;
  const effectiveHeight = Math.round(height * (logo.renderScale ?? 1));
  return (
    <img
      src={logo.src}
      alt={logo.name}
      loading="lazy"
      draggable={false}
      style={{ height: effectiveHeight, width: "auto" }}
      className={`select-none ${invert ? "dark:invert dark:brightness-0" : ""} ${
        mono ? "opacity-80" : "opacity-100"
      } ${className}`}
    />
  );
}
