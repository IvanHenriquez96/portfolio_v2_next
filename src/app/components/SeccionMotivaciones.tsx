import Image from "next/image";

export const SeccionMotivaciones = () => {
  return (
    <div className="animate-fade">
      <div className="grid grid-cols-1 md:grid-cols-3  text-center md:px-20">
        <div className="col-span-2">
          <h2 className="text-5xl font-bold m-5">Mi enfoque</h2>
          {/* <div className="h-1 w-2/3 md:w-2/4 mx-auto bg-indigo-500 rounded"></div> */}

          <p className="p-5 md:px-20 my-5 text-justify font-light">
            Al construir proyectos, mi foco está en la calidad, la
            escalabilidad y la prevención de errores. Me encanta conversar
            sobre ideas innovadoras, pero también aterrizarlas — soñar y saber
            medir son, para mí, la combinación perfecta para llevar nuevos
            proyectos a la vida.
          </p>

          <p className="p-5 md:px-20 my-5 text-justify font-light">
            Tengo un punto de vista muy pedagógico: me gusta enseñar lo que sé
            y aprender del resto. El conocimiento es para compartirlo. Por eso
            en este portafolio te muestro lo que sé y cómo funciona, de la
            manera más sencilla posible, para quien le pueda servir.
          </p>
        </div>
        <div className="m-auto p-5 ">
          <Image
            src={"/pantalla.png"}
            width={300}
            height={300}
            alt="icono pantalla"
          />
        </div>
      </div>
    </div>
  );
};
