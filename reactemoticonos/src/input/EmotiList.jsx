//import { useState } from "react";
import PropTypes from "prop-types";
import "../App.css";
import EmotiIcon from "./EmotiIcon.jsx";

export default function EmotiList({ emotis, onSelectedEmoti }) {
  // const [count, setCount] = useState(0);

  return (
    <>
      <table>
        <thead>
          <tr>
            {emotis.map((emoti) => (
              <td key={emoti.id} onClick={() => onSelectedEmoti(emoti)}>
                <EmotiIcon emoti={emoti} onSelectedEmoti={onSelectedEmoti} />
              </td>
            ))}
          </tr>
        </thead>
      </table>
    </>
  );
}

EmotiList.propTypes = {
  emotis: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      symbol: PropTypes.string,
      name: PropTypes.string,
      meaning: PropTypes.string,
    }),
  ).isRequired,

  onSelectedEmoti: PropTypes.func.isRequired,
};
