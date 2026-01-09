import BuyForm from "./BuyForm";

const BuyMain = () => {
  return (
    <>
      {/* 1. Cambiamos h-screen por min-h-screen para que no se corte el contenido */}
      {/* 2. Añadimos py-20 para que respire en móviles */}
      <main className="flex flex-col items-center justify-center w-full min-h-screen bg-gray-50 py-20">
        
        {/* Etiqueta de Test */}
        <div className="flex justify-center items-center mb-8">
          <p className="bg-black text-white google-sans capitalize text-sm px-4 py-2 italic font-extralight transition-all duration-300 ease-in-out transform hover:scale-110 select-none">
            test environment
          </p>
        </div>

        {/* Título Principal - Ajustado para que no se rompa en pantallas pequeñas */}
        <h2 className="roboto-flex-for-title text-5xl md:text-8xl uppercase font-extrabold text-blue-600 text-center px-4 leading-none">
          buy the vapor75
        </h2>

        {/* Contenedor de Producto */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 my-10">
          <img 
            src="/img/og-image.png" 
            className="w-64 md:w-80 object-contain drop-shadow-2xl" 
            alt="Vapor75 Keyboard" 
          />
          
          <div className="text-center md:text-left">
            <h3 className="text-3xl google-sans tracking-tighter font-regular capitalize text-gray-800">
              nimbus | The Vapor75
            </h3>
            <h4 className="text-2xl google-sans tracking-tighter font-regular text-gray-400 mt-2">
              $99 USD | $1870 MXN 
            </h4>
          </div>
        </div>

        {/* El Formulario */}
        <div className="w-full max-w-xl px-5">
           <BuyForm />
        </div>

      </main>
    </>
  );
};

export default BuyMain;