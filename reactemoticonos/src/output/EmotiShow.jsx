//import { useState } from "react";
import PropTypes from "prop-types";
import "../App.css";

export default function EmotiShow({ selectedEmoti }) {
  if (selectedEmoti === null) {
    return <h1>Selecciona un emoticono</h1>;
  } else {
    <>
      <h1> has clicao </h1>
      <h2> {selectedEmoti.symbol} </h2>
      <p> {selectedEmoti.name} </p>
      <p> {selectedEmoti.meaning} </p>
    </>;
  }
}

EmotiShow.propTypes = {
  selectedEmoti: PropTypes.shape({
    id: PropTypes.number,
    symbol: PropTypes.string,
    name: PropTypes.string,
    meaning: PropTypes.string,
  }).isRequired,
};
