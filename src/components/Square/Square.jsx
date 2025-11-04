// Este componente representa una celda del tablero.
// Square no usa otros componentes, de modo que solo importa sus propios estilos.

import React from "react";
import "./Square.css";
//import "../../styles/animations.css"

export default function Square({ value, onClick, isWinner, winnerSymbol }) {
  let symbolClass = "";
  if (value === "✕") symbolClass = "symbol-x";
  else if (value === "◯") symbolClass = "symbol-o";

  const winnerClass = isWinner ? `winner-${winnerSymbol}` : "";


  /*
  El componente Square recibe las siguientes props:

  · value: el símbolo que se muestra en la celda (✕, ⭘ o null).
  · onClick: una función que se ejecuta cuando se hace clic en la celda.
  · isWinner: un booleano que indica si esta celda forma parte de la línea ganadora.

  Dependiendo de si la celda es parte de la línea ganadora (isWinner es true), se aplica una clase CSS adicional para resaltar la celda ganadora.

  La constante winnerClass se define para aplicar la clase CSS correspondiente al ganador (winner-x o winner-o) si la celda es parte de la línea ganadora.


  Este componente aplica:
  · symbol-x o symbol-o para el color del símbolo
  · winner-✕ o winner-◯ para el fondo de la celda ganadora
  · symbol-winner para la animación del símbolo ganador
*/

return (
    <button className={`square ${winnerClass}`} onClick={onClick}>
      {value && (
        <span className={`symbol ${symbolClass} ${isWinner ? "symbol-winner" : ""}`}>
          {value}
        </span>
      )}
    </button>
  );
}

/*
Props que recibe la función Square:

 · value: el símbolo que se muestra (✕, ⭘ o vacío).
 · onClick: la función que se ejecuta al hacer clic.
 · isWinner: booleano que indica si esta celda forma parte de la línea ganadora.
 · winnerSymbol: el símbolo del ganador (✕ o ⭘), usado para aplicar la clase CSS correcta al resaltar la celda ganadora.
 
El componente renderiza un botón con la clase CSS "square". Si la celda es parte de la línea ganadora, se añade una clase adicional (winner-x o winner-o) para resaltar la celda.
Dentro del botón, si value no es null, se muestra un span con el símbolo correspondiente (✕ o ⭘) y las clases CSS adecuadas para el color y la animación si es ganador.

winnerClass se usa para aplicar el color del ganador al fondo de la celda ganadora, usando variables CSS definidas en index.css y Game.css.

symbol-winner aplica una animación en el tablero al símbolo ganador.

*/