import { useState } from "react";

import "../App.css";

export default function NewDeseo() {
  const [newDeseo, setNewDeseo] = useState("");

  return (
    <>
      <div background="green">
        <input
          type="text"
          value={newDeseo}
          onChange={(e) => setNewDeseo(e.target.value)}
        />
        <p>
          <button onClick={() => console.log(newDeseo)}>Add Deseo</button>
        </p>
      </div>
    </>
  );
}
