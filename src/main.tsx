import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/chango/latin-400.css';
import '@fontsource-variable/grandstander';
import '@fontsource/andika/latin-400.css';
import '@fontsource/andika/latin-700.css';
import './styles/global.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
