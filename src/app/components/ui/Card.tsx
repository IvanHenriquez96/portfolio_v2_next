import { ReactNode, ElementType } from "react";

interface CardProps {
  children: ReactNode;
  padding?: "sm" | "md" | "lg";
  interactive?: boolean;
  as?: ElementType;
  className?: string;
}

const paddingMap = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export const Card = ({
  children,
  padding = "md",
  interactive = false,
  as: Tag = "div",
  className = "",
}: CardProps) => {
  const base =
    "bg-[var(--color-bg-elevated)] border border-[var(--color-border-subtle)] rounded-[var(--radius-lg)] shadow-[var(--shadow-md)]";
  const interactiveStyles = interactive
    ? "transition-all duration-[var(--duration-normal)] hover:bg-[var(--color-bg-highlight)] hover:border-[var(--color-accent-deep)] hover:shadow-[var(--shadow-lg)] hover:-translate-y-1"
    : "";

  return (
    <Tag className={`${base} ${paddingMap[padding]} ${interactiveStyles} ${className}`}>
      {children}
    </Tag>
  );
};
