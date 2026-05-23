import Image from "next/image";
import { TechBadge } from "./TechBadge";

export interface Project {
  nombre: string;
  descripcion: string;
  tecnologias: string[];
  url_img: string;
  url_sitio: string;
  url_repo: string;
}

const ArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

export const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="group flex items-start gap-5 p-6 rounded-[var(--radius-lg)] bg-[var(--color-bg-elevated)] border border-[var(--color-border-subtle)] transition-all duration-[var(--duration-normal)] hover:border-[var(--color-accent-deep)] hover:bg-[var(--color-bg-highlight)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]">
      <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center bg-[var(--color-bg)] rounded-[var(--radius-md)] border border-[var(--color-border-subtle)]">
        <Image
          src={project.url_img}
          width={56}
          height={56}
          alt={project.nombre}
          className="object-contain w-10 h-10"
        />
      </div>

      <div className="flex-grow min-w-0">
        <h3 className="text-base font-semibold text-[var(--color-fg)] mb-1 transition-colors group-hover:text-[var(--color-accent)]">
          {project.nombre}
        </h3>
        <p className="text-sm text-[var(--color-fg-muted)] leading-relaxed mb-3">
          {project.descripcion}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tecnologias.map((t) => (
            <TechBadge key={t} name={t} />
          ))}
        </div>
      </div>

      <div className="flex-shrink-0 flex flex-col gap-2 text-sm">
        <a
          href={project.url_sitio}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
        >
          Visitar <ArrowIcon />
        </a>
        <a
          href={project.url_repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--color-fg-muted)] hover:text-[var(--color-accent)] transition-colors"
        >
          Código <ArrowIcon />
        </a>
      </div>
    </article>
  );
};
