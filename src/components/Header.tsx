import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom'; // Добавим ссылки для навигации
import styles from './Header.module.scss'; // Не забываем про стили!

const Header: React.FC = () => {
  return (
    <motion.header 
      className={styles.header} // <-- Вернули класс
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }} // Плавное выезжание сверху
    >
      <motion.h1
        className={styles.title} // <-- Вернули класс
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }} // Эффект пружины для заголовка
      >
        Habit Tracker
      </motion.h1>
    </motion.header>
  );
};

export default Header;