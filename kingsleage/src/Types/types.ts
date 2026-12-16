export type equipo = {
  id: number;
  nombre: string;
  abr: string;
  escudo: string;
  color: string;
  video: string;
  poster: string;
  nombrepresidente: string;
  imagenpresidente: string;
  nombreentrenador: string;
  imagenentrenador: string;
};

export type listaEquipos = {
  equipos: equipo[];
};
