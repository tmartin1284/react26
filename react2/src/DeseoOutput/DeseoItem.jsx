//import { useState } from"react";
import "../App.css";
import PropTypes from "prop-types";

// Por favor, mucho cuidado con las props. el componente recibe las props, a las que añadimos
//el deseo y la función callback, peeero, hay que pasarlos entre {} para que se añadan a las props
// sino, considera que deseo es el nombre con el que llamamos a las props en este componente. y peta
export default function DeseoItem({ deseo, onHechoChange }) {
  // const [count, setCount] = useState(0);

  return (
    <>
      <li className={"Deseo-list_item"}>
        <input
          id={deseo.fecha}
          type="checkbox"
          checked={deseo.hecho}
          onChange={() => {
            onHechoChange(!deseo.hecho);
          }}
        />
        <label htmlFor={deseo.fecha}>{deseo.titulo}</label>
      </li>
    </>
  );
}

DeseoItem.propTypes = {
  deseo: PropTypes.shape({
    titulo: PropTypes.string,
    hecho: PropTypes.bool,
    fecha: PropTypes.string,
  }).isRequired,
  onHechoChange: PropTypes.func.isRequired,
};
