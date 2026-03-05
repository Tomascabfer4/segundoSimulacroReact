import { useState } from "react";

function FormularioContacto() {
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const [botonEnviar, setBotonEnviar] = useState(false);
  return (
    <div>
      <form>
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <p>{nombre}</p>
        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => {
            const nuevoTexto = e.target.value;
            setPassword(nuevoTexto); // Actualizas el estado

            // Y compruebas justo en este momento, si la ÚLTIMA letra es una "a"
            if (nuevoTexto.endsWith("a")) {
              alert("¡Has escrito una A!");
            }
          }}
        />
        <label htmlFor="botonEnviar">Aceptar terminos y condiciones</label>
        <input
          type="checkbox"
          id="botonEnviar"
          checked={botonEnviar}
          onChange={(e) => setBotonEnviar(e.target.checked)}
        />
        {botonEnviar && <button type="submit">Enviar</button>}
      </form>
    </div>
  );
}

export default FormularioContacto;
