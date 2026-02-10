/**
 * 德州扑克胜率计算器
 * 使用蒙特卡洛模拟算法计算手牌胜率
 */

import { Card, createDeck, shuffleDeck } from './cardUtils';
import { evaluateHand, compareHands } from './handEvaluator';

/**
 * 胜率计算结果
 */
export interface EquityResult {
  win: number;
  tie: number;
  lose: number;
  winRate: number;
  tieRate: number;
  loseRate: number;
  simulations: number;
  outs?: number[];
  bestHand?: string;
}

/**
 * 计算配置
 */
export interface CalculationConfig {
  simulations?: number; // 模拟次数，默认10000
  opponents?: number; // 对手数量，默认1
  deadCards?: Card[]; // 已知的死牌
}

/**
 * 从牌组中移除指定的牌
 */
const removeCards = (deck: Card[], cardsToRemove: Card[]): Card[] => {
  return deck.filter((card) => {
    return !cardsToRemove.some(
      (removeCard) =>
        removeCard.suit === card.suit && removeCard.rank === card.rank
    );
  });
};

/**
 * 从牌组中随机抽取指定数量的牌
 */
const drawCards = (deck: Card[], count: number): Card[] => {
  const shuffled = shuffleDeck([...deck]);
  return shuffled.slice(0, count);
};

/**
 * 计算翻牌前胜率（对抗随机手牌）
 */
export const calculatePreflopEquity = (
  heroHand: Card[],
  config: CalculationConfig = {}
): EquityResult => {
  const { simulations = 10000, opponents = 1 } = config;

  if (heroHand.length !== 2) {
    throw new Error('手牌必须是2张牌');
  }

  let wins = 0;
  let ties = 0;
  let losses = 0;

  for (let i = 0; i < simulations; i++) {
    // 创建新牌组并移除英雄手牌
    let deck = createDeck();
    deck = removeCards(deck, heroHand);

    // 发对手手牌
    const opponentHands: Card[][] = [];
    for (let j = 0; j < opponents; j++) {
      const opponentHand = drawCards(deck, 2);
      opponentHands.push(opponentHand);
      deck = removeCards(deck, opponentHand);
    }

    // 发公共牌（5张）
    const communityCards = drawCards(deck, 5);

    // 评估所有手牌
    const heroResult = evaluateHand([...heroHand, ...communityCards]);
    const opponentResults = opponentHands.map((hand) =>
      evaluateHand([...hand, ...communityCards])
    );

    // 比较结果
    let isBest = true;
    let hasTie = false;

    for (const opponentResult of opponentResults) {
      const comparison = compareHands(heroResult, opponentResult);
      if (comparison < 0) {
        isBest = false;
        break;
      } else if (comparison === 0) {
        hasTie = true;
      }
    }

    if (isBest && !hasTie) {
      wins++;
    } else if (isBest && hasTie) {
      ties++;
    } else {
      losses++;
    }
  }

  return {
    win: wins,
    tie: ties,
    lose: losses,
    winRate: (wins / simulations) * 100,
    tieRate: (ties / simulations) * 100,
    loseRate: (losses / simulations) * 100,
    simulations,
  };
};

/**
 * 计算翻牌圈/转牌圈/河牌圈胜率
 */
export const calculatePostflopEquity = (
  heroHand: Card[],
  communityCards: Card[],
  config: CalculationConfig = {}
): EquityResult => {
  const { simulations = 10000, opponents = 1, deadCards = [] } = config;

  if (heroHand.length !== 2) {
    throw new Error('手牌必须是2张牌');
  }

  if (communityCards.length < 3 || communityCards.length > 5) {
    throw new Error('公共牌必须是3-5张');
  }

  let wins = 0;
  let ties = 0;
  let losses = 0;

  // 计算需要发的公共牌数量
  const remainingCommunityCards = 5 - communityCards.length;

  for (let i = 0; i < simulations; i++) {
    // 创建新牌组并移除已知牌
    let deck = createDeck();
    deck = removeCards(deck, [...heroHand, ...communityCards, ...deadCards]);

    // 发对手手牌
    const opponentHands: Card[][] = [];
    for (let j = 0; j < opponents; j++) {
      const opponentHand = drawCards(deck, 2);
      opponentHands.push(opponentHand);
      deck = removeCards(deck, opponentHand);
    }

    // 发剩余公共牌
    const newCommunityCards = drawCards(deck, remainingCommunityCards);
    const fullCommunityCards = [...communityCards, ...newCommunityCards];

    // 评估所有手牌
    const heroResult = evaluateHand([...heroHand, ...fullCommunityCards]);
    const opponentResults = opponentHands.map((hand) =>
      evaluateHand([...hand, ...fullCommunityCards])
    );

    // 比较结果
    let isBest = true;
    let hasTie = false;

    for (const opponentResult of opponentResults) {
      const comparison = compareHands(heroResult, opponentResult);
      if (comparison < 0) {
        isBest = false;
        break;
      } else if (comparison === 0) {
        hasTie = true;
      }
    }

    if (isBest && !hasTie) {
      wins++;
    } else if (isBest && hasTie) {
      ties++;
    } else {
      losses++;
    }
  }

  // 计算当前最佳牌型
  const currentBestHand = evaluateHand([...heroHand, ...communityCards]);

  return {
    win: wins,
    tie: ties,
    lose: losses,
    winRate: (wins / simulations) * 100,
    tieRate: (ties / simulations) * 100,
    loseRate: (losses / simulations) * 100,
    simulations,
    bestHand: currentBestHand.description,
  };
};

