import { ReactNode, ElementType } from "react";

interface SectionProps {
  id?: string;
  title?: string;
  eyebrow?: string;
  tone?: "default" | "muted";
  as?: ElementType;
  align?: "left" | "center";
  children: ReactNode;
  className?: string;
}

export const Section = ({
  id,
  title,
  eyebrow,
  tone = "default",
  as: Tag = "section",
  align = "center",
  children,
  className = "",
}: SectionProps) => {
  const bg = tone === "muted" ? "bg-[var(--color-bg-elevated)]" : "";
  const titleAlign = align === "center" ? "text-center" : "text-left";

  return (
    <Tag
      id={id}
      aria-labelledby={title && id ? `${id}-title` : undefined}
      className={`py-20 md:py-28 px-6 md:px-12 ${bg} ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {(eyebrow || title) && (
          <header className={`mb-12 ${titleAlign}`}>
            {eyebrow && (
              <p className="text-sm uppercase tracking-widest text-[var(--color-accent)] mb-3 font-medium">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                id={id ? `${id}-title` : undefined}
                className="text-4xl md:text-5xl font-bold text-[var(--color-fg)]"
              >
                {title}
              </h2>
            )}
          </header>
        )}
        {children}
      </div>
    </Tag>
  );
};
