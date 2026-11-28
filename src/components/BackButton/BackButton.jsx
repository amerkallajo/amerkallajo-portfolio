import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLang } from '../../i18n/useLang.js';
import styles from './BackButton.module.css';

function BackButton() {
  const { t, home, dir } = useLang();
  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ delay: 0.2 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link to={home} className={styles.backButton} aria-label={t.backLabel}>
        <span className={styles.arrow}>{dir === 'rtl' ? '→' : '←'}</span>
        <span className={styles.label}>{t.back}</span>
      </Link>
    </motion.div>
  );
}

export default BackButton;
