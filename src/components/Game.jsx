/*
Este es un componente contenedor que organiza la vista general del juego. Su única responsabilidad es renderizar el tablero y los elementos asociados, como el mensaje de estado y el botón de reinicio. En proyectos más grandes, este patrón se usa para manejar múltiples pantallas, modos de juego, estadísticas, etc.

*/

import Board from "./Board";
import "../Board.css"; // Para que este componente maneje los estilos globales del juego

export default function Game() {
  return (
    <div className="game-container">
      <div className="top-section">
        <h1 className="title">Tatetí</h1>
        <Board />
      </div>
      <div className="bottom-section">
        {/* StatusMessage y RestartButton ya están dentro de Board */}
      </div>
    </div>
  );
}

/*
Qué hace cada componente:

- App.jsx solo se encarga de renderizar el juego.
- Game.jsx organiza la vista general.
- Board.jsx maneja la lógica del juego.
*/

/*
3) Componente Game:
  - Importa y renderiza el componente Board
  - Aplica estilos globales al contenedor del juego mediante la clase CSS "game-container"

Game.jsx organiza la vista general (título, layout) y delega la lógica del juego a Board.
Esto separa la presentación general del juego de su funcionamiento interno.


En este componente se podría agregar un selector de modo de juego, historial, contador de victorias.

*/

/*

Aunque técnicamente podríamos fusionar los componentes Game y App, mantenerlos separados nos da:

    - Flexibilidad para escalar.
    - Claridad en la organización.
    - Modularidad para pruebas y mantenimiento.

*/
