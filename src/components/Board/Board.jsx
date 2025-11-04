// Este componente representa el tablero del juego de Tatetí (Tres en línea)

/*
Concretamente, Board.jsx es un componente visual puro que:

 · Recibe squares, handleClick, winningLine y winnerSymbol como props
 · Renderiza las celdas (Square)
 · No contiene lógica de estado ni funciones propias

*/

import Square from "../Square/Square";
import "./Board.css";

export default function Board({ squares, handleClick, winningLine, winnerSymbol }) {
  return (
    <div className="board">
      {squares.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => handleClick(index)}
          isWinner={winningLine.includes(index)}
          winnerSymbol={winnerSymbol}
        />
      ))}
    </div>
  );
}


/*
El componente Board recibe las siguientes props:

 · squares: un array de 9 elementos que representa el estado actual del tablero (✕, ⭘ o null).
 · handleClick: una función que se llama cuando se hace clic en una celda.
 · winningLine: un array con los índices de las celdas que forman la línea ganadora.
 · winnerSymbol: el símbolo del ganador (✕ o ⭘), usado para resaltar las celdas ganadoras.

Este componente renderiza una cuadrícula de 3x3 usando CSS Grid, donde cada celda es un componente Square.
Cada Square recibe su valor, la función onClick para manejar los clics, y un booleano isWinner que indica si la celda forma parte de la línea ganadora.
*/