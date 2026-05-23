import { Section } from "./ui/Section";

export const SeccionPresentacion = () => {
  return (
    <Section id="presentacion" eyebrow="Quién soy" title="¡Hola!" align="center">
      <div className="max-w-4xl mx-auto space-y-6 text-[var(--color-fg-muted)] leading-relaxed text-lg">
        <p>
          Soy{" "}
          <strong className="text-[var(--color-fg)] font-semibold">
            Iván Henríquez
          </strong>
          , Desarrollador de Software con más de 8 años de experiencia. He trabajado
          con muchas tecnologías a lo largo de estos años, y nunca dejo de aprender
          cosas nuevas — es algo que realmente disfruto.
        </p>
        <p>
          <strong className="text-[var(--color-fg)] font-semibold">
            ¿Uso IA en el día a día?
          </strong>{" "}
          Sí, la uso para potenciar mis capacidades y mi trabajo. Pero mi motivación
          principal sigue siendo entender cómo funcionan las cosas por dentro, y eso
          es algo que no va a desaparecer.
        </p>
      </div>
    </Section>
  );
};
