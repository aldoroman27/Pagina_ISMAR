const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo y Ubicación */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <img src="/LOGO ISMAR PDF.svg" alt="Maquinados Ismar" className="h-10 w-auto brightness-0 invert" />
            <p className="text-slate-400 text-sm">Guadalajara, Jalisco</p>
          </div>

          {/* Enlaces Rápidos */}
          <div className="flex gap-6 text-sm font-medium text-slate-300">
            <a href="#inicio" className="hover:text-blue-400 transition-colors">Inicio</a>
            <a href="#nosotros" className="hover:text-blue-400 transition-colors">Nosotros</a>
            <a href="#servicios" className="hover:text-blue-400 transition-colors">Servicios</a>
            <a href="#contacto" className="hover:text-blue-400 transition-colors">Contacto</a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;