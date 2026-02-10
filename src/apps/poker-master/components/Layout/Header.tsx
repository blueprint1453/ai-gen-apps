import { useTheme } from '@poker-master/contexts/ThemeContext';
import { ThemeMode } from '@poker-master/types/types';
import './Header.css';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <span className="logo-icon">♠️</span>
          <h1>Poker Master</h1>
          <span className="logo-subtitle">扑克大师</span>
        </div>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="切换主题"
        >
          {theme === ThemeMode.LIGHT ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
};

export default Header;