import { Card, HandRank, HandEvaluation, Rank } from '@poker-master/types/types';
import {
  sortCardsByRank,
  getRankValue,
  isFlush,
  isStraight,
} from './cardUtils';

/**
 * 统计每个点数出现的次数
 */
const countRanks = (cards: Card[]): Map<Rank, number> => {
  const counts = new Map<Rank, number>();
  for (const card of cards) {
    counts.set(card.rank, (counts.get(card.rank) || 0) + 1);
  }
  return counts;
};

/**
 * 获取点数出现次数的分组
 */
const getRankGroups = (
  rankCounts: Map<Rank, number>
): Map<number, Rank[]> => {
  const groups = new Map<number, Rank[]>();
  for (const [rank, count] of rankCounts.entries()) {
    if (!groups.has(count)) {
      groups.set(count, []);
    }
    groups.get(count)!.push(rank);
  }

  // 对每组内的点数按大小降序排序
  for (const ranks of groups.values()) {
    ranks.sort((a, b) => getRankValue(b) - getRankValue(a));
  }

  return groups;
};

/**
 * 检查是否是皇家同花顺
 */
const isRoyalFlush = (cards: Card[]): boolean => {
  if (!isFlush(cards) || !isStraight(cards)) {
    return false;
  }

  const sorted = sortCardsByRank(cards);
  const highCard = sorted[0];

  return getRankValue(highCard.rank) === 14; // A 开头
};

/**
 * 检查是否是同花顺
 */
const isStraightFlush = (cards: Card[]): boolean => {
  return isFlush(cards) && isStraight(cards);
};

/**
 * 检查是否是四条
 */
const isFourOfAKind = (rankGroups: Map<number, Rank[]>): boolean => {
  return rankGroups.has(4);
};

/**
 * 检查是否是葫芦（三条 + 一对）
 */
const isFullHouse = (rankGroups: Map<number, Rank[]>): boolean => {
  return rankGroups.has(3) && rankGroups.has(2);
};

/**
 * 检查是否是三条
 */
const isThreeOfAKind = (rankGroups: Map<number, Rank[]>): boolean => {
  return rankGroups.has(3);
};

/**
 * 检查是否是两对
 */
const isTwoPair = (rankGroups: Map<number, Rank[]>): boolean => {
  const pairs = rankGroups.get(2);
  return pairs !== undefined && pairs.length >= 2;
};

/**
 * 检查是否是一对
 */
const isOnePair = (rankGroups: Map<number, Rank[]>): boolean => {
  return rankGroups.has(2);
};

/**
 * 评估手牌（从7张牌中找出最佳的5张牌组合）
 */
export const evaluateHand = (cards: Card[]): HandEvaluation => {
  if (cards.length < 5) {
    throw new Error('至少需要5张牌才能评估牌型');
  }

  // 如果正好是5张牌，直接评估
  if (cards.length === 5) {
    return evaluateFiveCards(cards);
  }

  // 如果超过5张牌，找出所有5张牌的组合，选择最佳的
  const combinations = getCombinations(cards, 5);
  let bestEvaluation: HandEvaluation | null = null;

  for (const combination of combinations) {
    const evaluation = evaluateFiveCards(combination);

    if (
      !bestEvaluation ||
      compareHands(evaluation, bestEvaluation) > 0
    ) {
      bestEvaluation = evaluation;
    }
  }

  return bestEvaluation!;
};

/**
 * 评估5张牌的牌型
 */
