// Este es el punto de entrada principal de la aplicación React.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


/*

1) main.jsx es el punto de entrada donde se monta la app en el DOM.

Importa App.jsx, que actúa como el componente raíz, ideal para envolver la aplicación y manejar rutas, temas, contexto global, etc.

*/