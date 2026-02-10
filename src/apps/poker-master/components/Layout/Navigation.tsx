import { NavLink } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const navItems = [
    { path: '/', label: '切换应用', icon: '←' },
    { path: '/poker-master', label: '首页', icon: '🏠' },
    { path: '/poker-master/hand-ranks', label: '牌型大小', icon: '🃏' },
    { path: '/poker-master/glossary', label: '术语词典', icon: '📖' },
    { path: '/poker-master/strategies', label: '常用策略', icon: '🎯' },
    { path: '/poker-master/probability', label: '手牌概率', icon: '📊' },
    { path: '/poker-master/calculator', label: '胜率计算', icon: '🧮' },
    { path: '/poker-master/factors', label: '影响因素', icon: '⚡' },
  ];

  return (
    <nav className="navigation">
      <div className="container">
        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
                end={item.path === '/poker-master'}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;