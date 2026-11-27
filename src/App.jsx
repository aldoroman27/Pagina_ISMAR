import './App.css'
import './components/Navbar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import Nosotros from './components/Nosotros.jsx'
import Servicios from './components/Servicios.jsx'
import Galeria from './components/Galeria.jsx'


function App() {

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <Nosotros />
        <Servicios />
        <Galeria />
        <section id="proceso" className="min-h-screen flex items-center justify-center bg-white border-t border-slate-200">
          <p className="text-slate-500">Próxima sección: Proceso de trabajo</p>
        </section>

        <section id="contacto" className="min-h-screen flex items-center justify-center bg-slate-50 border-t border-slate-200">
          <p className="text-slate-500">Próxima sección: Formulario de contacto y datos</p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App
