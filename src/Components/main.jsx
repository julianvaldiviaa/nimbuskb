import Carrusel from './Carrusel';
import SwitchGrid from './switchGrid';
import BuySection from './buySection';
import Footer from './footer';

const Main = () => {
  return (
    <main className="mt-4">
      <h2 className="roboto-flex-for-title uppercase text-5xl text-center lg:text-start lg:text-9xl lg:ml-10 font-medium tracking-tighter">
        vapor75 features
      </h2>

      <div className="lg:grid lg:grid-cols-3 lg:gap-6 flex flex-col mx-10 my-7">
        <div className="relative bg-[url('/img/render_6.png')] bg-cover my-5 lg:m-0 bg-center rounded-3xl w-full lg:h-[70vh] h-[45vh] lg:col-span-2">
          <div className="absolute inset-0 rounded-3xl bg-black/60 z-10"></div>
          <div className="absolute z-20 top-1/2 lg:top-[88%] left-1/2 lg:left-75 transform -translate-x-1/2 -translate-y-1/2">
            <p className="text-white text-2xl/6 font-regular tracking-tight">
              <span className="font-bold">Full aluminum case. </span>Premium
              materials for satisfying heft and durability.
            </p>
          </div>
        </div>

        <div className="relative bg-[url('/img/render_5_angled.png')] bg-cover my-5 lg:m-0 bg-center rounded-3xl w-full lg:h-[70vh] h-[45vh]">
          <div className="absolute inset-0 rounded-3xl bg-black/60 z-10"></div>
          <div className="absolute z-20 top-1/2 lg:top-[83%] left-1/2 lg:left-38 transform -translate-x-1/2 -translate-y-1/2">
            <p className="text-white text-2xl/6 font-regular tracking-tight">
              <span className="font-bold">Interchangeable knob system. </span>
              Customize your control dial to click, scroll, or press.
            </p>
          </div>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-2 lg:gap-6 flex flex-col mx-10 my-7">
        <div className="relative bg-[url('/img/render_2.png')] bg-cover rounded-3xl w-full lg:h-[55vh] h-[40vh] my-5 lg:my-0">
          <div className="absolute inset-0 rounded-3xl bg-black/60 z-10"></div>
          <div className="absolute z-20 top-1/2 lg:top-[83%] left-1/2 lg:left-55 transform -translate-x-1/2 -translate-y-1/2">
            <p className="text-white text-2xl/6 font-regular tracking-tight">
              <span className="font-bold">Interchangeable knob system. </span>
              Customize your control dial to click, scroll, or press.
            </p>
          </div>
        </div>

        <div className="relative bg-[url('/img/render_9.png')] bg-cover rounded-3xl w-full lg:h-[55vh] h-[40vh] my-5 lg:my-0">
          <div className="absolute inset-0 rounded-3xl bg-black/60 z-10"></div>
          <div className="absolute z-20 top-1/2 lg:top-[83%] left-1/2 lg:left-55 transform -translate-x-1/2 -translate-y-1/2">
            <p className="text-white text-2xl/6 font-regular tracking-tight">
              <span className="font-bold">Interchangeable knob system. </span>
              Customize your control dial to click, scroll, or press.
            </p>
          </div>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-3 lg:gap-6 flex flex-col mx-10 my-7">
        <div className="relative bg-[url('/img/render_11_3.png')] bg-cover my-5 lg:m-0 bg-center rounded-3xl w-full lg:h-[70vh] h-[45vh]">
          <div className="absolute inset-0 rounded-3xl bg-black/60 z-10"></div>
          <div className="absolute z-20 top-1/2 lg:top-[83%] left-1/2 lg:left-38 transform -translate-x-1/2 -translate-y-1/2">
            <p className="text-white text-2xl/6 font-regular tracking-tight">
              <span className="font-bold">Interchangeable knob system. </span>
              Customize your control dial to click, scroll, or press.
            </p>
          </div>
        </div>

        <div className="relative bg-[url('/img/render_3.png')] bg-cover my-5 lg:m-0 bg-center rounded-3xl w-full lg:h-[70vh] h-[45vh] lg:col-span-2">
          <div className="absolute inset-0 rounded-3xl bg-black/60 z-10"></div>
          <div className="absolute z-20 top-1/2 lg:top-[88%] left-1/2 lg:left-75 transform -translate-x-1/2 -translate-y-1/2">
            <p className="text-white text-2xl/6 font-regular tracking-tight">
              <span className="font-bold">Full aluminum case. </span>Premium
              materials for satisfying heft and durability.
            </p>
          </div>
        </div>
      </div>

      <Carrusel />

      <SwitchGrid />
      <Carrusel />

      <BuySection />

      <Footer />

    </main>
  );
};

export default Main;
