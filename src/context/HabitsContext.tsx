import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { habitsReducer } from '../reducers/habitsReducer';
import { Habit, HabitAction } from '../types/habits'; // <-- Берем типы отсюда

// Описываем, что будет храниться в контексте
interface HabitsContextType {
  habits: Habit[];
  dispatch: React.Dispatch<HabitAction>; // <-- Заменили any на HabitAction
}

// Создаем контекст (по умолчанию undefined)
const HabitsContext = createContext<HabitsContextType | undefined>(undefined);

// Провайдер, который оборачивает приложение
export const HabitsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [habits, dispatch] = useReducer(habitsReducer, []);

  return (
    <HabitsContext.Provider value={{ habits, dispatch }}>
      {children}
    </HabitsContext.Provider>
  );
};

// Удобный хук для использования контекста
export const useHabits = (): HabitsContextType => {
  const context = useContext(HabitsContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitsProvider');
  }
  return context;
};