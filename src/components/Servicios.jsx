import { ArrowUpRight } from 'lucide-react';

const Servicios = () => {
  const servicios = [
    {
      num: "01",
      titulo: "Torneado",
      descripcion: "Mecanizado de precisión para piezas cilíndricas y componentes rotativos de desgaste.",
      detalles: ["Ejes y flechas", "Bujes y casquillos", "Adaptadores", "Piezas cilíndricas"]
    },
    {
      num: "02",
      titulo: "Fresado",
      descripcion: "Generación de geometrías exactas, acabados planos y ajustes funcionales según requerimiento.",
      detalles: ["Ranuras y chaveteros", "Caras y escuadras", "Barrenos", "Geometrías según plano"]
    },
    {
      num: "03",
      titulo: "Piezas sobre medida",
      descripcion: "Replicamos o fabricamos refacciones difíciles de conseguir para mantener tu equipo operando.",
      detalles: ["A partir de muestra física", "Desde plano o croquis", "Toma de medidas", "Piezas unitarias o lotes"]
    },
    {
      num: "04",
      titulo: "Apoyo CNC",
      descripcion: "Cuando la complejidad o el volumen del proyecto lo exige, complementamos con procesos CNC mediante aliados.",
      detalles: ["Geometrías complejas", "Alta repetibilidad", "Gestión integral", "Mismo estándar de calidad"]
    }
  ];

  const materiales = [
    "Aluminio",
    "Bronce",
    "Latón",
    "Acetal",
    "Nylamit",
    "Plásticos de ingeniería",
    "Otros (previa revisión)"
  ];

  const sectores = [
    "Fabricación de maquinaria",
    "Empaquetadoras",
    "Industria alimenticia",
    "Empresas plásticas",
    "Metalúrgicas",
    "Mantenimiento industrial",
    "Automatización",
    "Fabricantes de transportadores"
  ];

  return (
    <section id="servicios" className="py-24 md:py-32 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado de sección */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 font-medium block mb-4">
              // Capacidades de fabricación
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              ¿Qué podemos fabricar para tu empresa?
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-base leading-relaxed">
            Trabajos de maquinado orientados a piezas funcionales, refacciones y componentes para equipos industriales.
          </p>
        </div>

        {/* Retícula técnica 2x2 de Servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-200 bg-white mb-16">
          {servicios.map((servicio) => (
            <div 
              key={servicio.num}
              className="group p-8 md:p-10 border-r border-b border-slate-200 hover:bg-slate-50/80 transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-sm font-medium text-blue-600">
                    {servicio.num}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-3">
                  {servicio.titulo}
                </h3>
                
                <p className="text-slate-600 leading-relaxed mb-8">
                  {servicio.descripcion}
                </p>
              </div>

              {/* Lista de especificaciones */}
              <div className="pt-6 border-t border-slate-100">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                  {servicio.detalles.map((detalle, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-none shrink-0"></span>
                      {detalle}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bloque inferior oscuro: Materiales y Sectores */}
        <div className="bg-slate-900 text-white p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Materiales (5 columnas) */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 block mb-3">
              // Materiales
            </span>
            <h3 className="font-display text-2xl font-bold mb-6">
              Metales y plásticos de ingeniería
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {materiales.map((material, idx) => (
                <span 
                  key={idx}
                  className="font-mono text-xs px-3.5 py-2 bg-slate-800 border border-slate-700 text-slate-200 hover:border-blue-500 transition-colors"
                >
                  {material}
                </span>
              ))}
            </div>
          </div>

          {/* Separador vertical en escritorio */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="h-full w-px bg-slate-800 mx-auto"></div>
          </div>

          {/* Sectores (6 columnas) */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 block mb-3">
              // Sectores que atendemos
            </span>
            <h3 className="font-display text-2xl font-bold mb-6">
              Enfoque directo a la industria
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
              {sectores.map((sector, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-300 text-sm">
                  <span className="font-mono text-xs text-blue-500">/</span>
                  <span>{sector}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Servicios;