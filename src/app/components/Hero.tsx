import Image from "next/image";
import { SocialIcon } from "./ui/SocialIcon";

export const Hero = () => {
  return (
    <header className="min-h-[90vh] flex items-center px-6 md:px-12 py-16">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-12 items-center">
        <div className="md:col-span-3 text-center md:text-left">
          <p className="text-sm uppercase tracking-widest text-[var(--color-accent)] mb-3 font-medium animate-fade-down animate-once">
            Portafolio
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-[var(--color-fg)] leading-tight animate-fade-down animate-once">
            Iván Henríquez
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-[var(--color-fg-muted)] mt-3 animate-fade-up animate-once animate-delay-300">
            Senior Software Developer
          </h2>

          <div className="flex justify-center md:justify-start gap-4 mt-6 animate-fade-up animate-once animate-delay-500">
            <SocialIcon
              network="github"
              href="http://github.com/IvanHenriquez96"
              size="md"
            />
            <SocialIcon
              network="linkedin"
              href="https://www.linkedin.com/in/ihenriquez96"
              size="md"
            />
          </div>

          <p className="text-xl md:text-2xl text-[var(--color-fg)] mt-8 leading-snug animate-fade-up animate-once animate-delay-700">
            Hoy en día puedes construir de todo con IA,
            <br className="hidden md:inline" />{" "}
            <span className="text-[var(--color-accent)]">
              ¿pero realmente sabes cómo funciona?
            </span>
          </p>

          <p className="text-base text-[var(--color-fg-muted)] mt-4 leading-relaxed animate-fade-up animate-once animate-delay-1000">
            Te invito a recorrer el sitio:
            <br className="hidden md:inline" />{" "}
            acá muestro mis proyectos y lo que voy aprendiendo.
          </p>
        </div>

        <div className="md:col-span-2 flex justify-center animate-fade animate-once animate-delay-500">
          <div className="relative w-56 h-56 md:w-72 md:h-72">
            <div
              className="absolute inset-0 rounded-full bg-[var(--color-accent-deep)] opacity-15 blur-2xl"
              aria-hidden
            />
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/perfil.png"
                alt="Iván Henríquez"
                width={512}
                height={512}
                priority
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
