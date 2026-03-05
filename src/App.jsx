import { useState } from "react";
import "./App.css";
import CabeceraAnimada from "./componentes/CabeceraAnimada";
import ListaNoticias from "./componentes/ListaNoticias";
import FormularioContacto from "./componentes/FormularioContacto";
// Aquí importarás tus componentes: CabeceraAnimada, ListaNoticias y FormularioContacto

function App() {
  const [vistaActiva, setVistaActiva] = useState("portada");

  // Array de titulares para el ejercicio 1
  const titulares = [
    "Examen DWEC de Tomás Cabello Fernández",
    "Hoy es 4 de marzo de 2026",
    "Es mi primer examen de React",
  ];

  return (
    <div className="contenedor">
      {/* MISIÓN 1: Reemplazar este header estático por tu componente CabeceraAnimada */}
      <header>
        <CabeceraAnimada titulares={titulares} />
      </header>

      <nav className="menu-principal">
        <button onClick={() => setVistaActiva("portada")}>Portada</button>
        <button onClick={() => setVistaActiva("contacto")}>Contacto</button>
      </nav>

      <main className="contenido">
        {vistaActiva === "portada" ? (
          <div>
            <h2>Noticias de Última Hora</h2>
            {/* MISIÓN 2: Colocar aquí tu componente ListaNoticias */}
            <ListaNoticias />
          </div>
        ) : (
          <div>
            <h2>Formulario de Contacto</h2>
            {/* MISIÓN 3: Colocar aquí tu componente FormularioContacto */}
            <FormularioContacto />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
