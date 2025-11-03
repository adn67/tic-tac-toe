// Este componente representa el tablero del juego de Tatetí (Tres en línea)
// Contiene la lógica del juego y renderiza los 9 <Square />.

/*
Concretamente, Board.jsx se encarga de:

    · Mantener el estado del juego (squares, xIsNext)
    · Manejar la lógica de turnos, reinicio y detección de ganador/empate
    · Renderizar los componentes Square, StatusMessage y RestartButton
*/

import { useState, useEffect } from "react";
import Square from "./Square";
import StatusMessage from "./StatusMessage";
import RestartButton from "./RestartButton";
import { calculateWinner } from "../utils/gameLogic";
import confetti from "canvas-confetti";
import "../Board.css";

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));

  /*
Estado del tablero:
Utilizamos el hook useState para mantener el estado del tablero
Creamos un array de 9 posiciones inicializadas con null
  squares contiene el estado actual
  setSquares es la función para actualizar el estado
*/

  const [xIsNext, setXIsNext] = useState(true);
  /*
Estado del turno del jugador:
Utilizamos otro hook useState para llevar el control de los turnos:
  xIsNext es un booleano que indica si le toca a ✕ (true) o a ⭘ (false).
  setXIsNext es la función para cambiar de turno.
*/

  const result = calculateWinner(squares);
  const winner = result?.winner; // ganador
  const winningLine = result?.winningLine || []; // línea ganadora
  const isDraw = squares.every((square) => square !== null) && !winner; // empate

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares) || isDraw) return; // Si la casilla ya está ocupada, no hace nada (evita sobreescribir); también evita que se siga jugando si ya hay un ganador (o si se empata, lo que sería superfluo porque ya estaría ocupado todo el tablero)
    const nextSquares = squares.slice(); // Crea una copia del array squares
    nextSquares[i] = xIsNext ? "✕" : "⭘"; // marca según el turno
    setSquares(nextSquares); // Actualiza el estado del tablero
    setXIsNext(!xIsNext); // Cambia de turno alternando el valor de xIsNext
  }

  /*
  Condición de empate: todas las casillas están llenas y no hay ganador
  
  La expresión isDraw:
  - Utiliza el método every para verificar si todas las casillas están ocupadas (no son null)
  - Verifica que no haya un ganador (!winner)
  - Si ambas condiciones se cumplen, isDraw será true, indicando un empate
  */

  function handleRestart() {
    setSquares(Array(9).fill(null)); // Reinicia el tablero a su estado inicial
    setXIsNext(true); // Turno al jugador ✕
  }

  /*
Función handleReset:
  - Reinicia el estado del tablero a un array de 9 posiciones vacías (con null)
  - Reinicia el turno al jugador ✕ estableciendo xIsNext a true
*/

  useEffect(() => {
    if (winner) {
      confetti({
        particleCount: 250,
        spread: 120,
        origin: { x: 0.5, y: 0.7 },
      });
    }
  }, [winner]);

  /*
Efecto de confeti al ganar:
  - Utiliza el hook useEffect para ejecutar un efecto secundario cuando cambia el valor de winner
  - Si hay un ganador (winner no es null), se dispara la función confetti para mostrar una animación de confeti en la pantalla
  - El efecto depende de la variable winner, por lo que se ejecuta cada vez que hay un cambio en el ganador
*/


useEffect(() => {
  if (winner === "✕") {
    document.documentElement.style.setProperty("--color-winner", "var(--color-x)");
    document.documentElement.style.setProperty("--color-winner-light", "var(--color-x-light)");
  } else if (winner === "⭘") {
    document.documentElement.style.setProperty("--color-winner", "var(--color-o)");
    document.documentElement.style.setProperty("--color-winner-light", "var(--color-o-light)");
  }
}, [winner]);
/*
Efecto de cambio de color, actualiza las variables globales cada vez que hay un ganador:

  - Utiliza el hook useEffect para cambiar las variables CSS personalizadas basadas en el ganador
  - Si el ganador es "✕", establece las variables CSS para reflejar el color asociado a ✕
  - Si el ganador es "⭘", establece las variables CSS para reflejar el color asociado a ⭘
  - El efecto depende de la variable winner, por lo que se ejecuta cada vez que hay un cambio en el ganador

*/


  // Renderizado del componente, con asignación condicional de clases CSS en cada celda:
  return (
    <>
      <div className="board">
        {squares.map((value, index) => (
          <Square
            key={index}
            value={squares[index]}
            onClick={() => handleClick(index)}
            isWinner={winningLine.includes(index)}
            winnerSymbol={winner}
          />
        ))}
      </div>

      <StatusMessage winner={winner} isDraw={isDraw} xIsNext={xIsNext} />

      {(winner || isDraw) && <RestartButton onRestart={handleRestart} />}
    </>
  );
}

/*

El componente renderiza un div con clase "board"

· Utiliza map para crear 9 botones a partir del array squares

- Cada botón:
  · Tiene una key única (el índice)
  · Tiene la clase "square"
  · Maneja clicks con una función que llama a handleClick
  · Muestra el valor correspondiente del elemento del array squares (✕, ⭘ o nada)

 */



  /*

Qué hace cada componente:

- App.jsx solo se encarga de renderizar el juego.
- Game.jsx organiza la vista general.
- Board.jsx maneja la lógica del juego.

*/



/*

4) Board.jsx maneja el estado y la lógica del juego, y delega la UI a componentes especializados.

En este componente se podría agregar lógica avanzada (CPU, dificultad).

Cada uno de los componentes importados en Board.jsx tiene una única responsabilidad:

    · Square: representa una celda.
    · StatusMessage: muestra el estado del juego.
    · RestartButton: reinicia la partida.

*/