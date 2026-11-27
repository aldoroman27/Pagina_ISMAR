import { ArrowRight, Info } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center mt-[-80px] bg-slate-900 overflow-hidden">
      
      {/* Fondo técnico moderno */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900/40"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Contenido Principal */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400 font-medium block mb-6">
          // Maquinado Industrial • Guadalajara, Jalisco
        </span>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
          Fabricación de piezas y refacciones <br className="hidden md:block" />
          <span className="text-blue-500">sobre medida</span> para la industria
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
          Soluciones en torneado, fresado y apoyo CNC para mantenimiento, automatización y manufactura.
        </p>
        
        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
          
          <a 
            href="#nosotros"
            className="w-full sm:w-auto font-display bg-transparent border border-slate-400 hover:border-white text-white px-8 py-3.5 font-semibold transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Info className="w-5 h-5" />
            Conócenos
          </a>

          <a 
            href="#contacto" 
            className="w-full sm:w-auto font-display bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
          >
            Ir a Contacto
            <ArrowRight className="w-5 h-5" />
          </a>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;