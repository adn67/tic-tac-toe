// Este es el componente raíz de la aplicación React que renderiza el tablero del juego.
// App es el punto de entrada. Necesita importar el tablero y los estilos globales.

import Game from "./components/Game/Game";
import "./index.css";
import "./styles/animations.css";

export default function App() {
  return <Game />;
}

/*

Qué hace cada componente:

- App.jsx solo se encarga de renderizar el juego (componente Game).
- Game.jsx organiza la vista general (renderiza Board).
- Board.jsx maneja la lógica del juego (renderiza Square, StatusMessage, y RestartButton).

*/

/*

2) Componente App:
  - Importa y renderiza el componente Game:
    App.jsx delega la lógica del juego a Game.jsx, manteniéndose limpio.

Esto permite escalar fácilmente la aplicación si posteriormente deseáramos agregar otras vistas (menú, configuración, etc.).

En este componente se podría agregar contexto global (tema, idioma, estadísticas).

*/

/*

Aunque técnicamente podríamos fusionar los componentes Game y App, mantenerlos separados nos da:

    - Flexibilidad para escalar.
    - Claridad en la organización.
    - Modularidad para pruebas y mantenimiento.

*/
