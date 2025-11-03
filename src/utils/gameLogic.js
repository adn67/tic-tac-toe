/*
Función calculateWinner:
  - Recibe el array squares como parámetro
  - Define las combinaciones ganadoras en un array lines
  - Recorre cada combinación y verifica si las posiciones correspondientes en squares son iguales y no nulas
  - Si encuentra una combinación ganadora, retorna el símbolo del ganador (✕ o ⭘)
  - Si no hay ganador, retorna null
*/

export function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], // fila superior
    [3, 4, 5], // fila del medio
    [6, 7, 8], // fila inferior
    [0, 3, 6], // columna izquierda
    [1, 4, 7], // columna central
    [2, 5, 8], // columna derecha
    [0, 4, 8], // diagonal principal
    [2, 4, 6], // diagonal secundaria
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], winningLine: [a, b, c] }; // devuelve un objeto con el símbolo y las posiciones ganadoras
    }
  }

  return null; // si no hay ganador
}
