import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

// Pré-renderização da landing no build (plugin em vite.config.ts): o HTML vai para dentro do #root do dist/index.html.
// Tem que ser a mesma árvore do main.tsx, para a hidratação bater.
export const render = () => renderToString(
  <StrictMode>
    <App />
  </StrictMode>,
);