const evaluateFiveCards = (cards: Card[]): HandEvaluation => {
  const sorted = sortCardsByRank(cards);
  const rankCounts = countRanks(cards);
  const rankGroups = getRankGroups(rankCounts);

  // 检查皇家同花顺
  if (isRoyalFlush(sorted)) {
    return {
      handRank: HandRank.ROYAL_FLUSH,
      cards: sorted,
      kickers: [],
      description: '皇家同花顺',
    };
  }

  // 检查同花顺
  if (isStraightFlush(sorted)) {
    return {
      handRank: HandRank.STRAIGHT_FLUSH,
      cards: sorted,
      kickers: [],
      description: `同花顺 (${sorted[0].rank}高)`,
    };
  }

  // 检查四条
  if (isFourOfAKind(rankGroups)) {
    const fourRank = rankGroups.get(4)![0];
    const mainCards = sorted.filter((c) => c.rank === fourRank);
    const kickers = sorted.filter((c) => c.rank !== fourRank);

    return {
      handRank: HandRank.FOUR_OF_A_KIND,
      cards: [...mainCards, ...kickers],
      kickers,
      description: `四条 ${fourRank}`,
    };
  }

  // 检查葫芦
  if (isFullHouse(rankGroups)) {
    const threeRank = rankGroups.get(3)![0];
    const pairRank = rankGroups.get(2)![0];
    const threeCards = sorted.filter((c) => c.rank === threeRank);
    const pairCards = sorted.filter((c) => c.rank === pairRank);

    return {
      handRank: HandRank.FULL_HOUSE,
      cards: [...threeCards, ...pairCards],
      kickers: [],
      description: `葫芦 ${threeRank}带${pairRank}`,
    };
  }

  // 检查同花
  if (isFlush(sorted)) {
    return {
      handRank: HandRank.FLUSH,
      cards: sorted,
      kickers: [],
      description: `同花 (${sorted[0].rank}高)`,
    };
  }

  // 检查顺子
  if (isStraight(sorted)) {
    return {
      handRank: HandRank.STRAIGHT,
      cards: sorted,
      kickers: [],
      description: `顺子 (${sorted[0].rank}高)`,
    };
  }

  // 检查三条
  if (isThreeOfAKind(rankGroups)) {
    const threeRank = rankGroups.get(3)![0];
    const mainCards = sorted.filter((c) => c.rank === threeRank);
    const kickers = sorted.filter((c) => c.rank !== threeRank);

    return {
      handRank: HandRank.THREE_OF_A_KIND,
      cards: [...mainCards, ...kickers],
      kickers,
      description: `三条 ${threeRank}`,
    };
  }

  // 检查两对
  if (isTwoPair(rankGroups)) {
    const pairs = rankGroups.get(2)!;
    const highPair = pairs[0];
    const lowPair = pairs[1];
    const pairCards = sorted.filter(
      (c) => c.rank === highPair || c.rank === lowPair
    );
    const kickers = sorted.filter(
      (c) => c.rank !== highPair && c.rank !== lowPair
    );

    return {
      handRank: HandRank.TWO_PAIR,
      cards: [...pairCards, ...kickers],
      kickers,
      description: `两对 ${highPair}和${lowPair}`,
    };
  }

  // 检查一对
  if (isOnePair(rankGroups)) {
    const pairRank = rankGroups.get(2)![0];
    const pairCards = sorted.filter((c) => c.rank === pairRank);
    const kickers = sorted.filter((c) => c.rank !== pairRank);

    return {
      handRank: HandRank.ONE_PAIR,
      cards: [...pairCards, ...kickers],
      kickers,
      description: `一对 ${pairRank}`,
    };
  }

  // 高牌
  return {
    handRank: HandRank.HIGH_CARD,
    cards: sorted,
    kickers: sorted.slice(1),
    description: `高牌 ${sorted[0].rank}`,
  };
};

/**
 * 比较两个手牌评估结果
 * @returns 正数表示 hand1 > hand2，0 表示平局，负数表示 hand1 < hand2
 */
export const compareHands = (
  hand1: HandEvaluation,
  hand2: HandEvaluation
): number => {
  // 先比较牌型等级
  if (hand1.handRank !== hand2.handRank) {
    return hand1.handRank - hand2.handRank;
  }

  // 牌型相同，比较具体牌的大小
  const cards1 = hand1.cards;
  const cards2 = hand2.cards;

  for (let i = 0; i < Math.min(cards1.length, cards2.length); i++) {
    const value1 = getRankValue(cards1[i].rank);
    const value2 = getRankValue(cards2[i].rank);

    if (value1 !== value2) {
      return value1 - value2;
    }
  }

  // 完全相同
  return 0;
};

/**
 * 获取所有n张牌的组合
 */
const getCombinations = (cards: Card[], n: number): Card[][] => {
  if (n === 1) {
    return cards.map((card) => [card]);
  }

  const combinations: Card[][] = [];

  for (let i = 0; i <= cards.length - n; i++) {
    const head = cards[i];
    const tailCombinations = getCombinations(cards.slice(i + 1), n - 1);

    for (const tail of tailCombinations) {
      combinations.push([head, ...tail]);
    }
  }

  return combinations;
};

/**
 * 获取牌型的中文名称
 */
export const getHandRankName = (handRank: HandRank): string => {
  const names: Record<HandRank, string> = {
    [HandRank.HIGH_CARD]: '高牌',
    [HandRank.ONE_PAIR]: '一对',
    [HandRank.TWO_PAIR]: '两对',
    [HandRank.THREE_OF_A_KIND]: '三条',
    [HandRank.STRAIGHT]: '顺子',
    [HandRank.FLUSH]: '同花',
    [HandRank.FULL_HOUSE]: '葫芦',
    [HandRank.FOUR_OF_A_KIND]: '四条',
    [HandRank.STRAIGHT_FLUSH]: '同花顺',
    [HandRank.ROYAL_FLUSH]: '皇家同花顺',
  };

  return names[handRank];
};

/**
 * 获取牌型的英文名称
 */
export const getHandRankNameEn = (handRank: HandRank): string => {
  const names: Record<HandRank, string> = {
    [HandRank.HIGH_CARD]: 'High Card',
    [HandRank.ONE_PAIR]: 'One Pair',
    [HandRank.TWO_PAIR]: 'Two Pair',
    [HandRank.THREE_OF_A_KIND]: 'Three of a Kind',
    [HandRank.STRAIGHT]: 'Straight',
    [HandRank.FLUSH]: 'Flush',
    [HandRank.FULL_HOUSE]: 'Full House',
    [HandRank.FOUR_OF_A_KIND]: 'Four of a Kind',
    [HandRank.STRAIGHT_FLUSH]: 'Straight Flush',
    [HandRank.ROYAL_FLUSH]: 'Royal Flush',
  };

  return names[handRank];
};