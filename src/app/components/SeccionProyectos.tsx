import { Section } from "./ui/Section";
import { ProjectCard, Project } from "./ui/ProjectCard";

// Cambiar a true cuando haya un proyecto real para mostrar en "Lo que viene".
// Por ahora oculto: no hay contenido y no queremos dar spoiler.
const MOSTRAR_LO_QUE_VIENE = false;

const trayectoria: Project[] = [
  {
    nombre: "TO DO APP",
    descripcion: "El legendario TO DO APP para probar las acciones CRUD.",
    tecnologias: ["React"],
    url_img: "/proyecto1_logo.png",
    url_sitio: "https://naughty-volhard-5322c3.netlify.app/",
    url_repo: "https://github.com/IvanHenriquez96/AplicacionCrudTareasReactJS",
  },
  {
    nombre: "App Paraderos · API RedBus",
    descripcion: "¿Quieres saber en cuántos minutos llega la micro?",
    tecnologias: ["React"],
    url_img: "/proyecto2_logo.png",
    url_sitio:
      "https://6268954ed7009d26ee037fdf--gorgeous-blancmange-9e86f6.netlify.app",
    url_repo: "https://github.com/IvanHenriquez96/2022_transporte_app",
  },
  {
    nombre: "Piedra, papel o tijeras",
    descripcion: "Desafía a la CPU y obtén los logros secretos.",
    tecnologias: ["Vanilla JS"],
    url_img: "/proyecto3_logo.png",
    url_sitio: "https://ihenriquez-piedrapapeltijeras.netlify.app/",
    url_repo: "https://github.com/IvanHenriquez96/piedraPapelTijerasJSVanilla",
  },
  {
    nombre: "Portal de adopción",
    descripcion:
      "Encuentra mascotas para adoptar de distintas fundaciones, en un solo lugar.",
    tecnologias: ["React", "Firebase"],
    url_img: "/proyecto4_logo.png",
    url_sitio: "https://ihenriquez-adoptappcl.netlify.app/",
    url_repo: "https://github.com/IvanHenriquez96/AdoptappCL",
  },
  {
    nombre: "Punto de venta · Cine",
    descripcion:
      "E-commerce con selector de asientos dinámico y carrito de tickets.",
    tecnologias: ["React", "Redux"],
    url_img: "/proyecto5_logo.png",
    url_sitio: "https://ihenriquez-app-cine.netlify.app",
    url_repo: "https://github.com/IvanHenriquez96/punto-venta-cine",
  },
  {
    nombre: "Retro Pokedex",
    descripcion: "Pokedex con estilo retro, para los más nostálgicos.",
    tecnologias: ["React"],
    url_img: "/proyecto6_logo.jpg",
    url_sitio: "https://ihenriquez-pokedex.netlify.app/",
    url_repo: "https://github.com/IvanHenriquez96/pokedex",
  },
  {
    nombre: "Calculadora de macros",
    descripcion:
      "Calcula tu Tasa Metabólica Basal y descubre cuántas calorías deberías consumir, divididas en macros.",
    tecnologias: ["Next.js", "Hybrid SSG/CSR"],
    url_img: "/proyecto7_logo.png",
    url_sitio: "https://ihenriquez-calculadora-macros.netlify.app/",
    url_repo: "https://github.com/IvanHenriquez96/calculadora_macros",
  },
  {
    nombre: "Web scraping · Weplay.cl",
    descripcion:
      "Hace seguimiento de precios de productos de Weplay.cl. Una API hace scraping diario con crontab y guarda los datos.",
    tecnologias: ["Next.js", "Puppeteer", "ChartsJS", "MongoDB"],
    url_img: "/proyecto8_logo.png",
    url_sitio: "https://web-scraping-sigma.vercel.app/",
    url_repo: "https://github.com/IvanHenriquez96/web_scraping",
  },
  {
    nombre: "API Digimon · Infinite scroll",
    descripcion:
      "Aplicación para poner a prueba el scroll infinito: trae nuevos datos al llegar al final de la página.",
    tecnologias: ["Next.js", "API pública", "Tailwind"],
    url_img: "/proyecto9_logo.png",
    url_sitio: "https://next-infinite-scroll-zeta.vercel.app/",
    url_repo: "https://github.com/IvanHenriquez96/next-infinite-scroll",
  },
  {
    nombre: "Generador de curiosidades",
    descripcion:
      "Explora preguntas que ni siquiera sabías que tenías y datos sorprendentes.",
    tecnologias: ["Next.js", "API pública", "Tailwind"],
    url_img: "/proyecto10_logo.png",
    url_sitio: "https://curiosidades-al-azar.vercel.app/",
    url_repo: "https://github.com/IvanHenriquez96/curiosidades_al_azar",
  },
];

export const SeccionProyectos = () => {
  return (
    <>
      {MOSTRAR_LO_QUE_VIENE && (
        <Section
          id="lo-que-viene"
          eyebrow="Lo que viene"
          title="Conocimientos clave a manejar"
          align="center"
        >
          <div className="max-w-2xl mx-auto">
            <div className="bg-[var(--color-bg-elevated)] border border-dashed border-[var(--color-border-strong)] rounded-[var(--radius-lg)] p-10 md:p-14 text-center">
              <p className="text-[var(--color-fg)] text-xl leading-relaxed">
                El primer proyecto va a aparecer aquí{" "}
                <span className="text-[var(--color-accent)] font-semibold">
                  cuando esté listo
                </span>
                .
              </p>
              <p className="text-sm text-[var(--color-fg-subtle)] mt-4 leading-relaxed">
                Trabajando en{" "}
                <code className="text-[var(--color-fg-muted)] font-mono">
                  docker-desde-cero
                </code>
                : un repo público con ramas progresivas que enseñan Docker desde lo
                básico hasta orquestar varios servicios.
              </p>
            </div>
          </div>
        </Section>
      )}

      <Section
        id="trayectoria"
        eyebrow="Mi camino hasta acá"
        title="Trayectoria"
        tone={MOSTRAR_LO_QUE_VIENE ? "muted" : "default"}
        align="center"
      >
        <p className="text-center text-[var(--color-fg-muted)] max-w-4xl mx-auto mb-12 text-lg leading-relaxed">
          Estos son los proyectos que fui construyendo a lo largo del camino. Algunos
          experimentos chicos, otros más grandes — todos enseñaron algo.
        </p>

        <div className="max-w-4xl mx-auto space-y-4">
          {trayectoria.map((p) => (
            <ProjectCard key={p.nombre} project={p} />
          ))}
        </div>
      </Section>
    </>
  );
};
