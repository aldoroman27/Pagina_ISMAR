import { useState } from 'react';
import { MessageCircle, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

const Contacto = () => {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  // Configura aquí los datos reales del cliente
  const whatsappNumber = "523345139440";
  const whatsappMessage = "Hola buen día, me gustaría cotizar una pieza con Maquinados Ismar.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const emailDestino = "contacto@maquinadosismar.com";
  const formspreeEndpoint = "https://formspree.io/f/TU_ENDPOINT_DE_FORMSPREE";

  const requisitos = [
    "Fotografía de la pieza (si es refacción)",
    "Plano o croquis con medidas principales",
    "Cantidad requerida",
    "Material (si lo conoces)"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contacto" className="py-24 md:py-32 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Columna Izquierda: Info, WhatsApp y Checklist */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 font-medium block mb-4">
              // Cotiza tu pieza
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
              ¿Tienes un proyecto de maquinado?
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Elige el medio que prefieras. Si ya tienes fotos o planos de tu pieza, WhatsApp es la vía más rápida para revisarlos.
            </p>

            {/* Botón destacado de WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20b858] text-white font-semibold px-7 py-4 transition-colors mb-10 shadow-sm"
            >
              <MessageCircle className="w-5 h-5" />
              Enviar mensaje por WhatsApp
            </a>

            {/* Checklist de qué enviar */}
            <div className="border-t border-slate-200 pt-8 mb-8">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">
                Para cotizar más rápido, compártenos:
              </p>
              <ul className="space-y-2.5">
                {requisitos.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-blue-600 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Datos directos */}
            <div className="space-y-3 text-sm text-slate-600 border-t border-slate-200 pt-6">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{emailDestino}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Guadalajara, Jalisco</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Formulario */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 p-8 md:p-10">
            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400 block mb-1">
                Formulario directo
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Solicitar cotización o asesoría
              </h3>
            </div>

            {status === 'success' ? (
              <div className="bg-white border border-slate-200 p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-display text-xl font-bold text-slate-900 mb-2">
                  Mensaje enviado correctamente
                </h4>
                <p className="text-slate-600 text-sm mb-6">
                  Hemos recibido tu solicitud. Nos pondremos en contacto contigo a la brevedad.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="font-mono text-xs uppercase tracking-wider text-blue-600 hover:underline"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nombre" className="block font-mono text-xs uppercase tracking-wider text-slate-600 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      placeholder="Tu nombre completo"
                      className="w-full bg-white border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="empresa" className="block font-mono text-xs uppercase tracking-wider text-slate-600 mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="empresa"
                      name="empresa"
                      placeholder="Nombre de tu empresa"
                      className="w-full bg-white border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="correo" className="block font-mono text-xs uppercase tracking-wider text-slate-600 mb-2">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      id="correo"
                      name="correo"
                      required
                      placeholder="correo@empresa.com"
                      className="w-full bg-white border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefono" className="block font-mono text-xs uppercase tracking-wider text-slate-600 mb-2">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      required
                      placeholder="+52 33 12346578"
                      className="w-full bg-white border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mensaje" className="block font-mono text-xs uppercase tracking-wider text-slate-600 mb-2">
                    Detalles de la pieza o proyecto *
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows="4"
                    required
                    placeholder="Describe brevemente la pieza, medidas aproximadas, material y cantidad..."
                    className="w-full bg-white border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors resize-none"
                  ></textarea>
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-600 font-medium">
                    Hubo un problema al enviar el mensaje. Por favor intenta de nuevo o contáctanos por WhatsApp.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full bg-slate-900 hover:bg-blue-600 disabled:bg-slate-400 text-white font-semibold py-4 px-6 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {status === 'submitting' ? 'Enviando...' : 'Enviar solicitud por correo'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contacto;