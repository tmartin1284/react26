//import { useState } from "react";
import PropTypes from "prop-types";
import "../App.css";
import EmotiIcon from "./EmotiIcon.jsx";

export default function EmotiList({ emotis, onSelectedEmoti }) {
  // const [count, setCount] = useState(0);

  return (
    <>
      <div>
        {emotis.map((emoti) => (
          <EmotiIcon
            key={emoti.id}
            emoti={emoti}
            onSelectedEmoti={onSelectedEmoti}
          />
        ))}
      </div>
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

/*<table>
  <thead>
    <tr>
      {emotis.map((emoti) => (
        <td key={emoti.id}>
          <EmotiIcon
            key={emoti.id}
            emoti={emoti}
            onSelectedEmoti={onSelectedEmoti}
          />
        </td>
      ))}
    </tr>
  </thead>
</table>;*/
