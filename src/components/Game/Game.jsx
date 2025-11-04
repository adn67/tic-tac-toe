/*
Componente Game:
  - Maneja el estado del juego (squares, xIsNext)
  - Calcula el ganador y si hay empate
  - Define las funciones handleClick y handleRestart
  - Renderiza el título, StatusMessage, Board y RestartButton
*/

import { useState } from "react";
import Board from "../Board/Board";
import StatusMessage from "../StatusMessage/StatusMessage";
import RestartButton from "../RestartButton/RestartButton";
import Confetti from "react-confetti";
import "./Game.css";
//import "../../styles/animations.css";

/*
Usamos useState para manejar el estado del juego. Mantenemos el estado de las celdas del tablero (squares) y de qué jugador es el siguiente (xIsNext).

La función handleClick actualiza el estado cuando un jugador hace clic en una celda, y la función handleRestart reinicia el juego.

El componente renderiza el título del juego, el mensaje de estado (turno, ganador, empate), el tablero y el botón de reinicio cuando corresponde.

*/

export default function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(Boolean);
  const winningLine = winner?.line || [];

    const winnerClass =
    winner?.symbol === "✕" ? "winner-x" :
    winner?.symbol === "◯" ? "winner-o" :
    "";

 function handleClick(index) {
    if (squares[index] || winner) return;
    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? "✕" : "◯";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }


  /*
La función Game define la lógica principal del juego de Tatetí (Tres en línea).

Usa el hook useState para crear dos estados:
 · squares: un array de 9 elementos que representa el tablero (inicialmente vacío).
 · xIsNext: un booleano que indica si el próximo jugador es "✕" (true) o "⭘" (false).

Luego, calcula si hay un ganador llamando a la función calculateWinner con el estado squares.
También verifica si hay un empate comprobando si todas las celdas están llenas y no hay ganador.

La función handleClick maneja los clics en las celdas del tablero:
 · Si la celda ya está ocupada o ya hay un ganador, no hace nada.

*/

  /*
La constante nextSquares crea una copia del array squares usando el método slice(). Esto es importante porque en React no debemos mutar directamente el estado.
    const nextSquares = squares.slice();

Luego, asignamos el símbolo del jugador actual ("✕" o "⭘") a la celda correspondiente en nextSquares.
    nextSquares[index] = xIsNext ? "✕" : "◯";

Finalmente, actualizamos el estado llamando a las funciones setSquares y setXIsNext para reflejar el nuevo estado del juego.
    setSquares(nextSquares);
    setXIsNext(!xIsNext); 
*/

function handleRestart() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }


  /*
La función handleRestart reinicia el juego estableciendo el estado squares a un array vacío y xIsNext a true.

setSquares(Array(9).fill(null)) crea un nuevo array de 9 elementos, todos inicializados a null, representando un tablero vacío.

setXIsNext(true) establece que el jugador "✕" será el próximo en jugar después del reinicio.

*/

return (
    <div className={`game-container ${winnerClass}`}>
      {winner && <Confetti />}
      <div className="top-section">
        <h1 className="title">Tatetí</h1>
        <StatusMessage winner={winner} isDraw={isDraw} xIsNext={xIsNext} />
        <Board
          squares={squares}
          handleClick={handleClick}
          winningLine={winningLine}
          winnerSymbol={winner?.symbol}
        />
        <div/>
        {(winner || isDraw) && <RestartButton onRestart={handleRestart} />}
      </div>
    </div>
  );
}


/*
Explicación del renderizado:

El componente Game renderiza una estructura principal con la clase CSS "game-container".

Dentro de esta estructura, hay una sección superior ("top-section") que contiene:

 · Un título del juego "Tatetí".
 · El componente StatusMessage, que muestra el estado actual del juego (turno, ganador, empate) pasando las props winner, isDraw y xIsNext.
 · El componente Board, que representa el tablero del juego, pasando las props squares, handleClick, winningLine y winnerSymbol.
 · El componente RestartButton, que solo se muestra si hay un ganador o un empate, pasando la función handleRestart como prop onRestart.

Finalmente, hay una sección inferior ("bottom-section") reservada para futuras extensiones del juego.

*/

// Función auxiliar para detectar ganador
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // filas
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columnas
    [0, 4, 8],
    [2, 4, 6], // diagonales
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { symbol: squares[a], line };
    }
  }
  return null;
}


/*
La función claculateWinner toma un array squares que representa el estado actual del tablero.

Define todas las combinaciones posibles de líneas ganadoras (filas, columnas y diagonales) en el array lines.
Luego, itera sobre cada línea y verifica si las celdas correspondientes contienen el mismo símbolo (✕ o ⭘) y no están vacías.

 · Si encuentra una línea ganadora, devuelve un objeto con el símbolo del ganador y la línea ganadora.
 · Si no hay ganador, devuelve null.
*/
