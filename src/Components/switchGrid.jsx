import SwitchCard from './switchCard';

const switches = [
  { type: 'BLUE', bgColor: '#0f4c75' },
  { type: 'RED', bgColor: '#660708' },
  { type: 'BROWN', bgColor: '#432818' },
  { type: 'BLACK', bgColor: '#1b1b1b' }
];

const SwitchGrid = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-20 px-10">
      {/* Contenedor extra ancho (max-w-7xl) */}
      <div className="w-full max-w-[1400px]">
        <header className="mb-16">
          <h1 className="text-5xl text-center lg:text-start lg:text-9xl font-medium roboto-flex-for-title uppercase tracking-tighter leading-none mb-4">
            CRAFT YOUR CLICK
          </h1>
          <p className="text-gray-400 text-xl md:text-2xl tracking-tight font-regular google-sans mr-8">
            The Vapor75 can be customized with one of four premium switch types. 
          </p>
        </header>
        
        {/* Grid con mayor separación (gap-10) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SwitchCard type="BLUE" bgColor="#0a446a" />
          <SwitchCard type="REDMAX" bgColor="#7b0d0d" />
          <SwitchCard type="BROWN" bgColor="#4e2a14" />
          <SwitchCard type="BLACK" bgColor="#121212" />
        </div>
      </div>
    </div>
  );
}

export default SwitchGrid;
