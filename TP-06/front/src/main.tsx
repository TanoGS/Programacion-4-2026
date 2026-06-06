import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // Importamos BrowserRouter
import App from './App.tsx';
import './index.css';
import { ParticipantesProvider } from './context/ParticipantesProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ParticipantesProvider>
        <App />
      </ParticipantesProvider>
    </BrowserRouter>
  </StrictMode>,
);