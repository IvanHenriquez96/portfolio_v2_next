import { Section } from "./ui/Section";

export const SeccionMotivaciones = () => {
  return (
    <Section
      id="mi-enfoque"
      eyebrow="Cómo trabajo"
      title="Mi enfoque"
      tone="muted"
      align="center"
    >
      <div className="max-w-4xl mx-auto space-y-6 text-[var(--color-fg-muted)] leading-relaxed text-lg">
        <p>
          Al construir proyectos, mi foco está en la{" "}
          <strong className="text-[var(--color-fg)] font-semibold">calidad</strong>,
          la{" "}
          <strong className="text-[var(--color-fg)] font-semibold">
            escalabilidad
          </strong>{" "}
          y la{" "}
          <strong className="text-[var(--color-fg)] font-semibold">
            prevención de errores
          </strong>
          . Me encanta conversar sobre ideas innovadoras, pero también aterrizarlas —
          soñar y saber medir son, para mí, la combinación perfecta para llevar nuevos
          proyectos a la vida.
        </p>
        <p>
          Tengo un punto de vista muy pedagógico: me gusta enseñar lo que sé y
          aprender del resto.{" "}
          <strong className="text-[var(--color-fg)] font-semibold">
            El conocimiento es para compartirlo.
          </strong>{" "}
          Por eso en este portafolio te muestro lo que sé y cómo funciona, de la
          manera más sencilla posible, para quien le pueda servir.
        </p>
      </div>
    </Section>
  );
};
