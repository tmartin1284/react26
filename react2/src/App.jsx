import { useState } from "react";

import NewDeseo from "./DeseoInput/NewDeseo";
import "./App.css";

export default function App() {
  const [deseos, setDeseos] = useState(() => [
    { titulo: "ir a a Luna", hecho: false, fecha: Date.now() },
    { titulo: "ir al quiropráctico", hecho: true, fecha: Date.now() },
    { titulo: "unas nike nuevas", hecho: false, fecha: Date.now() },
  ]);

  function addDeseo(descDeseo) {
    setDeseos([
      ...deseos,
      { titulo: descDeseo, hecho: false, fecha: Date.now() },
    ]);
    console.log("Deseo añadido: " + descDeseo);
    console.log("numero de deseos: " + deseos.length);
  }
  return (
    <>
      <div background-color="red">
        <h1>Deseos</h1>
        <NewDeseo onAddDeseo={addDeseo} />
      </div>
    </>
  );
}
