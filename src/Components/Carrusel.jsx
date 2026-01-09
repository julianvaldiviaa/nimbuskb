const Carrusel = () => {
  return (
    <div className="w-full overflow-hidden bg-[#E5E7EB] p-10 lg:p-5">
      <div className="flex animate-slide gap-10 items-center whitespace-nowrap">
        <img src="/icon.svg" alt="" className="w-15 lg:w-40 flex-shrink-0" />
        <span className="text-[#A8AFBB] text-4xl lg:text-[12rem] uppercase tracking-tighter font-bold px-10 flex-shrink-0">
          Quality Material
        </span>

        <img src="/icon.svg" alt="" className="w-15 lg:w-40 flex-shrink-0" />
        <span className="text-[#A8AFBB] text-4xl lg:text-[12rem] uppercase tracking-tighter font-bold px-10 flex-shrink-0">
          Joyful Experience
        </span>

        <img src="/icon.svg" alt="" className="w-15 lg:w-40 flex-shrink-0" />
        <span className="text-[#A8AFBB] text-4xl lg:text-[12rem] uppercase tracking-tighter font-bold px-10 flex-shrink-0">
          Precision Crafting
        </span>

        {/* DUPLICADO PARA LOOP PERFECTO */}
        <img src="/icon.svg" alt="" className="w-15 lg:w-40 flex-shrink-0" />
        <span className="text-[#A8AFBB] text-4xl lg:text-[12rem] uppercase tracking-tighter font-bold px-10 flex-shrink-0">
          Quality Material
        </span>

        <img src="/icon.svg" alt="" className="w-15 lg:w-40 flex-shrink-0" />
        <span className="text-[#A8AFBB] text-4xl lg:text-[12rem] uppercase tracking-tighter font-bold px-10 flex-shrink-0">
          Joyful Experience
        </span>

        <img src="/icon.svg" alt="" className="w-15 lg:w-40 flex-shrink-0" />
        <span className="text-[#A8AFBB] text-4xl lg:text-[12rem] uppercase tracking-tighter font-bold px-10 flex-shrink-0">
          Precision Crafting
        </span>
      </div>
    </div>
  );
};

export default Carrusel;
