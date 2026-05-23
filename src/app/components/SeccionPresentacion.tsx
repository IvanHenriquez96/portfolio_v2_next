import Image from "next/image";

export const SeccionPresentacion = () => {
  return (
    <div className="animate-fade">
      <div className="grid grid-cols-1 md:grid-cols-3  text-center md:px-20">
        <div className="col-span-2">
          <h2 className="text-5xl font-bold m-5">¡Hola!</h2>
          {/* <div className="h-1 w-2/3 md:w-2/4 mx-auto bg-indigo-500 rounded"></div> */}

          <p className="p-5 md:px-20 my-5 text-justify font-light">
            Soy Iván Henríquez, Desarrollador de Software con más de 8 años de
            experiencia. He trabajado con muchas tecnologías a lo largo de
            estos años, y nunca dejo de aprender cosas nuevas — es algo que
            realmente disfruto.
          </p>

          <p className="p-5 md:px-20 my-5 text-justify font-light">
            ¿Uso IA en el día a día? Sí, la uso para potenciar mis capacidades
            y mi trabajo. Pero mi motivación principal sigue siendo entender
            cómo funcionan las cosas por dentro, y eso es algo que no va a
            desaparecer.
          </p>
        </div>
        <div className="m-auto p-5 ">
          <Image
            src={"/saludo.png"}
            width={200}
            height={200}
            alt="icono saludo"
          />
        </div>
      </div>
    </div>
  );
};
