import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Header.module.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/color-art', label: '首页' },
    { path: '/color-art/converter', label: '格式转换' },
    { path: '/color-art/colors', label: '颜色库' },
    { path: '/color-art/gradients', label: '渐变色' },
    { path: '/color-art/shadows', label: '阴影' },
    { path: '/color-art/favorites', label: '收藏' },
    { path: '/color-art/history', label: '历史' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.header
      className={styles.header}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
    >
      <div className="container">
        <div className={styles.headerContent}>
          <Link to="/color-art" className={styles.logo}>
            <div className={styles.logoIcon}>🎨</div>
            <span>Color Art</span>
          </Link>

          <nav className={`${styles.nav} ${mobileMenuOpen ? styles.open : ''}`}>
            <Link
              to="/"
              className={styles.navLink}
              onClick={() => setMobileMenuOpen(false)}
              title="返回应用选择页"
            >
              ← 切换应用
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`${styles.navLink} ${isActive(item.path) ? styles.active : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className={styles.mobileMenuButton}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
