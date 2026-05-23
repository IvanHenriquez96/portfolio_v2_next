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
  // Duplicamos el array para loop seamless: el track tiene 2 sets,
  // la animacion mueve -50% (un set entero) y vuelve a empezar.
  const looped = [...techs, ...techs];

  return (
    <section
      aria-label="Tecnologías con las que trabajo"
      className="bg-[var(--color-bg-elevated)] border-y border-[var(--color-border-subtle)] overflow-hidden py-6"
    >
      <div className="flex gap-16 w-max animate-marquee">
        {looped.map((t, i) => (
          <div
            key={i}
            className="flex items-center justify-center h-[50px] flex-shrink-0"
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
