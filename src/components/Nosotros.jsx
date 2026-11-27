const Nosotros = () => {
  const valores = [
    {
      titulo: "Precisión",
      desc: "Atención estricta a medidas, tolerancias y funcionalidad real."
    },
    {
      titulo: "Trato Directo",
      desc: "Comunicación clara desde la revisión de tu pieza hasta la entrega."
    },
    {
      titulo: "Flexibilidad",
      desc: "Desde una sola refacción urgente hasta lotes recurrentes."
    },
    {
      titulo: "Enfoque Industrial",
      desc: "Entendemos los tiempos y exigencias de mantenimiento y producción."
    }
  ];

  return (
    <section id="nosotros" className="py-24 md:py-32 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contenedor asimétrico: Izquierda titular fijo, Derecha contenido técnico */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Columna Izquierda (5 columnas en escritorio) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 font-medium block mb-4">
              // Sobre Maquinados Ismar
            </span>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Convertimos planos y muestras en piezas listas para operar.
            </h2>
            
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              No somos una maquiladora impersonal. Somos un taller en Guadalajara enfocado en resolver problemas reales de mantenimiento, automatización y fabricación de maquinaria con respuesta rápida y trabajo bien hecho.
            </p>

            {/* Dato técnico minimalista */}
            <div className="inline-flex items-center gap-4 border-l-2 border-blue-600 pl-4 py-1">
              <div>
                <p className="font-mono text-xs uppercase text-slate-400">Ubicación</p>
                <p className="font-display font-semibold text-slate-900">Guadalajara, Jalisco</p>
              </div>
              <div className="h-8 w-px bg-slate-200"></div>
              <div>
                <p className="font-mono text-xs uppercase text-slate-400">Especialidad</p>
                <p className="font-display font-semibold text-slate-900">Sobre medida</p>
              </div>
            </div>
          </div>

          {/* Columna Derecha (7 columnas en escritorio) */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Bloque 01: Misión */}
            <div className="border-t border-slate-200 pt-8">
              <div className="flex items-baseline gap-4 mb-3">
                <span className="font-mono text-sm text-blue-600 font-medium">01</span>
                <h3 className="font-display text-2xl font-bold text-slate-900">Nuestra misión</h3>
              </div>
              <p className="text-slate-600 leading-relaxed pl-8 md:pl-9">
                Fabricar piezas y refacciones industriales sobre medida con exactitud y rapidez, ofreciendo atención directa y soluciones prácticas que mantengan operando la maquinaria de nuestros clientes sin contratiempos.
              </p>
            </div>

            {/* Bloque 02: Visión */}
            <div className="border-t border-slate-200 pt-8">
              <div className="flex items-baseline gap-4 mb-3">
                <span className="font-mono text-sm text-blue-600 font-medium">02</span>
                <h3 className="font-display text-2xl font-bold text-slate-900">Nuestra visión</h3>
              </div>
              <p className="text-slate-600 leading-relaxed pl-8 md:pl-9">
                Consolidarnos como el aliado de confianza para la industria en Guadalajara y la región, destacando por nuestra capacidad técnica, flexibilidad en cada proyecto y una red sólida de apoyo en procesos CNC.
              </p>
            </div>

            {/* Bloque 03: Valores en cuadrícula limpia */}
            <div className="border-t border-slate-200 pt-8">
              <div className="flex items-baseline gap-4 mb-6">
                <span className="font-mono text-sm text-blue-600 font-medium">03</span>
                <h3 className="font-display text-2xl font-bold text-slate-900">Cómo trabajamos</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pl-8 md:pl-9">
                {valores.map((item, index) => (
                  <div key={index} className="bg-slate-50 p-5 border border-slate-200/80 hover:border-blue-600/40 transition-colors">
                    <h4 className="font-display font-bold text-slate-900 mb-1.5">
                      {item.titulo}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Nosotros;