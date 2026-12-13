import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './HabitsPage.module.scss';
import Header from '../../components/Header';
import HabitForm from '../../components/HabitForm/HabitForm';
import HabitList from '../../components/HabitList/HabitList';
import { habitsApi } from '../../services/api';
import { useHabits } from '../../context/HabitsContext';

const HabitsPage: React.FC = () => {
  // Получаем данные и dispatch из контекста (загрузка происходит в HabitsProvider)
  const { habits, dispatch } = useHabits();
  
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const addHabit = async (name: string) => {
    try {
      setError(null);
      const newHabit = await habitsApi.addHabit(name);
      // ИСПРАВЛЕНО: передаем объект habit
      dispatch({ type: 'ADD_HABIT', habit: newHabit });
    } catch (error) {
      setError('Ошибка добавления привычки.');
    }
  };

  const markHabit = async (id: number) => {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    const newProgress = Math.min(habit.progress + 10, 100);
    
    try {
      setError(null);
      setActionLoading(id);
      await habitsApi.updateHabit(id, newProgress);
      dispatch({ type: 'UPDATE_HABIT', id, progress: newProgress });
    } catch (error) {
      setError('Ошибка обновления прогресса.');
    } finally {
      setActionLoading(null);
    }
  };

  const deleteHabit = async (id: number) => {
    try {
      setError(null);
      await habitsApi.deleteHabit(id);
      dispatch({ type: 'DELETE_HABIT', id });
    } catch (error) {
      setError('Ошибка удаления привычки.');
    }
  };

  const editHabit = async (id: number, name: string) => {
    try {
      setError(null);
      await habitsApi.updateHabitName(id, name);
      dispatch({ type: 'EDIT_HABIT_NAME', id, name });
    } catch (error) {
      setError('Ошибка редактирования привычки.');
    }
  };

  return (
    <motion.div 
      className={styles.habitsPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      
      <motion.h1 
        className={styles.title}
        initial={{ opacity: 0, y: -20 }} // ИСПРАВЛЕНО: падало с 10000
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Ваши привычки
      </motion.h1>
      <p className={styles.description}>Отслеживайте свои привычки и достигайте целей!</p>

      {/* Плашка с ошибкой */}
      <AnimatePresence>
        {error && (
          <motion.div 
            className={styles.errorMessage}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <span className={styles.errorIcon}>⚠️</span>
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <HabitForm onAdd={addHabit} />
      
      <HabitList 
        habits={habits} 
        onMark={markHabit} 
        onDelete={deleteHabit} 
        onEdit={editHabit}
        loadingId={actionLoading} // Вернули индикатор загрузки!
      />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ marginTop: '2rem' }}
      >
        <NavLink to="/stats" className={styles.statsButton}> {/* ИСПРАВЛЕНО: statsButton */}
          Посмотреть статистику
        </NavLink>
      </motion.div>
    </motion.div>
  );
};

export default HabitsPage; // ИСПРАВЛЕНО: добавлен экспорт