const Galeria = () => {
  const trabajos = [
    {
      id: "01",
      imagen: "/cilindro_circular.jpg",
      titulo: "Flechas y anillos de precisión",
      proceso: "Torneado y Fresado",
      span: "md:col-span-2" // Esta foto luce mucho más grande en formato horizontal
    },
    {
      id: "02",
      imagen: "/rectangulos_perforados.jpg",
      titulo: "Componentes y tapas de aluminio",
      proceso: "Torneado sobre medida",
      span: "md:col-span-1"
    },
    {
      id: "03",
      imagen: "/rectangulos.jpg",
      titulo: "Bloques de sujeción con ranura y barrenos",
      proceso: "Fresado de precisión",
      span: "md:col-span-1"
    },
    {
      id: "04",
      imagen: "/roscas.jpg",
      titulo: "Roscado interior/exterior y moleteado",
      proceso: "Maquinado integral",
      span: "md:col-span-2"
    }
  ];

  return (
    <section id="galeria" className="py-24 md:py-32 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 font-medium block mb-4">
              // Evidencia de taller
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Trabajos realizados
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-base leading-relaxed">
            Piezas reales fabricadas en nuestro taller con atención a tolerancias, acabados y funcionalidad.
          </p>
        </div>

        {/* Grid editorial asimétrico */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trabajos.map((item) => (
            <div 
              key={item.id} 
              className={`group relative overflow-hidden bg-white border border-slate-200 flex flex-col ${item.span}`}
            >
              {/* Contenedor de imagen */}
              <div className="h-72 sm:h-80 w-full overflow-hidden bg-slate-900">
                <img 
                  src={item.imagen} 
                  alt={item.titulo}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Pie de foto técnico */}
              <div className="p-5 bg-white border-t border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-blue-600 block mb-1">
                    {item.proceso}
                  </span>
                  <h3 className="font-display font-bold text-slate-900 text-lg leading-snug">
                    {item.titulo}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400 shrink-0">
                  /{item.id}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 border border-slate-200 bg-slate-900 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 bg-black">
              <video 
                src="/perforacion.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full max-h-[420px] object-cover"
              />
            </div>
            <div className="lg:col-span-4 p-8 text-white">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 block mb-3">
                // En operación
              </span>
              <h3 className="font-display text-2xl font-bold mb-3">
                Precisión desde el primer corte
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Cada pieza pasa por verificación de medidas y ajuste antes de salir del taller.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Galeria;