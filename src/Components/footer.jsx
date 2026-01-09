const Footer = () => {
  return (
    <footer className="w-full flex flex-col lg:flex-row justify-between items-center bg-black py-15 px-15">
      <div className="logo">
        <a href="#" className="flex justify-center lg:justify-start items-center gap-2">
          <img src="/icon.svg" alt="NimbusKB" className="w-12 h-12" />
          <span className="text-3xl font-bold text-blue-600 tracking-tighter capitalize mx-2">
            Nimbus
          </span>
        </a>
        <p className="text-white text-sm mt-2 tracking-tight">
          © 2025 Nimbus Keyboards. All rights reserved.
        </p>
      </div>

      <div className="nav">
        <a href="#" className="text-gray-400 capitalize mx-3 text-lg tracking-tight transition-all duration-300 hover:text-white">Products</a>
        <a href="#" className="text-gray-400 capitalize mx-3 text-lg tracking-tight transition-all duration-300 hover:text-white">About</a>
        <a href="#" className="text-gray-400 capitalize mx-3 text-lg tracking-tight transition-all duration-300 hover:text-white">Support</a>
        <a href="#" className="text-gray-400 capitalize mx-3 text-lg tracking-tight transition-all duration-300 hover:text-white">Contact</a>
      </div>
    </footer>
  );
};

export default Footer;
