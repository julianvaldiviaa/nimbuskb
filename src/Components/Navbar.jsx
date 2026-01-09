import { useState } from 'react'; // 1. Importar el hook
import Button from './Button';
import Menu from './menu';

const Navbar = () => {
  // 2. Definir el estado (cerrado por defecto)
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 3. Pasamos el estado y la función para cerrar al Menu */}
      <Menu isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <nav className="absolute w-full flex justify-between items-center px-5 py-3 z-20">
        <div className="flex items-center">
          <img src="/icon.svg" alt="Logo" className="w-10 h-10"/>
          <span className="text-2xl font-bold text-blue-600 tracking-tighter capitalize hidden md:block mx-2">nimbus</span>
        </div>
        <div className="flex items-center">
          <Button text="BUY" bg="bg-blue-600" href="/buy" hover="hover:bg-blue-800" px="px-5" py="py-3" size="text-lg" mx="mx-2" my="my-0" special={"hidden md:inline"}/>
          
          {/* 4. Al dar click, cambiamos el estado a true */}
          <div onClick={() => setIsOpen(true)}>
            <Button text="menu" bg="bg-gray-400" href="#" hover="hover:bg-gray-500" px="px-5" py="py-3" size="text-lg" mx="mx-1" my="my-1" />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;