/**
 * 计算Outs（改进牌型的可能性）
 */
export const calculateOuts = (
  heroHand: Card[],
  communityCards: Card[]
): number[] => {
  if (heroHand.length !== 2) {
    return [];
  }

  if (communityCards.length < 3 || communityCards.length >= 5) {
    return [];
  }

  // 创建牌组并移除已知牌
  let deck = createDeck();
  deck = removeCards(deck, [...heroHand, ...communityCards]);

  const currentEval = evaluateHand([...heroHand, ...communityCards]);
  const outs: Card[] = [];

  // 测试每张剩余的牌
  for (const card of deck) {
    const testCards = [...heroHand, ...communityCards, card];
    const testEval = evaluateHand(testCards);

    // 如果牌型改进了，这张牌就是一个out
    if (testEval.rank > currentEval.rank) {
      outs.push(card);
    }
  }

  return [outs.length];
};

/**
 * 快速胜率估算（基于Outs）
 */
export const quickEquityEstimate = (
  outs: number,
  street: 'flop' | 'turn'
): number => {
  if (street === 'flop') {
    // 翻牌到河牌：Outs × 4
    return Math.min(outs * 4, 100);
  } else {
    // 转牌到河牌：Outs × 2
    return Math.min(outs * 2, 100);
  }
};

/**
 * 计算对抗特定手牌的胜率
 */
export const calculateHeadsUpEquity = (
  heroHand: Card[],
  villainHand: Card[],
  communityCards: Card[] = [],
  config: CalculationConfig = {}
): EquityResult => {
  const { simulations = 10000 } = config;

  if (heroHand.length !== 2 || villainHand.length !== 2) {
    throw new Error('手牌必须是2张牌');
  }

  if (communityCards.length > 5) {
    throw new Error('公共牌最多5张');
  }

  let wins = 0;
  let ties = 0;
  let losses = 0;

  const remainingCommunityCards = 5 - communityCards.length;

  for (let i = 0; i < simulations; i++) {
    // 创建新牌组并移除已知牌
    let deck = createDeck();
    deck = removeCards(deck, [...heroHand, ...villainHand, ...communityCards]);

    // 发剩余公共牌
    const newCommunityCards = drawCards(deck, remainingCommunityCards);
    const fullCommunityCards = [...communityCards, ...newCommunityCards];

    // 评估手牌
    const heroResult = evaluateHand([...heroHand, ...fullCommunityCards]);
    const villainResult = evaluateHand([...villainHand, ...fullCommunityCards]);

    // 比较结果
    const comparison = compareHands(heroResult, villainResult);

    if (comparison > 0) {
      wins++;
    } else if (comparison === 0) {
      ties++;
    } else {
      losses++;
    }
  }

  return {
    win: wins,
    tie: ties,
    lose: losses,
    winRate: (wins / simulations) * 100,
    tieRate: (ties / simulations) * 100,
    loseRate: (losses / simulations) * 100,
    simulations,
  };
};

/**
 * 批量计算多个手牌的胜率（用于范围计算）
 */
export const calculateRangeEquity = (
  heroHand: Card[],
  villainRange: Card[][],
  communityCards: Card[] = [],
  config: CalculationConfig = {}
): EquityResult => {
  const { simulations = 1000 } = config; // 范围计算使用较少的模拟次数

  let totalWins = 0;
  let totalTies = 0;
  let totalLosses = 0;
  let totalSimulations = 0;

  // 对范围内的每个手牌计算胜率
  for (const villainHand of villainRange) {
    try {
      const result = calculateHeadsUpEquity(
        heroHand,
        villainHand,
        communityCards,
        { simulations }
      );

      totalWins += result.win;
      totalTies += result.tie;
      totalLosses += result.lose;
      totalSimulations += result.simulations;
    } catch (error) {
      // 跳过无效的手牌组合
      continue;
    }
  }

  if (totalSimulations === 0) {
    return {
      win: 0,
      tie: 0,
      lose: 0,
      winRate: 0,
      tieRate: 0,
      loseRate: 0,
      simulations: 0,
    };
  }

  return {
    win: totalWins,
    tie: totalTies,
    lose: totalLosses,
    winRate: (totalWins / totalSimulations) * 100,
    tieRate: (totalTies / totalSimulations) * 100,
    loseRate: (totalLosses / totalSimulations) * 100,
    simulations: totalSimulations,
  };
};
