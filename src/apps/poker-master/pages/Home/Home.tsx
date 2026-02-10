import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  // 手牌强度等级（1-9，9最强）
  const getHandStrength = (hand: string): number => {
    const strengthMap: { [key: string]: number } = {
      // 超强牌 (9)
      'AA': 9, 'KK': 9, 'QQ': 9, 'AKs': 9,
      // 强牌 (8)
      'JJ': 8, 'AQs': 8, 'AKo': 8, 'TT': 8,
      // 中强牌 (7)
      'AJs': 7, 'KQs': 7, 'AQo': 7, '99': 7,
      // 中等牌 (6)
      'ATs': 6, 'KJs': 6, 'QJs': 6, 'JTs': 6, 'AJo': 6, 'KQo': 6, '88': 6,
      // 中弱牌 (5)
      'A9s': 5, 'KTs': 5, 'QTs': 5, 'T9s': 5, 'ATo': 5, 'KJo': 5, '77': 5,
      // 弱牌 (4)
      'A8s': 4, 'K9s': 4, 'Q9s': 4, 'J9s': 4, 'T8s': 4, '98s': 4, 'KTo': 4, '66': 4,
      // 边缘牌 (3)
      'A7s': 3, 'A6s': 3, 'K8s': 3, 'Q8s': 3, 'J8s': 3, 'T7s': 3, '97s': 3, '87s': 3, '76s': 3, 'A9o': 3, 'QJo': 3, '55': 3,      // 投机牌 (2)
      'A5s': 2, 'A4s': 2, 'A3s': 2, 'A2s': 2, 'K7s': 2, 'Q7s': 2, 'J7s': 2, 'T6s': 2, '96s': 2, '86s': 2, '75s': 2, '65s': 2, '54s': 2, 'A8o': 2, 'K9o': 2, '44': 2,
      // 弱投机牌 (1)
      'K6s': 1, 'K5s': 1, 'K4s': 1, 'K3s': 1, 'K2s': 1, 'Q6s': 1, 'Q5s': 1, 'Q4s': 1, 'Q3s': 1, 'Q2s': 1,
      'J6s': 1, 'J5s': 1, 'J4s': 1, 'J3s': 1, 'J2s': 1, 'T5s': 1, 'T4s': 1, 'T3s': 1, 'T2s': 1,
      '95s': 1, '94s': 1, '93s': 1, '92s': 1, '85s': 1, '84s': 1, '83s': 1, '82s': 1,
      '74s': 1, '73s': 1, '72s': 1, '64s': 1, '63s': 1, '62s': 1, '53s': 1, '52s': 1, '43s': 1, '42s': 1, '32s': 1,
      'A7o': 1, 'A6o': 1, 'A5o': 1, 'A4o': 1, 'A3o': 1, 'A2o': 1,
      'K8o': 1, 'K7o': 1, 'K6o': 1, 'K5o': 1, 'K4o': 1, 'K3o': 1, 'K2o': 1,
      'Q9o': 1, 'Q8o': 1, 'Q7o': 1, 'Q6o': 1, 'Q5o': 1, 'Q4o': 1, 'Q3o': 1, 'Q2o': 1,
      'J9o': 1, 'J8o': 1, 'J7o': 1, 'J6o': 1, 'J5o': 1, 'J4o': 1, 'J3o': 1, 'J2o': 1,
      'T9o': 1, 'T8o': 1, 'T7o': 1, 'T6o': 1, 'T5o': 1, 'T4o': 1, 'T3o': 1, 'T2o': 1,
      '98o': 1, '97o': 1, '96o': 1, '95o': 1, '94o': 1, '93o': 1, '92o': 1,
      '87o': 1, '86o': 1, '85o': 1, '84o': 1, '83o': 1, '82o': 1,
      '76o': 1, '75o': 1, '74o': 1, '73o': 1, '72o': 1,
      '65o': 1, '64o': 1, '63o': 1, '62o': 1,
      '54o': 1, '53o': 1, '52o': 1,
      '43o': 1, '42o': 1,
      '32o': 1,
      '33': 1, '22': 1,
    };
    return strengthMap[hand] || 1;
  };

  // 生成手牌范围表
  const ranks = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
  const handRangeTable = ranks.map((row, rowIndex) =>
    ranks.map((col, colIndex) => {
      let hand = '';
      if (rowIndex === colIndex) {
        // 对子
        hand = `${row}${row}`;
      } else if (rowIndex < colIndex) {
        // 同花（suited）- 右上角
        hand = `${row}${col}s`;
      } else {
        // 不同花（offsuit）- 左下角
        hand = `${col}${row}o`;
      }
      return {
        hand,
        strength: getHandStrength(hand),
      };
    })
  );

  const features = [
    {
      icon: '🃏',
      title: '牌型大小',
      description: '学习所有德州扑克牌型的排序和比较规则',
      link: '/poker-master/hand-ranks',
      color: '#2c5f2d',
    },
    {
      icon: '📖',
      title: '术语词典',
      description: '掌握专业术语的中英文对照和含义',
      link: '/poker-master/glossary',
      color: '#1976d2',
    },
    {
      icon: '🎯',
      title: '常用策略',
      description: '学习从基础到高级的实战策略技巧',
      link: '/poker-master/strategies',
      color: '#f57c00',
    },
    {
      icon: '📊',
      title: '手牌概率',
      description: '了解各种手牌组合的出现概率',
      link: '/poker-master/probability',
      color: '#7b1fa2',
    },
    {
      icon: '🧮',
      title: '胜率计算',
      description: '实时计算手牌在不同阶段的胜率',
      link: '/poker-master/calculator',
      color: '#c62828',
    },
    {
      icon: '⚡',
      title: '影响因素',
      description: '分析影响德州扑克取胜的关键因素',
      link: '/poker-master/factors',
      color: '#00796b',
    },
  ];

  return (
    <div className="home">
      <section className="hero">
        <h1 className="hero-title">
          <span className="hero-icon">♠️♥️♦️♣️</span>
          <br />
          Poker Master
        </h1>
        <p className="hero-subtitle">德州扑克学习辅助工具</p>
        <p className="hero-description">
          系统学习德州扑克知识，掌握专业术语和策略，
          <br />
          通过科学的概率计算提升决策能力
        </p>
      </section>

      <section className="hand-range-section">
        <h2 className="section-title">起手牌强度分布表</h2>
        <p className="section-description">
          下表展示了所有169种起手牌组合的相对强度。对角线为对子，右上角为同花牌（s），左下角为不同花牌（o）。
          颜色越深表示牌力越强。
        </p>
        <div className="hand-range-container card">
          <div className="hand-range-table">
            {handRangeTable.map((row, rowIndex) => (
              <div key={rowIndex} className="hand-range-row">
                {row.map((cell, colIndex) => (
                  <div
                    key={colIndex}
                    className={`hand-range-cell strength-${cell.strength}`}
                    title={`${cell.hand} - 强度: ${cell.strength}/9`}
                  >
                    <span className="hand-text">{cell.hand}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="hand-range-legend">
            <h3>图例说明</h3>
            <div className="legend-items">
              <div className="legend-item">
                <div className="legend-color strength-9"></div>
                <span>超强牌 (9)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color strength-8"></div>
                <span>强牌 (8)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color strength-7"></div>
                <span>中强牌 (7)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color strength-6"></div>
                <span>中等牌 (6)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color strength-5"></div>
                <span>中弱牌 (5)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color strength-4"></div>
                <span>弱牌 (4)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color strength-3"></div>
                <span>边缘牌 (3)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color strength-2"></div>
                <span>投机牌 (2)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color strength-1"></div>
                <span>弱投机牌 (1)</span>
              </div>
            </div>
            <div className="legend-notes">
              <p><strong>s</strong> = 同花（suited）</p>
              <p><strong>o</strong> = 不同花（offsuit）</p>
              <p><strong>对角线</strong> = 对子（pocket pairs）</p>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">核心功能</h2>
        <div className="features-grid">
          {features.map((feature) => (
            <Link
              key={feature.link}
              to={feature.link}
              className="feature-card"
              style={{ '--feature-color': feature.color } as React.CSSProperties}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <span className="feature-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="intro">
        <div className="intro-content card">
          <h2>关于 Poker Master</h2>
          <p>
            Poker Master（扑克大师）是一款专为德州扑克玩家设计的技能辅助应用。
            无论你是初学者还是进阶玩家，都能在这里找到系统的学习资源和实用工具。
          </p>
          <ul className="intro-list">
            <li>📚 完整的知识体系：从基础牌型到高级策略</li>
            <li>🔢 精确的数学计算：概率分析和胜率评估</li>
            <li>💡 实战导向：所有内容都基于实战场景</li>
            <li>🎨 优雅的界面：支持深色模式，响应式设计</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Home;