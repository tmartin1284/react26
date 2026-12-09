//import { useState } from "react";
import PropTypes from "prop-types";
import "../App.css";

export default function EmotiShow({ selectedEmoti }) {
  if (selectedEmoti === null) {
    return <h1>emoticono no seleccionado</h1>;
  } else {
    return (
      <div className="emotis-show">
        {console.log("Selected Emoti in EmotiShow:", selectedEmoti)}
        <h2> has clicao en </h2>
        <h2> {selectedEmoti.symbol} </h2>
        <p> {selectedEmoti.name} </p>
        <p> {selectedEmoti.meaning} </p>
      </div>
    );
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
