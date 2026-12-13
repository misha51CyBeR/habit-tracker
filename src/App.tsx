import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import HabitsPage from './pages/HabitsPage/HabitsPage';
import StatsPage from './pages/StatsPage/StatsPage';
import { HabitsProvider } from './context/HabitsContext'; // Импорт провайдера

const App: React.FC = () => {
  return (
    <HabitsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/habits" element={<HabitsPage />} />
          {/* Исправлено: рендерим просто StatsPage, так как она берет данные из контекста */}
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </BrowserRouter>
    </HabitsProvider>
  );
};

export default App; // Исправлено: export default