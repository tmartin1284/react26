import { useState } from "react";
import PropTypes from "prop-types";
import "../App.css";

export default function EmotiIcon({ emoti, onSelectedEmoti }) {
  const [count, setCount] = useState(0);

  function clickHandler() {
    setCount((w) => w + 1);
    onSelectedEmoti(emoti);
  }

  return (
    <>
      <button onClick={clickHandler}> {emoti.symbol}</button>
      <p> {emoti.name} </p>
      <p> {count} </p>
    </>
  );
}

EmotiIcon.propTypes = {
  emoti: PropTypes.shape({
    id: PropTypes.number,
    symbol: PropTypes.string,
    name: PropTypes.string,
    meaning: PropTypes.string,
  }).isRequired,

  onSelectedEmoti: PropTypes.func.isRequired,
};
