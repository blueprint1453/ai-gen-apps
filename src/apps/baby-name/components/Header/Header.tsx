import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Header.module.css';

interface HeaderProps {
  onOpenSettings?: () => void;
}

const Header = ({ onOpenSettings }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/baby-name', label: '起名' },
    { path: '/baby-name/chat', label: '对话模式' },
    { path: '/baby-name/favorites', label: '收藏' },
    { path: '/baby-name/history', label: '历史' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.header
      className={styles.header}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
    >
      <div className={styles.headerInner}>
        <div className={styles.headerContent}>
          <Link to="/baby-name" className={styles.logo}>
            <span className={styles.logoIcon}>名</span>
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>宝宝起名</span>
              <span className={styles.logoSub}>赐子千金·不如赐子好名</span>
            </div>
          </Link>

          <nav className={`${styles.nav} ${mobileMenuOpen ? styles.open : ''}`}>
            <Link
              to="/"
              className={styles.backLink}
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
                {item.path === '/baby-name/chat' && (
                  <span className={styles.chatBadge} title="新增聊天对话功能">🆕</span>
                )}
              </Link>
            ))}
            {onOpenSettings && (
              <button
                className={styles.settingsBtn}
                onClick={() => {
                  onOpenSettings();
                  setMobileMenuOpen(false);
                }}
                title="API 设置"
              >
                ⚙
              </button>
            )}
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
