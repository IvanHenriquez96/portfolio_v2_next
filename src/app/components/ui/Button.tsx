import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  iconRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

interface AsButton extends BaseProps {
  as?: "button";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

interface AsAnchor extends BaseProps {
  as: "a";
  href: string;
  target?: string;
  rel?: string;
}

type ButtonProps = AsButton | AsAnchor;

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[var(--color-accent)] text-[var(--color-bg)] hover:bg-[var(--color-accent-hover)] hover:shadow-[var(--shadow-glow-accent)]",
  secondary:
    "bg-transparent text-[var(--color-fg)] border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
  ghost:
    "bg-transparent text-[var(--color-accent)] hover:bg-[var(--color-accent-bg)]",
};

const sizeStyles: Record<Size, string> = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-base px-5 py-2.5 gap-2",
  lg: "text-lg px-6 py-3 gap-2.5",
};

export const Button = (props: ButtonProps) => {
  const {
    variant = "primary",
    size = "md",
    iconRight,
    children,
    className = "",
  } = props;

  const base =
    "inline-flex items-center justify-center font-medium rounded-[var(--radius-md)] transition-all duration-[var(--duration-normal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]";

  const classes = `${base} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (props.as === "a") {
    return (
      <a
        className={classes}
        href={props.href}
        target={props.target}
        rel={props.rel}
      >
        {children}
        {iconRight && <span aria-hidden>{iconRight}</span>}
      </a>
    );
  }

  return (
    <button
      className={classes}
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {children}
      {iconRight && <span aria-hidden>{iconRight}</span>}
    </button>
  );
};
