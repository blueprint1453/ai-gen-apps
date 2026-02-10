import { useState } from 'react';
import {
  STARTING_HAND_PROBABILITIES,
  HAND_TYPE_PROBABILITIES,
  IMPROVEMENT_PROBABILITIES,
  COMMON_SCENARIOS,
  quickCalculation,
  calculateProbabilityFromOuts,
  calculateFlopToRiverProbability,
} from '@poker-master/data/probabilities';
import './Probability.css';

type TabType = 'starting' | 'formation' | 'improvement' | 'scenarios' | 'calculator';

const Probability = () => {
  const [activeTab, setActiveTab] = useState<TabType>('starting');
  const [outsInput, setOutsInput] = useState('9');
  const [cardsDealt, setCardsDealt] = useState('5'); // 2手牌+3翻牌

  const tabs = [
    { key: 'starting', label: '起手牌概率' },
    { key: 'formation', label: '牌型形成' },
    { key: 'improvement', label: '改进概率' },
    { key: 'scenarios', label: '常见场景' },
    { key: 'calculator', label: '概率计算器' },
  ];

  // 计算概率
  const outs = parseInt(outsInput) || 0;
  const dealt = parseInt(cardsDealt) || 5;
  const remaining = 52 - dealt;
  const singleCardProb = outs > 0 && remaining > 0 ? calculateProbabilityFromOuts(outs, dealt) : 0;
  const flopToRiverProb = outs > 0 ? calculateFlopToRiverProbability(outs) : 0;

  // 获取类别颜色
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      premium: '#4caf50',
      strong: '#2196f3',
      playable: '#ff9800',
      marginal: '#9e9e9e',
      weak: '#f44336',
    };
    return colors[category] || '#9e9e9e';
  };

  return (
    <div className="probability">
      <div className="probability-header">
        <h1>手牌概率</h1>
        <p className="page-description">
          了解德州扑克的各种概率，做出更明智的决策
        </p>
      </div>

      {/* 标签页 */}
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key as TabType)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 起手牌概率 */}
      {activeTab === 'starting' && (
        <div className="tab-content">
          <div className="section-header">
            <h2>起手牌概率表</h2>
            <p>了解拿到各种起手牌的概率</p>
          </div>
          <div className="probability-grid">
            {STARTING_HAND_PROBABILITIES.map((item, index) => (
              <div key={index} className="probability-card card">
                <div className="card-header">
                  <span className="hand-name">{item.hand}</span>
                  <span
                    className="category-badge"
                    style={{ background: getCategoryColor(item.category) }}
                  >
                    {item.category}
                  </span>
                </div>
                <div className="card-body">
                  <p className="description">{item.description}</p>
                  <div className="probability-values">
                    <div className="value-item">
                      <span className="label">概率：</span>
                      <span className="value">{item.probability.toFixed(2)}%</span>
                    </div>
                    <div className="value-item">
                      <span className="label">比例：</span>
                      <span className="value">{item.ratio}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 牌型形成概率 */}
      {activeTab === 'formation' && (
        <div className="tab-content">
          <div className="section-header">
            <h2>牌型形成概率</h2>
            <p>各阶段形成不同牌型的概率</p>
          </div>

          {['preflop', 'flop', 'turn', 'river'].map((stage) => {
            const stageData = HAND_TYPE_PROBABILITIES.filter((item) => item.stage === stage);
            if (stageData.length === 0) return null;

            const stageLabels: Record<string, string> = {
              preflop: '翻牌前',
              flop: '翻牌圈',
              turn: '转牌圈',
              river: '河牌圈',
            };

            return (
              <div key={stage} className="stage-section">
                <h3>{stageLabels[stage]}</h3>
                <div className="probability-list">
                  {stageData.map((item, index) => (
                    <div key={index} className="probability-item card">
                      <div className="item-header">
                        <h4>{item.handType}</h4>
                        <div className="probability-badge">
                          {item.probability.toFixed(1)}%
                        </div>
                      </div>
                      <p className="description">{item.description}</p>
                      <div className="meta-info">
                        <span className="ratio">比例：{item.ratio}</span>
                      </div>
                      {item.examples && item.examples.length > 0 && (
                        <div className="examples">
                          <strong>示例：</strong>
                          {item.examples.map((ex, i) => (
                            <span key={i} className="example-tag">
                              {ex}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 改进概率 */}
      {activeTab === 'improvement' && (
        <div className="tab-content">
          <div className="section-header">
            <h2>改进概率表（基于Outs）</h2>
            <p>根据Outs数量计算手牌改进的概率</p>
          </div>

          <div className="improvement-table">
            <table>
              <thead>
                <tr>
                  <th>当前牌型</th>
                  <th>目标牌型</th>
                  <th>Outs</th>
                  <th>翻牌→转牌</th>
                  <th>翻牌→河牌</th>
                  <th>转牌→河牌</th>
                </tr>
              </thead>
              <tbody>
                {IMPROVEMENT_PROBABILITIES.map((item, index) => (
                  <tr key={index}>
                    <td>{item.currentHand}</td>
                    <td>{item.targetHand}</td>
                    <td className="outs-cell">{item.outs}</td>
                    <td>{item.flopToTurn.toFixed(1)}%</td>
                    <td className="highlight">{item.flopToRiver.toFixed(1)}%</td>
                    <td>{item.turnToRiver.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 快速计算法则 */}
          <div className="quick-rule card">
            <h3>{quickCalculation.rule}</h3>
            <p className="rule-description">{quickCalculation.description}</p>
            <div className="rule-methods">
              <div className="method-item">
                <strong>翻牌→转牌：</strong>
                <span>{quickCalculation.method.flopToTurn}</span>
              </div>
              <div className="method-item">
                <strong>翻牌→河牌：</strong>
                <span>{quickCalculation.method.flopToRiver}</span>
              </div>
              <div className="method-item">
                <strong>转牌→河牌：</strong>
                <span>{quickCalculation.method.turnToRiver}</span>
              </div>
            </div>
            <div className="rule-examples">
              <h4>示例：</h4>
              {quickCalculation.examples.map((ex, index) => (
                <div key={index} className="example-item">
                  <div className="situation">{ex.situation}</div>
                  <div className="calculation">{ex.calculation}</div>
                  <div className="actual">{ex.actual}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 常见场景 */}
      {activeTab === 'scenarios' && (
        <div className="tab-content">
          <div className="section-header">
            <h2>常见场景概率</h2>
            <p>实战中经常遇到的情况及其概率</p>
          </div>
          <div className="scenarios-grid">
            {COMMON_SCENARIOS.map((item, index) => (
              <div key={index} className="scenario-card card">
                <h3>{item.scenario}</h3>
                <div className="stage-badge">{item.stage}</div>
                <div className="probability-display">
                  <div className="prob-value">{item.probability.toFixed(1)}%</div>
                  <div className="prob-ratio">{item.ratio}</div>
                </div>
                <p className="description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 概率计算器 */}
      {activeTab === 'calculator' && (
        <div className="tab-content">
          <div className="section-header">
            <h2>概率计算器</h2>
            <p>根据Outs数量快速计算改进概率</p>
          </div>

          <div className="calculator-container card">
            <div className="calculator-inputs">
              <div className="input-group">
                <label>Outs数量：</label>
                <input
                  type="number"
                  min="0"
                  max="47"
                  value={outsInput}
                  onChange={(e) => setOutsInput(e.target.value)}
                  className="calc-input"
                />
                <span className="input-hint">（0-47）</span>
              </div>
              <div className="input-group">
                <label>已发牌数：</label>
                <input
                  type="number"
                  min="2"
                  max="7"
                  value={cardsDealt}
                  onChange={(e) => setCardsDealt(e.target.value)}
                  className="calc-input"
                />
                <span className="input-hint">（2手牌 + 公共牌）</span>
              </div>
            </div>

            <div className="calculator-results">
              <h3>计算结果</h3>
              <div className="result-grid">
                <div className="result-item">
                  <div className="result-label">剩余牌数</div>
                  <div className="result-value">{remaining}</div>
                </div>
                <div className="result-item">
                  <div className="result-label">单张牌概率</div>
                  <div className="result-value">{singleCardProb.toFixed(2)}%</div>
                </div>
                <div className="result-item highlight">
                  <div className="result-label">翻牌→河牌</div>
                  <div className="result-value">{flopToRiverProb.toFixed(2)}%</div>
                </div>
                <div className="result-item">
                  <div className="result-label">快速估算（×2）</div>
                  <div className="result-value">{(outs * 2).toFixed(0)}%</div>
                </div>
                <div className="result-item">
                  <div className="result-label">快速估算（×4）</div>
                  <div className="result-value">{(outs * 4).toFixed(0)}%</div>
                </div>
              </div>
            </div>

            <div className="calculator-tips">
              <h4>使用提示：</h4>
              <ul>
                <li>Outs是指能够改进你手牌的剩余牌数</li>
                <li>例如：同花听牌有9个outs（9张同花色的牌）</li>
                <li>已发牌数 = 2张手牌 + 公共牌数量</li>
                <li>翻牌圈：5张（2+3），转牌圈：6张（2+4），河牌圈：7张（2+5）</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Probability;