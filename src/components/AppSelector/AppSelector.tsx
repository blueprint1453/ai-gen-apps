import { Link } from 'react-router-dom';
import './AppSelector.css';

const AppSelector = () => {
  return (
    <div className="app-selector">
      <div className="app-selector-container">
        <h1 className="app-selector-title">My App</h1>
        <p className="app-selector-subtitle">选择一个应用开始使用</p>
        
        <div className="app-cards">
          <Link to="/color-art" className="app-card">
            <div className="app-card-icon">🎨</div>
            <h2 className="app-card-title">Color Art</h2>
            <p className="app-card-description">
              颜色艺术工坊 - 颜色格式转换、调色板、渐变色、阴影效果工具
            </p>
            <div className="app-card-features">
              <span className="feature-tag">颜色转换</span>
              <span className="feature-tag">调色板</span>
              <span className="feature-tag">渐变色</span>
            </div>
          </Link>

          <Link to="/poker-master" className="app-card">
            <div className="app-card-icon">🃏</div>
            <h2 className="app-card-title">Poker Master</h2>
            <p className="app-card-description">
              扑克大师 - 德州扑克学习工具、策略分析、概率计算器
            </p>
            <div className="app-card-features">
              <span className="feature-tag">牌型学习</span>
              <span className="feature-tag">策略分析</span>
              <span className="feature-tag">胜率计算</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AppSelector;
