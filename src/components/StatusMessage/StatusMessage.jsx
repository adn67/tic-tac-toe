// Este componente muestra el mensaje debajo del tablero (turno, ganador, empate).
// Recibe las props: winner, isDraw, xIsNext
// StatusMessage.jsx no depende de otros componentes, de modo que solo importa sus propios estilos.

import React from "react";
import "./StatusMessage.css";
//import "../../styles/animations.css";

export default function StatusMessage({ winner, isDraw, xIsNext }) {
  return (
    <div className="status-message">
      {winner && (
        <div className="winner-message animate-winner">
          Ganador:{" "}
          <span
            className={`symbol 
              ${winner.symbol === "✕" ? "symbol-x" : "symbol-o"}`}
          >
            {winner.symbol}
          </span>
        </div>
      )}
      {!winner && !isDraw && (
        <div className="turn-message">
          Turno de:{" "}
          <span className={`symbol ${xIsNext ? "symbol-x" : "symbol-o"}`}>
            {xIsNext ? "✕" : "⭘"}
          </span>
        </div>
      )}
      {isDraw && <div className="draw-message">¡Empate!</div>}
    </div>
  );
}

/*
El mensaje que anuncia el ganador se muestra del color correspondiente, usando la clase CSS "symbol-x" o "symbol-o" para aplicar el color adecuado.

El turno se indica con el símbolo correspondiente, usando la clase CSS "symbol-x" o "symbol-o" para aplicar el color adecuado.
*/

/*
La función StatusMessage recibe las siguientes props:
  · winner: el símbolo del ganador (✕ o ⭘) o null si no hay ganador aún.
  · isDraw: booleano que indica si el juego terminó en empate.
  · xIsNext: booleano que indica si es el turno del jugador "✕".

Dependiendo del estado del juego, el componente renderiza uno de los siguientes mensajes:

  · Si hay un ganador (winner no es null), muestra "Ganador: ✕" o "Ganador: ⭘" con el símbolo coloreado.
  · Si no hay ganador y no hay empate (isDraw es false), muestra "Turno de: ✕" o "Turno de: ⭘" con el símbolo coloreado.
  · Si hay empate (isDraw es true), muestra "¡Empate!".
  
  */
