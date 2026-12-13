import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './HabitList.module.scss';
import HabitButton from '../HabitButton';
import { Habit } from '../../types/habits';
import { FaTrash, FaCheck, FaEdit, FaTimes } from 'react-icons/fa';

interface HabitListProps {
  habits: Habit[];
  onMark: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
  loadingId?: number | null;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, x: -100, transition: { duration: 0.3 } }
};

const HabitList: React.FC<HabitListProps> = ({ habits, onMark, onDelete, onEdit, loadingId }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  // Запуск редактирования
  const handleEditStart = (habit: Habit) => {
    setEditingId(habit.id);
    setEditValue(habit.name);
  };

  // Сохранение изменений
  const handleEditSave = (id: number) => {
    if (editValue.trim() && editValue.trim() !== habits.find(h => h.id === id)?.name) {
      onEdit(id, editValue.trim());
    }
    setEditingId(null);
  };

  // Отмена редактирования
  const handleEditCancel = () => {
    setEditingId(null);
    setEditValue('');
  };

  // Обработка клавиш в input
  const handleKeyDown = (e: React.KeyboardEvent, id: number) => {
    if (e.key === 'Enter') {
      handleEditSave(id);
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  return (
    <motion.div
      className={styles.habitContainer}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence>
        {habits.map((habit) => (
          <motion.div
            key={habit.id}
            className={styles.habitCard}
            variants={itemVariants}
            layout
            // Отключаем hover-эффект во время редактирования
            whileHover={{ scale: editingId === habit.id ? 1 : 1.03, y: editingId === habit.id ? 0 : -5 }}
            exit="exit"
          >
            {/* --- РЕЖИМ РЕДАКТИРОВАНИЯ --- */}
            {editingId === habit.id ? (
              <div 
               className={styles.editContainer}>
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, habit.id)}
                  className={styles.editInput}
                  autoFocus
                  placeholder="Новое название..."
                />
                <div className={styles.editActions}>
                  <button onClick={() => handleEditSave(habit.id)} className={styles.saveBtn} title="Сохранить">
                    {React.createElement(FaCheck as any)}
                  </button>
                  <button onClick={handleEditCancel} className={styles.cancelBtn} title="Отменить">
                    {React.createElement(FaTimes as any)}
                  </button>
                </div>
              </div>
            ) : (
              /* --- РЕЖИМ ПРОСМОТРА --- */
              <div 
                className={styles.nameWrapper} 
                onDoubleClick={() => handleEditStart(habit)} // Изменено на двойной клик!
                title="Двойной клик для редактирования"
              >
                <span className={styles.habitName}>{habit.name}</span>
                {React.createElement(FaEdit as any, {
                  className: styles.editIcon,
        
                  onClick: () => handleEditStart(habit)
                })}
              </div>
            )}
            
            <span className={styles.habitProgress}>Прогресс: {habit.progress}%</span>
            
            <div className={styles.buttonGroup}>
              <HabitButton 
                text={React.createElement(FaTrash as any)} 
                onClick={() => onDelete(habit.id)} 
                className={styles.deleteButton} 
              />
              <HabitButton 
                text={
                  loadingId === habit.id ? "Сохранение..." : (
                    <>
                      {React.createElement(FaCheck as any)} <span style={{ marginLeft: '6px' }}>Отметить</span>
                    </>
                  )
                } 
                onClick={() => onMark(habit.id)} 
                className={styles.habitButton} 
                disabled={loadingId === habit.id || editingId === habit.id} // Блокируем, если идет редактирование
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default HabitList;