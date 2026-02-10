import { useState, useEffect } from 'react';
import { Card } from '@poker-master/utils/cardUtils';
import {
  calculatePreflopEquity,
  calculatePostflopEquity,
  calculateHeadsUpEquity,
  calculateOuts,
  quickEquityEstimate,
  EquityResult,
} from '@poker-master/utils/equityCalculator';
import { evaluateHand } from '@poker-master/utils/handEvaluator';
import { addHistory } from '@poker-master/utils/storage';
import CardSelector from '@poker-master/components/CardSelector/CardSelector';
import PokerCard from '@poker-master/components/PokerCard/PokerCard';
import './Calculator.css';

type Stage = 'preflop' | 'flop' | 'turn' | 'river';
type Mode = 'random' | 'specific';

const Calculator = () => {
  const [stage, setStage] = useState<Stage>('preflop');
  const [mode, setMode] = useState<Mode>('random');
  const [heroHand, setHeroHand] = useState<Card[]>([]);
  const [villainHand, setVillainHand] = useState<Card[]>([]);
  const [communityCards, setCommunityCards] = useState<Card[]>([]);
  const [result, setResult] = useState<EquityResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [outs, setOuts] = useState<number>(0);

  // 根据阶段限制公共牌数量
  const maxCommunityCards = {
    preflop: 0,
    flop: 3,
    turn: 4,
    river: 5,
  };

  // 重置计算结果
  useEffect(() => {
    setResult(null);
    setOuts(0);
  }, [heroHand, villainHand, communityCards, stage, mode]);

  // 计算胜率
  const handleCalculate = async () => {
    if (heroHand.length !== 2) {
      alert('请选择2张手牌');
      return;
    }

    if (mode === 'specific' && villainHand.length !== 2) {
      alert('请选择对手的2张手牌');
      return;
    }

    if (stage !== 'preflop' && communityCards.length < 3) {
      alert('翻牌圈至少需要3张公共牌');
      return;
    }

    setIsCalculating(true);

    // 使用 setTimeout 让 UI 有时间更新
    setTimeout(() => {
      try {
        let equityResult: EquityResult;

        if (mode === 'random') {
          // 对抗随机手牌
          if (stage === 'preflop') {
            equityResult = calculatePreflopEquity(heroHand, { simulations: 10000 });
          } else {
            equityResult = calculatePostflopEquity(heroHand, communityCards, {
              simulations: 10000,
            });
          }
        } else {
          // 对抗特定手牌
          equityResult = calculateHeadsUpEquity(heroHand, villainHand, communityCards, {
            simulations: 10000,
          });
        }

        setResult(equityResult);

        // 保存到历史记录
        const cardToString = (card: Card) => `${card.rank}${card.suit}`;
        addHistory({
          type: 'calculation',
          data: {
            heroHand: heroHand.map(cardToString),
            villainHand: mode === 'specific' ? villainHand.map(cardToString) : undefined,
            communityCards: communityCards.map(cardToString),
            result: {
              winRate: equityResult.winRate,
              tieRate: equityResult.tieRate,
              loseRate: equityResult.loseRate,
            },
          },
        });

        // 计算Outs（仅在翻牌圈和转牌圈）
        if (stage === 'flop' || stage === 'turn') {
          const outsCount = calculateOuts(heroHand, communityCards);
          setOuts(outsCount[0] || 0);
        }
      } catch (error) {
        alert(error instanceof Error ? error.message : '计算出错');
      } finally {
        setIsCalculating(false);
      }
    }, 100);
  };

  // 清空选择
  const handleReset = () => {
    setHeroHand([]);
    setVillainHand([]);
    setCommunityCards([]);
    setResult(null);
    setOuts(0);
  };

  // 获取当前最佳牌型
  const getCurrentBestHand = () => {
    if (heroHand.length === 2 && communityCards.length >= 3) {
      const evaluation = evaluateHand([...heroHand, ...communityCards]);
      return evaluation.description;
    }
    return null;
  };

  const currentBestHand = getCurrentBestHand();
  const quickEstimate = outs > 0 ? quickEquityEstimate(outs, stage as 'flop' | 'turn') : 0;

  return (
    <div className="calculator">
      <div className="calculator-header">
        <h1>胜率计算器</h1>
        <p className="page-description">
          使用蒙特卡洛模拟算法计算手牌胜率
        </p>
      </div>

      {/* 阶段选择 */}
      <div className="stage-selector card">
        <h3>选择阶段</h3>
        <div className="stage-buttons">
          {(['preflop', 'flop', 'turn', 'river'] as Stage[]).map((s) => (
            <button
              key={s}
              className={`stage-btn ${stage === s ? 'active' : ''}`}
              onClick={() => {
                setStage(s);
                if (s === 'preflop') {
                  setCommunityCards([]);
                }
              }}
            >
              {s === 'preflop' && '翻牌前'}
              {s === 'flop' && '翻牌圈'}
              {s === 'turn' && '转牌圈'}
              {s === 'river' && '河牌圈'}
            </button>
          ))}
        </div>
      </div>

      {/* 模式选择 */}
      <div className="mode-selector card">
        <h3>对手模式</h3>
        <div className="mode-buttons">
          <button
            className={`mode-btn ${mode === 'random' ? 'active' : ''}`}
            onClick={() => setMode('random')}
          >
            随机手牌
          </button>
          <button
            className={`mode-btn ${mode === 'specific' ? 'active' : ''}`}
            onClick={() => setMode('specific')}
          >
            指定手牌
          </button>
        </div>
        <p className="mode-hint">
          {mode === 'random'
            ? '计算对抗随机对手手牌的胜率'
            : '计算对抗特定对手手牌的胜率'}
        </p>
      </div>

      {/* 手牌选择 */}
      <div className="hand-selection">
        <div className="hand-section card">
          <h3>你的手牌 ({heroHand.length}/2)</h3>
          <div className="selected-cards">
            {heroHand.length === 0 ? (
              <div className="empty-hint">请选择2张手牌</div>
            ) : (
              heroHand.map((card, index) => (
                <PokerCard key={index} card={card} size="large" />
              ))
            )}
          </div>
          <CardSelector
            selectedCards={heroHand}
            onSelectCard={(card) => {
              if (heroHand.length < 2) {
                setHeroHand([...heroHand, card]);
              }
            }}
            maxSelection={2}
            excludeCards={[...villainHand, ...communityCards]}
          />
        </div>

        {mode === 'specific' && (
          <div className="hand-section card">
            <h3>对手手牌 ({villainHand.length}/2)</h3>
            <div className="selected-cards">
              {villainHand.length === 0 ? (
                <div className="empty-hint">请选择2张手牌</div>
              ) : (
                villainHand.map((card, index) => (
                  <PokerCard key={index} card={card} size="large" />
                ))
              )}
            </div>
            <CardSelector
              selectedCards={villainHand}
              onSelectCard={(card) => {
                if (villainHand.length < 2) {
                  setVillainHand([...villainHand, card]);
                }
              }}
              maxSelection={2}
              excludeCards={[...heroHand, ...communityCards]}
            />
          </div>
        )}
      </div>

      {/* 公共牌选择 */}
      {stage !== 'preflop' && (
        <div className="community-section card">
          <h3>
            公共牌 ({communityCards.length}/{maxCommunityCards[stage]})
          </h3>
          <div className="selected-cards">
            {communityCards.length === 0 ? (
              <div className="empty-hint">
                请选择{maxCommunityCards[stage]}张公共牌
              </div>
            ) : (
              communityCards.map((card, index) => (
                <PokerCard key={index} card={card} size="large" />
              ))
            )}
          </div>
          <CardSelector
            selectedCards={communityCards}
            onSelectCard={(card) => {
              if (communityCards.length < maxCommunityCards[stage]) {
                setCommunityCards([...communityCards, card]);
              }
            }}
            maxSelection={maxCommunityCards[stage]}
            excludeCards={[...heroHand, ...villainHand]}
          />
        </div>
      )}

      {/* 操作按钮 */}
      <div className="action-buttons">
        <button
          className="btn btn-primary"
          onClick={handleCalculate}
          disabled={isCalculating}
        >
          {isCalculating ? '计算中...' : '计算胜率'}
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          重置
        </button>
      </div>

      {/* 当前牌型和Outs */}
      {currentBestHand && (
        <div className="current-info card">
          <div className="info-item">
            <span className="info-label">当前最佳牌型：</span>
            <span className="info-value">{currentBestHand}</span>
          </div>
          {outs > 0 && (
            <>
              <div className="info-item">
                <span className="info-label">Outs数量：</span>
                <span className="info-value">{outs}张</span>
              </div>
              <div className="info-item">
                <span className="info-label">快速估算胜率：</span>
                <span className="info-value">~{quickEstimate.toFixed(0)}%</span>
              </div>
            </>
          )}
        </div>
      )}

      {/* 计算结果 */}
      {result && (
        <div className="result-section">
          <h2>计算结果</h2>
          <div className="result-cards">
            <div className="result-card win">
              <div className="result-label">胜率</div>
              <div className="result-value">{result.winRate.toFixed(2)}%</div>
              <div className="result-count">{result.win} / {result.simulations}</div>
            </div>
            <div className="result-card tie">
              <div className="result-label">平局率</div>
              <div className="result-value">{result.tieRate.toFixed(2)}%</div>
              <div className="result-count">{result.tie} / {result.simulations}</div>
            </div>
            <div className="result-card lose">
              <div className="result-label">输牌率</div>
              <div className="result-value">{result.loseRate.toFixed(2)}%</div>
              <div className="result-count">{result.lose} / {result.simulations}</div>
            </div>
          </div>

          {/* 可视化进度条 */}
          <div className="equity-bar">
            <div
              className="equity-segment win"
              style={{ width: `${result.winRate}%` }}
            >
              {result.winRate > 10 && `${result.winRate.toFixed(1)}%`}
            </div>
            <div
              className="equity-segment tie"
              style={{ width: `${result.tieRate}%` }}
            >
              {result.tieRate > 5 && `${result.tieRate.toFixed(1)}%`}
            </div>
            <div
              className="equity-segment lose"
              style={{ width: `${result.loseRate}%` }}
            >
              {result.loseRate > 10 && `${result.loseRate.toFixed(1)}%`}
            </div>
          </div>

          <div className="result-meta">
            <p>模拟次数：{result.simulations.toLocaleString()}</p>
            {result.bestHand && <p>最佳牌型：{result.bestHand}</p>}
          </div>
        </div>
      )}

      {/* 使用说明 */}
      <div className="calculator-tips card">
        <h3>使用说明</h3>
        <ul>
          <li>选择游戏阶段（翻牌前/翻牌圈/转牌圈/河牌圈）</li>
          <li>选择对手模式（随机手牌或指定手牌）</li>
          <li>选择你的2张手牌</li>
          <li>如果是指定手牌模式，选择对手的2张手牌</li>
          <li>如果不是翻牌前，选择相应数量的公共牌</li>
          <li>点击"计算胜率"按钮，等待计算完成</li>
          <li>查看胜率、平局率和输牌率</li>
        </ul>
        <p className="tip-note">
          <strong>提示：</strong>计算使用蒙特卡洛模拟算法，模拟10,000次对局，结果误差小于0.5%
        </p>
      </div>
    </div>
  );
};

export default Calculator;