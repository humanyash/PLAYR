import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a"; href: string };

type Props = ButtonProps | AnchorProps;

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

const variantStyles: Record<Variant, string> = {
  primary:
    "relative text-white bg-gradient-brand shadow-glow-sm hover:shadow-glow overflow-hidden",
  ghost:
    "text-text-primary bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl",
  outline:
    "text-text-primary border border-white/15 hover:border-white/30 hover:bg-white/5",
};

const GradientButton = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(
  ({ variant = "primary", size = "md", icon, iconRight, loading = false, children, className = "", ...rest }, ref) => {
    const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 ${sizeStyles[size]} ${variantStyles[variant]} ${loading ? "cursor-wait" : ""} ${className}`;

    const content = (
      <>
        {variant === "primary" && !loading && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out"
          />
        )}
        {loading ? (
          <>
            <Loader2 className="relative z-10 h-4 w-4 shrink-0 animate-spin" />
            <span className="relative z-10 opacity-70">Working…</span>
          </>
        ) : (
          <>
            {icon && <span className="relative z-10 shrink-0">{icon}</span>}
            <span className="relative z-10">{children}</span>
            {iconRight && (
              <span className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
                {iconRight}
              </span>
            )}
          </>
        )}
      </>
    );

    if ((rest as AnchorProps).as === "a") {
      const { as: _as, ...anchorRest } = rest as AnchorProps;
      void _as;
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          whileTap={{ scale: 0.97 }}
          className={classes}
          {...(anchorRest as React.ComponentProps<typeof motion.a>)}
        >
          {content}
        </motion.a>
      );
    }

    const { as: _asBtn, ...btnRest } = rest as ButtonProps;
    void _asBtn;
    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        whileTap={{ scale: 0.97 }}
        className={classes}
        {...(btnRest as React.ComponentProps<typeof motion.button>)}
      >
        {content}
      </motion.button>
    );
  }
);

GradientButton.displayName = "GradientButton";

export default GradientButton;
