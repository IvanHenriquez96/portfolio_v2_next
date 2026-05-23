interface TechBadgeProps {
  name: string;
  tone?: "default" | "accent";
}

export const TechBadge = ({ name, tone = "default" }: TechBadgeProps) => {
  const styles =
    tone === "accent"
      ? "bg-[var(--color-accent-bg)] text-[var(--color-accent)] border-[var(--color-accent-deep)]"
      : "bg-transparent text-[var(--color-fg-muted)] border-[var(--color-border-strong)]";
  return (
    <span
      className={`inline-block text-xs font-medium px-2.5 py-1 rounded-[var(--radius-sm)] border ${styles}`}
    >
      {name}
    </span>
  );
};
