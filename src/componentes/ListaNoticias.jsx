import { useEffect, useState } from "react";

function ListaNoticias() {
  const [posts, setPosts] = useState([]);
  const [cargando, setCargando] = useState(true);
  useEffect(() => {
    const obtenerDatos = async () => {
      setCargando(true);
      try {
        const respuesta = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
        );
        const datos = await respuesta.json();
        setPosts(datos);
        setCargando(false);
      } catch (error) {
        console.error("Hubo un error al pedir los posts:", error);
      }
    };
    obtenerDatos();
  }, []);
  return (
    <div>
      {cargando && <h3>Cargando...</h3>}
      <ul>
        {posts.slice(0, 5).map((post, indice) => (
          <li key={indice}>
            <h2>{post.id}</h2>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaNoticias;
