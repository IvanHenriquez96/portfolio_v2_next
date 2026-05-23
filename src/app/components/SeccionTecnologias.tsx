import Image from "next/image";

const techs = [
  { name: "TypeScript", logo: "/ts_logo.png", w: 50 },
  { name: "NestJS", logo: "/nestjs_logo.png", w: 50 },
  { name: "Node.js", logo: "/node_logo.png", w: 50 },
  { name: "React", logo: "/react_logo.svg", w: 50 },
  { name: "PostgreSQL", logo: "/postgresql_logo.png", w: 50 },
  { name: "MongoDB", logo: "/mongo_logo.png", w: 50 },
  { name: "AWS", logo: "/aws_logo.png", w: 110 },
  { name: "Docker", logo: "/docker_logo.png", w: 90 },
];

export const SeccionTecnologias = () => {
  // Triplicamos el array para loop seamless en viewports anchos:
  // el track tiene 3 sets, la animacion mueve -33.333% (un set entero
  // de 3) y vuelve. Asi siempre hay al menos 2 sets cubriendo el
  // viewport — sin huecos vacios al final del loop.
  const looped = [...techs, ...techs, ...techs];

  return (
    <section
      aria-label="Tecnologías con las que trabajo"
      className="bg-[var(--color-bg-elevated)] border-y border-[var(--color-border-subtle)] overflow-hidden py-6"
    >
      <div className="flex w-max animate-marquee">
        {looped.map((t, i) => (
          <div
            key={i}
            className="flex items-center justify-center h-[50px] flex-shrink-0 mr-16"
            aria-hidden={i >= techs.length}
          >
            <Image
              src={t.logo}
              width={t.w}
              height={50}
              alt={t.name}
              style={{ height: 50, width: "auto" }}
              priority={i < techs.length}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
