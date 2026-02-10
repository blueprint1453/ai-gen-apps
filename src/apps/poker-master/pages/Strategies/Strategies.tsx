import { useState, useMemo } from 'react';
import { Strategy, StrategyCategory } from '@poker-master/types/types';
import {
  STRATEGIES,
  getStrategiesByCategory,
  getStrategiesByDifficulty,
  searchStrategies,
} from '@poker-master/data/strategies';
import './Strategies.css';

const Strategies = () => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<StrategyCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null);

  // 类别配置
  const categories = [
    { value: 'all', label: '全部策略', count: STRATEGIES.length },
    { value: StrategyCategory.STARTING_HANDS, label: '起手牌选择', count: getStrategiesByCategory(StrategyCategory.STARTING_HANDS).length },
    { value: StrategyCategory.FLOP_PLAY, label: '翻牌圈策略', count: getStrategiesByCategory(StrategyCategory.FLOP_PLAY).length },
    { value: StrategyCategory.TURN_PLAY, label: '转牌圈策略', count: getStrategiesByCategory(StrategyCategory.TURN_PLAY).length },
    { value: StrategyCategory.RIVER_PLAY, label: '河牌圈策略', count: getStrategiesByCategory(StrategyCategory.RIVER_PLAY).length },
    { value: StrategyCategory.ADVANCED, label: '高级策略', count: getStrategiesByCategory(StrategyCategory.ADVANCED).length },
    { value: StrategyCategory.TOURNAMENT, label: '锦标赛策略', count: getStrategiesByCategory(StrategyCategory.TOURNAMENT).length },
  ];

  // 难度配置
  const difficulties = [
    { value: 'all', label: '全部难度' },
    { value: 'beginner', label: '初级' },
    { value: 'intermediate', label: '中级' },
    { value: 'advanced', label: '高级' },
  ];

  // 过滤策略
  const filteredStrategies = useMemo(() => {
    let strategies = STRATEGIES;

    // 按类别过滤
    if (selectedCategory !== 'all') {
      strategies = getStrategiesByCategory(selectedCategory as StrategyCategory);
    }

    // 按难度过滤
    if (selectedDifficulty !== 'all') {
      strategies = strategies.filter((s) => s.difficulty === selectedDifficulty);
    }

    // 按关键词搜索
    if (searchKeyword.trim()) {
      strategies = searchStrategies(searchKeyword);
      // 再次应用类别和难度过滤
      if (selectedCategory !== 'all') {
        strategies = strategies.filter((s) => s.category === selectedCategory);
      }
      if (selectedDifficulty !== 'all') {
        strategies = strategies.filter((s) => s.difficulty === selectedDifficulty);
      }
    }

    return strategies;
  }, [searchKeyword, selectedCategory, selectedDifficulty]);

  const handleStrategyClick = (strategy: Strategy) => {
    setSelectedStrategy(strategy);
  };

  const closeModal = () => {
    setSelectedStrategy(null);
  };

  return (
    <div className="strategies">
      <div className="strategies-header">
        <h1>常用策略</h1>
        <p className="page-description">
          学习德州扑克的核心策略和技巧，提升你的游戏水平
        </p>
      </div>

      {/* 搜索栏 */}
      <div className="search-bar card">
        <input
          type="text"
          placeholder="搜索策略..."
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          className="search-input"
        />
        {searchKeyword && (
          <button
            className="clear-btn"
            onClick={() => setSearchKeyword('')}
            aria-label="清除搜索"
          >
            ×
          </button>
        )}
      </div>

      {/* 筛选器 */}
      <div className="filters">
        {/* 类别筛选 */}
        <div className="filter-group">
          <label>类别：</label>
          <div className="filter-buttons">
            {categories.map((cat) => (
              <button
                key={cat.value}
                className={`filter-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.value as StrategyCategory | 'all')}
              >
                {cat.label}
                <span className="count">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 难度筛选 */}
        <div className="filter-group">
          <label>难度：</label>
          <div className="filter-buttons">
            {difficulties.map((diff) => (
              <button
                key={diff.value}
                className={`filter-btn ${selectedDifficulty === diff.value ? 'active' : ''}`}
                onClick={() => setSelectedDifficulty(diff.value as typeof selectedDifficulty)}
              >
                {diff.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 策略列表 */}
      <div className="strategies-list">
        {filteredStrategies.length === 0 ? (
          <div className="no-results card">
            <p>未找到匹配的策略</p>
            <button
              onClick={() => {
                setSearchKeyword('');
                setSelectedCategory('all');
                setSelectedDifficulty('all');
              }}
            >
              清除筛选
            </button>
          </div>
        ) : (
          filteredStrategies.map((strategy) => (
            <div
              key={strategy.id}
              className="strategy-item card"
              onClick={() => handleStrategyClick(strategy)}
            >
              <div className="strategy-header">
                <h3>{strategy.title}</h3>
                <div className="strategy-badges">
                  <span className={`difficulty-badge ${strategy.difficulty}`}>
                    {getDifficultyLabel(strategy.difficulty)}
                  </span>
                  <span className="category-badge">
                    {getCategoryLabel(strategy.category)}
                  </span>
                </div>
              </div>
              <p className="strategy-description">{strategy.description}</p>
              <button className="view-details-btn">查看详情 →</button>
            </div>
          ))
        )}
      </div>

      {/* 策略详情弹窗 */}
      {selectedStrategy && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>

            <div className="modal-header">
              <h2>{selectedStrategy.title}</h2>
              <div className="strategy-badges">
                <span className={`difficulty-badge ${selectedStrategy.difficulty}`}>
                  {getDifficultyLabel(selectedStrategy.difficulty)}
                </span>
                <span className="category-badge">
                  {getCategoryLabel(selectedStrategy.category)}
                </span>
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3>策略说明</h3>
                <p>{selectedStrategy.description}</p>
              </div>

              <div className="modal-section">
                <h3>核心原理</h3>
                <p>{selectedStrategy.principle}</p>
              </div>

              {selectedStrategy.scenarios && selectedStrategy.scenarios.length > 0 && (
                <div className="modal-section">
                  <h3>适用场景</h3>
                  <ul className="scenarios-list">
                    {selectedStrategy.scenarios.map((scenario, index) => (
                      <li key={index}>{scenario}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedStrategy.examples && selectedStrategy.examples.length > 0 && (
                <div className="modal-section">
                  <h3>实战示例</h3>
                  <div className="examples-grid">
                    {selectedStrategy.examples.map((example, index) => (
                      <div key={index} className="example-card">
                        <div className="example-label">示例 {index + 1}</div>
                        <div className="example-content">
                          <div className="example-row">
                            <strong>情况：</strong>
                            <span>{example.situation}</span>
                          </div>
                          <div className="example-row">
                            <strong>行动：</strong>
                            <span className="action">{example.action}</span>
                          </div>
                          <div className="example-row">
                            <strong>原因：</strong>
                            <span>{example.reasoning}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedStrategy.tips && selectedStrategy.tips.length > 0 && (
                <div className="modal-section">
                  <h3>注意事项</h3>
                  <ul className="tips-list">
                    {selectedStrategy.tips.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 获取难度标签
const getDifficultyLabel = (difficulty: string): string => {
  const labels: Record<string, string> = {
    beginner: '初级',
    intermediate: '中级',
    advanced: '高级',
  };
  return labels[difficulty] || difficulty;
};

// 获取类别标签
const getCategoryLabel = (category: StrategyCategory): string => {
  const labels: Record<StrategyCategory, string> = {
    [StrategyCategory.STARTING_HANDS]: '起手牌',
    [StrategyCategory.FLOP_PLAY]: '翻牌圈',
    [StrategyCategory.TURN_PLAY]: '转牌圈',
    [StrategyCategory.RIVER_PLAY]: '河牌圈',
    [StrategyCategory.ADVANCED]: '高级',
    [StrategyCategory.TOURNAMENT]: '锦标赛',
  };
  return labels[category];
};

export default Strategies;