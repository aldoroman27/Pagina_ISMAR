const Proceso = () => {
  const pasos = [
    {
      num: "01",
      titulo: "Recibimos",
      desc: "Plano, muestra física, medidas o descripción de la pieza que necesitas."
    },
    {
      num: "02",
      titulo: "Revisamos",
      desc: "Evaluamos material, dimensiones, tolerancias y el proceso requerido."
    },
    {
      num: "03",
      titulo: "Cotizamos",
      desc: "Definimos precio y tiempo de entrega real de acuerdo con el trabajo."
    },
    {
      num: "04",
      titulo: "Fabricamos",
      desc: "Torneado, fresado o proceso CNC mediante aliado cuando el proyecto lo exige."
    },
    {
      num: "05",
      titulo: "Entregamos",
      desc: "Pieza terminada, verificada y lista para validación y uso en tu proceso."
    }
  ];

  return (
    <section id="proceso" className="py-24 md:py-32 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 font-medium block mb-4">
              // Flujo de trabajo
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Así trabajamos
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-base leading-relaxed">
            Objetivo: convertir una necesidad de mantenimiento o fabricación en una pieza funcional y entregable.
          </p>
        </div>

        {/* Línea de 5 pasos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-slate-200 bg-white">
          {pasos.map((paso) => (
            <div 
              key={paso.num}
              className="p-7 border-r border-b border-slate-200 flex flex-col justify-between hover:bg-slate-50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-2xl font-bold text-blue-600">
                    {paso.num}
                  </span>
                  <span className="w-8 h-px bg-slate-200"></span>
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-3">
                  {paso.titulo}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {paso.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Proceso;