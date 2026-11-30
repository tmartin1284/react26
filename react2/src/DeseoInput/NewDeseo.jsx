import { useState } from "react";

import "../App.css";

export default function NewDeseo({ onAddDeseo }) {
  const [newDeseo, setNewDeseo] = useState("");

  function devolverDeseo(deseo) {
    //realmente esta función devuelve el texto del deseo al componente padre
    onAddDeseo(deseo);
    setNewDeseo("");
  }

  return (
    <fieldset id="fieldset" className="Deseo-Input">
      <div background="green">
        <input
          type="text"
          value={newDeseo}
          onChange={(e) => setNewDeseo(e.target.value)}
        />
        <p>
          <button onClick={() => devolverDeseo(newDeseo)}>Añadir</button>
        </p>
      </div>
    </fieldset>
  );
}
