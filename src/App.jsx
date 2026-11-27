import './App.css'
import './components/Navbar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import Nosotros from './components/Nosotros.jsx'
import Servicios from './components/Servicios.jsx'
import Galeria from './components/Galeria.jsx'
import Proceso from './components/Proceso.jsx'
import Contacto from './components/Contacto.jsx'

function App() {

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <Nosotros />
        <Servicios />
        <Galeria />
        <Proceso />
        <Contacto />
      </main>

      <Footer />
    </div>
  );
}

export default App
