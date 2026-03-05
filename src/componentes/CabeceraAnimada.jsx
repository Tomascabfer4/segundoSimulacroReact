import { useEffect, useState } from "react";

function CabeceraAnimada(props) {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setContador((prev) => {
        // Si el siguiente índice supera el tamaño del array, vuelve a 0
        if (prev === props.titulares.length - 1) {
          return 0;
        }
        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(intervalo);
  }, [props.titulares.length]); // Añadimos la longitud como dependencia por seguridad

  return (
    <div>
      <h1>{props.titulares[contador]}</h1>
    </div>
  );
}

export default CabeceraAnimada;
