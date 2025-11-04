/* 
Componente RestartButton:
Botón para reiniciar el juego de Tatetí (Tres en línea)
No depende de otros componentes, de modo que solo importa sus propios estilos.
*/


import React from "react";
import "./RestartButton.css";


export default function RestartButton({ onRestart }) {
  return (
    <button className="restart-button" onClick={onRestart}>
      Reiniciar el juego
    </button>
  );
}

/*
Componente RestartButton:
  - Recibe una prop onRestart que es una función para reiniciar el juego
  - Renderiza un botón con la clase CSS "restart-button"
  - Al hacer clic en el botón, se ejecuta la función handleRestart pasada como prop
*/

