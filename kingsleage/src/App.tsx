import { useEffect, useState } from "react";
import { leerEquiposDesdeRuta } from "./ProcJson/procJson.ts";
import type { equipo } from "./Types/types";
import "./App.css";

import ListaFutbol from "./output/ListaFutbol.tsx";

export default function App() {
  // 1. Estado para guardar el array de equipos (empieza vacío)
  const [equipos, setEquipos] = useState<equipo[]>([]);

  // 2. Efecto para llamar a la función asíncrona una vez al cargar la página
  useEffect(() => {
    leerEquiposDesdeRuta("/data/team.json")
      .then((datos) => setEquipos(datos))
      .catch((error) => console.error("Error cargando equipos:", error));
  }, []);

  return (
    <>
      <h1>King's League</h1>
      {/* 3. Ahora sí le pasas un array equipo[] real, no una promesa */}
      <ListaFutbol listaequipos={equipos} />
    </>
  );
}
