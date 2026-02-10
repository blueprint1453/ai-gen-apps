import { useState } from 'react';
import { Card, Suit, Rank } from '@poker-master/types/types';
import { createDeck, isSameCard } from '@poker-master/utils/cardUtils';
import PokerCard from '../PokerCard/PokerCard';
import './CardSelector.css';

interface CardSelectorProps {
  selectedCards: Card[];
  onSelectCard: (card: Card) => void;
  maxSelection?: number;
  excludeCards?: Card[];
  title?: string;
  size?: 'small' | 'medium' | 'large';
}

const CardSelector = ({
  selectedCards,
  onSelectCard,
  maxSelection,
  excludeCards = [],
  title = '选择扑克牌',
  size = 'small',
}: CardSelectorProps) => {
  const [groupBy, setGroupBy] = useState<'suit' | 'rank'>('suit');
  const allCards = createDeck();

  const isCardSelected = (card: Card): boolean => {
    return selectedCards.some((c) => isSameCard(c, card));
  };

  const isCardDisabled = (card: Card): boolean => {
    // 如果卡片在排除列表中，禁用
    if (excludeCards.some((c) => isSameCard(c, card))) {
      return true;
    }

    // 如果已达到最大选择数量且卡片未被选中，禁用
    if (
      maxSelection &&
      selectedCards.length >= maxSelection &&
      !isCardSelected(card)
    ) {
      return true;
    }

    return false;
  };

  const handleCardClick = (card: Card) => {
    if (!isCardDisabled(card)) {
      onSelectCard(card);
    }
  };

  const renderCardsBySuit = () => {
    const suits = Object.values(Suit);

    return (
      <div className="cards-by-suit">
        {suits.map((suit) => (
          <div key={suit} className="suit-group">
            <h4 className="suit-title">{getSuitName(suit)}</h4>
            <div className="cards-row">
              {allCards
                .filter((card) => card.suit === suit)
                .map((card) => (
                  <PokerCard
                    key={`${card.suit}-${card.rank}`}
                    card={card}
                    selected={isCardSelected(card)}
                    disabled={isCardDisabled(card)}
                    onClick={() => handleCardClick(card)}
                    size={size}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderCardsByRank = () => {
    const ranks = Object.values(Rank);

    return (
      <div className="cards-by-rank">
        {ranks.map((rank) => (
          <div key={rank} className="rank-group">
            <h4 className="rank-title">{rank}</h4>
            <div className="cards-row">
              {allCards
                .filter((card) => card.rank === rank)
                .map((card) => (
                  <PokerCard
                    key={`${card.suit}-${card.rank}`}
                    card={card}
                    selected={isCardSelected(card)}
                    disabled={isCardDisabled(card)}
                    onClick={() => handleCardClick(card)}
                    size={size}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const getSuitName = (suit: Suit): string => {
    const names: Record<Suit, string> = {
      [Suit.SPADES]: '♠ 黑桃',
      [Suit.HEARTS]: '♥ 红桃',
      [Suit.DIAMONDS]: '♦ 方块',
      [Suit.CLUBS]: '♣ 梅花',
    };
    return names[suit];
  };

  return (
    <div className="card-selector">
      <div className="selector-header">
        <h3>{title}</h3>
        <div className="selector-controls">
          <div className="selection-info">
            已选择: {selectedCards.length}
            {maxSelection && ` / ${maxSelection}`}
          </div>
          <div className="group-toggle">
            <button
              className={groupBy === 'suit' ? 'active' : ''}
              onClick={() => setGroupBy('suit')}
            >
              按花色
            </button>
            <button
              className={groupBy === 'rank' ? 'active' : ''}
              onClick={() => setGroupBy('rank')}
            >
              按点数
            </button>
          </div>
        </div>
      </div>

      <div className="selector-content">
        {groupBy === 'suit' ? renderCardsBySuit() : renderCardsByRank()}
      </div>
    </div>
  );
};

export default CardSelector;