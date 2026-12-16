import { useState } from "react";
import type { equipo } from "../Types/types.ts";
import "../App.css";
import BotonFutbol from "./BotonFutbol.tsx";

type ItemFutbolProps = {
  equipo: equipo;
};
export default function ItemFutbol({ equipo }: ItemFutbolProps) {
  const [mostrarInfo, setMostrarInfo] = useState("");
  return (
    <>
      <h1>{equipo.nombre}</h1>
      <img src={equipo.escudo} alt={equipo.nombre} />

      <button onClick={() => setMostrarInfo(equipo.video)}>Video</button>
      <button onClick={() => setMostrarInfo(equipo.poster)}>Poster</button>
      <button onClick={() => setMostrarInfo(equipo.imagenentrenador)}>
        {equipo.nombreentrenador}
      </button>
      <button onClick={() => setMostrarInfo(equipo.imagenpresidente)}>
        {equipo.nombrepresidente}
      </button>

      <BotonFutbol info={mostrarInfo} />
    </>
  );
}
