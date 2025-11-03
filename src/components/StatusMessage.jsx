// Este componente muestra el mensaje debajo del tablero (turno, ganador, empate).
// Recibe las props: winner, isDraw, xIsNext

import React from "react";
import "../Board.css";

export default function StatusMessage({ winner, isDraw, xIsNext }) {
  return (
    <div className="status-message">
      {winner && (
        <div className="winner-message animate-winner">
          Ganador:{" "}
          <span
            className={`symbol ${winner === "✕" ? "symbol-x" : "symbol-o"}`}
          >
            {winner}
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
