// Este componente representa una celda del tablero.

export default function Square({ value, onClick, isWinner }) {
  /* const symbolClass= value === "✕" ? "symbol-x" : value === "⭘" ? "symbol-o" : ""; */

  const symbolClass = [
    "symbol",
    value === "✕" ? "symbol-x" : value === "⭘" ? "symbol-o" : "",
    isWinner ? "symbol-winner" : "",
  ].join(" ");

  /* 
Asignando una clase symbolClass le damos un color diferente a cada símbolo, según sea "✕" o "⭘".
Además, si la celda es parte de la línea ganadora (isWinner es true), se añade la clase "symbol-winner" para resaltar la celda ganadora.
*/

  return (
    <button
      className={`square ${isWinner ? "winner-cell" : ""}`}
      onClick={onClick}
    >
      {value && <span className={symbolClass}>{value}</span>}
    </button>
  );
}

/*
Props que recibe la función Square:

· value: el símbolo que se muestra (✕, ⭘ o vacío).

· onClick: la función que se ejecuta al hacer clic.

· isWinner: booleano que indica si esta celda forma parte de la línea ganadora.

*/
