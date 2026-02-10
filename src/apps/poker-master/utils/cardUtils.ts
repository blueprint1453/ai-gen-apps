import { Card, Suit, Rank } from '@poker-master/types/types';

/**
 * 点数权重映射（用于比较大小）
 */
export const RANK_VALUES: Record<Rank, number> = {
  [Rank.TWO]: 2,
  [Rank.THREE]: 3,
  [Rank.FOUR]: 4,
  [Rank.FIVE]: 5,
  [Rank.SIX]: 6,
  [Rank.SEVEN]: 7,
  [Rank.EIGHT]: 8,
  [Rank.NINE]: 9,
  [Rank.TEN]: 10,
  [Rank.JACK]: 11,
  [Rank.QUEEN]: 12,
  [Rank.KING]: 13,
  [Rank.ACE]: 14,
};

/**
 * 点数中文名称
 */
export const RANK_NAMES_ZH: Record<Rank, string> = {
  [Rank.TWO]: '2',
  [Rank.THREE]: '3',
  [Rank.FOUR]: '4',
  [Rank.FIVE]: '5',
  [Rank.SIX]: '6',
  [Rank.SEVEN]: '7',
  [Rank.EIGHT]: '8',
  [Rank.NINE]: '9',
  [Rank.TEN]: '10',
  [Rank.JACK]: 'J',
  [Rank.QUEEN]: 'Q',
  [Rank.KING]: 'K',
  [Rank.ACE]: 'A',
};

/**
 * 花色符号
 */
export const SUIT_SYMBOLS: Record<Suit, string> = {
  [Suit.HEARTS]: '♥',
  [Suit.DIAMONDS]: '♦',
  [Suit.CLUBS]: '♣',
  [Suit.SPADES]: '♠',
};

/**
 * 花色中文名称
 */
export const SUIT_NAMES_ZH: Record<Suit, string> = {
  [Suit.HEARTS]: '红桃',
  [Suit.DIAMONDS]: '方块',
  [Suit.CLUBS]: '梅花',
  [Suit.SPADES]: '黑桃',
};

/**
 * 创建一副完整的扑克牌（52张）
 */
export const createDeck = (): Card[] => {
  const deck: Card[] = [];
  const suits = Object.values(Suit);
  const ranks = Object.values(Rank);

  for (const suit of suits) {
    for (const rank of ranks) {
      deck.push({ suit, rank });
    }
  }

  return deck;
};

/**
 * 洗牌（Fisher-Yates 算法）
 */
export const shuffleDeck = (deck: Card[]): Card[] => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * 格式化扑克牌为字符串（如：A♠）
 */
export const formatCard = (card: Card): string => {
  return `${RANK_NAMES_ZH[card.rank]}${SUIT_SYMBOLS[card.suit]}`;
};

/**
 * 格式化扑克牌数组为字符串
 */
export const formatCards = (cards: Card[]): string => {
  return cards.map(formatCard).join(' ');
};

/**
 * 比较两张牌的点数大小
 * @returns 正数表示 card1 > card2，0 表示相等，负数表示 card1 < card2
 */
export const compareCardRank = (card1: Card, card2: Card): number => {
  return RANK_VALUES[card1.rank] - RANK_VALUES[card2.rank];
};

/**
 * 按点数降序排序扑克牌
 */
export const sortCardsByRank = (cards: Card[]): Card[] => {
  return [...cards].sort((a, b) => compareCardRank(b, a));
};

/**
 * 检查两张牌是否相同
 */
export const isSameCard = (card1: Card, card2: Card): boolean => {
  return card1.suit === card2.suit && card1.rank === card2.rank;
};

/**
 * 从牌组中移除指定的牌
 */
export const removeCards = (deck: Card[], cardsToRemove: Card[]): Card[] => {
  return deck.filter(
    (card) => !cardsToRemove.some((removeCard) => isSameCard(card, removeCard))
  );
};

/**
 * 检查牌是否在牌组中
 */
export const hasCard = (deck: Card[], card: Card): boolean => {
  return deck.some((c) => isSameCard(c, card));
};

/**
 * 从字符串解析扑克牌（如："AS" -> A♠）
 */
export const parseCard = (cardStr: string): Card | null => {
  if (cardStr.length < 2) {
    return null;
  }

  const rankChar = cardStr.slice(0, -1).toUpperCase();
  const suitChar = cardStr.slice(-1).toUpperCase();

  // 解析点数
  let rank: Rank | null = null;
  for (const [key, value] of Object.entries(RANK_NAMES_ZH)) {
    if (value === rankChar) {
      rank = key as Rank;
      break;
    }
  }

  // 解析花色
  const suitMap: Record<string, Suit> = {
    H: Suit.HEARTS,
    D: Suit.DIAMONDS,
    C: Suit.CLUBS,
    S: Suit.SPADES,
  };
  const suit = suitMap[suitChar];

  if (!rank || !suit) {
    return null;
  }

  return { suit, rank };
};

/**
 * 获取点数的数值
 */
export const getRankValue = (rank: Rank): number => {
  return RANK_VALUES[rank];
};

/**
 * 检查是否是同花色
 */
export const isFlush = (cards: Card[]): boolean => {
  if (cards.length === 0) {
    return false;
  }
  const firstSuit = cards[0].suit;
  return cards.every((card) => card.suit === firstSuit);
};

/**
 * 检查是否是顺子（需要先排序）
 */
export const isStraight = (cards: Card[]): boolean => {
  if (cards.length < 5) {
    return false;
  }

  const sorted = sortCardsByRank(cards);
  const values = sorted.map((card) => getRankValue(card.rank));

  // 检查普通顺子
  let isConsecutive = true;
  for (let i = 0; i < values.length - 1; i++) {
    if (values[i] - values[i + 1] !== 1) {
      isConsecutive = false;
      break;
    }
  }

  if (isConsecutive) {
    return true;
  }

  // 检查 A-2-3-4-5 的特殊顺子
  if (
    values[0] === 14 &&
    values[1] === 5 &&
    values[2] === 4 &&
    values[3] === 3 &&
    values[4] === 2
  ) {
    return true;
  }

  return false;
};