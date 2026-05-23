import Image from "next/image";

export const SeccionInvLikedin = () => {
  return (
    <div className="grid p-12 grid-cols-1 md:grid-cols-3 text-center gap-5 animate-fade">
      <div className="col-span-2 md:m-20">
        <h2 className="text-3xl p-5 font-bold">¿Hablamos?</h2>
        <p>
          Si te interesa lo que ves, o quieres conversar sobre proyectos,
          ideas u oportunidades — me puedes encontrar en LinkedIn.
        </p>
      </div>
      <div className="m-auto animate-wiggle hover:animate-wiggle">
        <a
          href="https://www.linkedin.com/in/ihenriquez96"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image src={"/linkedin.png"} width={200} height={200} alt="logo linkedin" />
        </a>
      </div>
    </div>
  );
};
