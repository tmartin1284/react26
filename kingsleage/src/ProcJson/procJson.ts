import type { equipo } from "../Types/types";

export interface RespuestaEquipos {
  teams: equipo[];
}
export async function leerEquiposDesdeRuta(ruta: string): Promise<equipo[]> {
  const response = await fetch(ruta);

  if (!response.ok) {
    throw new Error(
      `Error al cargar el JSON: ${response.status} ${response.statusText}`,
    );
  }

  // response.json() ya devuelve el objeto parseado
  const objeto: RespuestaEquipos = await response.json();
  return objeto.teams;
}
