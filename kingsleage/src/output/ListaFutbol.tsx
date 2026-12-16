import ItemFutbol from "./ItemFutbol.tsx";
import type { equipo } from "../Types/types.ts";
import "../App.css";

type ListaFutbolProps = {
  listaequipos: equipo[];
};
export default function ListaFutbol({ listaequipos }: ListaFutbolProps) {
  return (
    <>
      <div className="container">
        <div className="row">
          {listaequipos.map((equipo) => (
            <div className="col-md-4" key={equipo.id}>
              <ItemFutbol equipo={equipo} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
