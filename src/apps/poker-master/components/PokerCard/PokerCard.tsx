import { Card } from '@poker-master/types/types';
import { formatCard, SUIT_SYMBOLS } from '@poker-master/utils/cardUtils';
import './PokerCard.css';

interface PokerCardProps {
  card: Card;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  size?: 'small' | 'medium' | 'large';
}

const PokerCard = ({
  card,
  selected = false,
  disabled = false,
  onClick,
  size = 'medium',
}: PokerCardProps) => {
  const isRed =
    card.suit === 'hearts' || card.suit === 'diamonds';

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  return (
    <div
      className={`poker-card ${size} ${isRed ? 'red' : 'black'} ${
        selected ? 'selected' : ''
      } ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={formatCard(card)}
    >
      <div className="card-content">
        <div className="card-rank">{card.rank}</div>
        <div className="card-suit">{SUIT_SYMBOLS[card.suit]}</div>
      </div>
      {selected && <div className="selected-indicator">✓</div>}
    </div>
  );
};

export default PokerCard;