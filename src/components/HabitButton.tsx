import React from 'react';
import { motion } from 'framer-motion';
import styles from './HabitButton.module.scss';

interface HabitButtonProps {
  text: React.ReactNode;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
}

const HabitButton: React.FC<HabitButtonProps> = ({ 
  text, 
  onClick, 
  className, 
  disabled 
}) => {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`${styles.button} ${className || ''}`} // Вернули классы!
      whileHover={!disabled ? { scale: 1.05 } : {}} // Отключаем анимацию, если кнопка заблокирована
      whileTap={!disabled ? { scale: 0.95 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 17 }} // Делаем пружинистый эффект
    >
      {text}
    </motion.button>
  );
};

export default HabitButton;