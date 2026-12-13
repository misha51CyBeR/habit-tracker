import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.scss';
import App from './App';
import { HabitsProvider } from './context/HabitsContext'; // <-- Импорт

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <HabitsProvider> {/* <-- Оборачиваем */}
      <App />
    </HabitsProvider>
  </React.StrictMode>
);