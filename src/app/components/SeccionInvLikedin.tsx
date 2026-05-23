import { Section } from "./ui/Section";
import { SocialIcon } from "./ui/SocialIcon";

export const SeccionInvLikedin = () => {
  return (
    <Section id="hablamos" eyebrow="Contacto" title="¿Hablamos?" tone="muted" align="center">
      <p className="text-[var(--color-fg-muted)] text-lg leading-relaxed text-center max-w-4xl mx-auto mb-10">
        Si te interesa lo que ves, o quieres conversar sobre proyectos, ideas u
        oportunidades — me puedes encontrar en LinkedIn.
      </p>
      <div className="flex justify-center">
        <SocialIcon
          network="linkedin"
          href="https://www.linkedin.com/in/ihenriquez96"
          size="lg"
        />
      </div>
    </Section>
  );
};
