import DeseoItem from "./DeseoItem";
import PropTypes from "prop-types";
import "../App.css";

export default function DeseoList({ listaDeseos, onHechoChange }) {
  return (
    <>
      <h1>Lista de deseos</h1>
      <ul className="Deseo-List"></ul>
    </>
  );
}

DeseoList.propTypes = {
  DeseoList: PropTypes.arrayOf(
    PropTypes.shape({
      titulo: PropTypes.string,
      hecho: PropTypes.bool,
      fecha: PropTypes.string,
    }),
  ).isRequired,
  onHechoChange: PropTypes.func.isRequired,
};

DeseoList.defaultProps = {
  ListaDeseos: [],
};
