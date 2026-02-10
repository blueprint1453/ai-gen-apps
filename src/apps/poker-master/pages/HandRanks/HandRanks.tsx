import { useState } from 'react';
import { HandType } from '@poker-master/types/types';
import { HAND_TYPES } from '@poker-master/data/handTypes';
import { formatCards } from '@poker-master/utils/cardUtils';
import PokerCard from '@poker-master/components/PokerCard/PokerCard';
import './HandRanks.css';

const HandRanks = () => {
  const [selectedHand, setSelectedHand] = useState<HandType | null>(null);

  const sortedHandTypes = [...HAND_TYPES].sort((a, b) => b.rank - a.rank);

  const handleHandClick = (hand: HandType) => {
    setSelectedHand(hand);
  };

  const closeModal = () => {
    setSelectedHand(null);
  };

  return (
    <div className="hand-ranks">
      <div className="hand-ranks-header">
        <h1>牌型大小</h1>
        <p className="page-description">
          学习德州扑克所有牌型的排序和比较规则。点击任意牌型查看详细说明。
        </p>
      </div>

      <div className="hand-ranks-list">
        {sortedHandTypes.map((hand, index) => (
          <div
            key={hand.rank}
            className="hand-rank-item card"
            onClick={() => handleHandClick(hand)}
          >
            <div className="hand-rank-header">
              <div className="rank-number">{index + 1}</div>
              <div className="hand-names">
                <h3>{hand.name}</h3>
                <p className="hand-name-en">{hand.nameEn}</p>
              </div>
            </div>

            <div className="hand-example">
              <div className="example-cards">
                {hand.examples[0].map((card, cardIndex) => (
                  <PokerCard
                    key={cardIndex}
                    card={card}
                    size="small"
                  />
                ))}
              </div>
              <div className="example-text">
                {formatCards(hand.examples[0])}
              </div>
            </div>

            <p className="hand-description">{hand.description}</p>

            <button className="view-details-btn">查看详情 →</button>
          </div>
        ))}
      </div>

      {/* 详情弹窗 */}
      {selectedHand && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>

            <div className="modal-header">
              <h2>{selectedHand.name}</h2>
              <p className="modal-subtitle">{selectedHand.nameEn}</p>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3>说明</h3>
                <p>{selectedHand.description}</p>
              </div>

              <div className="modal-section">
                <h3>示例</h3>
                <div className="examples-grid">
                  {selectedHand.examples.map((example, index) => (
                    <div key={index} className="example-item">
                      <div className="example-label">示例 {index + 1}</div>
                      <div className="example-cards">
                        {example.map((card, cardIndex) => (
                          <PokerCard
                            key={cardIndex}
                            card={card}
                            size="medium"
                          />
                        ))}
                      </div>
                      <div className="example-text">
                        {formatCards(example)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>比较规则</h3>
                <ul className="rules-list">
                  {getComparisonRules(selectedHand.rank).map((rule, index) => (
                    <li key={index}>{rule}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 获取牌型的比较规则
const getComparisonRules = (rank: number): string[] => {
  const rules: Record<number, string[]> = {
    9: [
      '皇家同花顺是最强的牌型，无法被击败',
      '只有同花色的 A-K-Q-J-10 才是皇家同花顺',
      '如果多人都是皇家同花顺，则平分底池',
    ],
    8: [
      '比较最大的牌，点数大的获胜',
      'A 可以作为最小（A-2-3-4-5）或最大（10-J-Q-K-A）',
      '如果最大牌相同，则平分底池',
    ],
    7: [
      '先比较四条的点数，点数大的获胜',
      '如果四条相同，比较踢脚牌（第5张牌）',
      '踢脚牌大的获胜',
    ],
    6: [
      '先比较三条的点数，点数大的获胜',
      '如果三条相同，比较对子的点数',
      '对子大的获胜',
    ],
    5: [
      '从最大的牌开始依次比较',
      '第一张牌大的获胜',
      '如果第一张相同，比较第二张，以此类推',
    ],
    4: [
      '比较最大的牌，点数大的获胜',
      'A 可以作为最小（A-2-3-4-5）或最大（10-J-Q-K-A）',
      '如果最大牌相同，则平分底池',
    ],
    3: [
      '先比较三条的点数，点数大的获胜',
      '如果三条相同，依次比较踢脚牌',
      '踢脚牌大的获胜',
    ],
    2: [
      '先比较大对子的点数',
      '如果大对子相同，比较小对子',
      '如果两对都相同，比较踢脚牌',
    ],
    1: [
      '先比较对子的点数',
      '如果对子相同，依次比较踢脚牌',
      '从最大的踢脚牌开始比较',
    ],
    0: [
      '从最大的牌开始依次比较',
      '第一张牌大的获胜',
      '如果所有牌都相同，则平分底池',
    ],
  };

  return rules[rank] || [];
};

export default HandRanks;