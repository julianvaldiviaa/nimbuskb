import Button from './Button';

const Menu = ({ isOpen, onClose }) => {
  return (
    <div 
      className={`menu w-full h-screen fixed top-0 left-0 bg-white z-50 transition-all duration-700 ease-in-out ${
        isOpen 
          ? "[clip-path:inset(0_0_0_0)]" 
          : "[clip-path:inset(0_0_100%_0)]"
      }`}
    >
        <div className="flex justify-between items-center px-5 py-3">
            <div className="logo">
                <a href="#" className="flex items-center gap-2">
                    <img src="/icon.svg" alt="NimbusKB" className="w-10 h-10" />
                    <span className="text-2xl font-bold text-blue-600 tracking-tighter hidden md:inline capitalize mx-1">
                        Nimbus
                    </span> 
                </a>
            </div>
            
            {/* 5. Al dar click en cerrar, ejecutamos la función onClose */}
            <div className="flex items-center" onClick={onClose}>
                <Button text="close" bg="bg-red-400" href="#" hover="hover:bg-red-600" px="px-5" py="py-3" size="text-lg" mx="mx-1" my="my-1" />
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 justify-between gap-4 px-5 py-3">
            <div className="title">
                <h2 className='text-8xl text-center lg:text-start lg:text-9xl lg:ml-10 font-bold text-blue-600 tracking-tighter uppercase roboto-flex-for-title'>menu</h2>
            </div>
            <div className="flex justify-center items-center lg:items-end flex-col lg:mr-20 my-10">
                <a href="#" className='roboto-flex-for-title text-center text-blue-600 tracking-tighter uppercase text-7xl my-2 font-regular transition-all duration-300 hover:font-bold'>home</a>
                <a href="#" className='roboto-flex-for-title text-center text-blue-600 tracking-tighter uppercase text-7xl my-2 font-regular transition-all duration-300 hover:font-bold'>features</a>
                <a href="#" className='roboto-flex-for-title text-center text-blue-600 tracking-tighter uppercase text-7xl my-2 font-regular transition-all duration-300 hover:font-bold'>craft your click</a>
                <a href="#" className='roboto-flex-for-title text-center text-blue-600 tracking-tighter uppercase text-7xl my-2 font-regular transition-all duration-300 hover:font-bold'>order</a>
                <a href="#" className='roboto-flex-for-title text-center text-blue-600 tracking-tighter uppercase text-7xl my-2 font-regular transition-all duration-300 hover:font-bold'>privacy</a>
            </div>
        </div>

    </div>
  );
}

export default Menu;