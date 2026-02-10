/**
 * 德州扑克概率数据
 */

/**
 * 起手牌概率数据
 */
export interface StartingHandProbability {
  hand: string;
  description: string;
  probability: number;
  ratio: string;
  category: 'premium' | 'strong' | 'playable' | 'marginal' | 'weak';
}

/**
 * 牌型形成概率数据
 */
export interface HandTypeProbability {
  handType: string;
  stage: 'preflop' | 'flop' | 'turn' | 'river';
  probability: number;
  ratio: string;
  description: string;
  examples?: string[];
}

/**
 * 改进概率数据
 */
export interface ImprovementProbability {
  currentHand: string;
  targetHand: string;
  outs: number;
  flopToTurn: number;
  flopToRiver: number;
  turnToRiver: number;
  description: string;
}

/**
 * 起手牌概率表
 */
export const STARTING_HAND_PROBABILITIES: StartingHandProbability[] = [
  {
    hand: 'AA',
    description: '口袋对A',
    probability: 0.45,
    ratio: '1:220',
    category: 'premium',
  },
  {
    hand: 'KK',
    description: '口袋对K',
    probability: 0.45,
    ratio: '1:220',
    category: 'premium',
  },
  {
    hand: 'QQ',
    description: '口袋对Q',
    probability: 0.45,
    ratio: '1:220',
    category: 'premium',
  },
  {
    hand: 'JJ',
    description: '口袋对J',
    probability: 0.45,
    ratio: '1:220',
    category: 'premium',
  },
  {
    hand: 'AKs',
    description: 'AK同花',
    probability: 0.30,
    ratio: '1:331',
    category: 'premium',
  },
  {
    hand: 'AK',
    description: 'AK非同花',
    probability: 0.90,
    ratio: '1:110',
    category: 'strong',
  },
  {
    hand: 'TT',
    description: '口袋对10',
    probability: 0.45,
    ratio: '1:220',
    category: 'strong',
  },
  {
    hand: '99',
    description: '口袋对9',
    probability: 0.45,
    ratio: '1:220',
    category: 'strong',
  },
  {
    hand: 'AQs',
    description: 'AQ同花',
    probability: 0.30,
    ratio: '1:331',
    category: 'strong',
  },
  {
    hand: 'AJs',
    description: 'AJ同花',
    probability: 0.30,
    ratio: '1:331',
    category: 'strong',
  },
  {
    hand: '88',
    description: '口袋对8',
    probability: 0.45,
    ratio: '1:220',
    category: 'playable',
  },
  {
    hand: '77',
    description: '口袋对7',
    probability: 0.45,
    ratio: '1:220',
    category: 'playable',
  },
  {
    hand: 'AQ',
    description: 'AQ非同花',
    probability: 0.90,
    ratio: '1:110',
    category: 'playable',
  },
  {
    hand: 'KQs',
    description: 'KQ同花',
    probability: 0.30,
    ratio: '1:331',
    category: 'playable',
  },
  {
    hand: '任意对子',
    description: '任意口袋对子',
    probability: 5.88,
    ratio: '1:16',
    category: 'playable',
  },
  {
    hand: '同花牌',
    description: '任意两张同花牌',
    probability: 23.53,
    ratio: '1:3.3',
    category: 'marginal',
  },
  {
    hand: '连牌',
    description: '任意连续牌',
    probability: 15.69,
    ratio: '1:5.4',
    category: 'marginal',
  },
];

/**
 * 牌型形成概率表
 */
export const HAND_TYPE_PROBABILITIES: HandTypeProbability[] = [
  // 翻牌前
  {
    handType: '对子',
    stage: 'preflop',
    probability: 5.88,
    ratio: '1:16',
    description: '拿到任意口袋对子的概率',
    examples: ['AA', 'KK', '22'],
  },
  {
    handType: '同花牌',
    stage: 'preflop',
    probability: 23.53,
    ratio: '1:3.3',
    description: '拿到两张同花牌的概率',
    examples: ['A♠ K♠', 'Q♥ 7♥'],
  },
  {
    handType: '连牌',
    stage: 'preflop',
    probability: 15.69,
    ratio: '1:5.4',
    description: '拿到连续牌的概率',
    examples: ['9-8', 'K-Q', '5-4'],
  },

  // 翻牌圈
  {
    handType: '三条',
    stage: 'flop',
    probability: 11.8,
    ratio: '1:7.5',
    description: '口袋对子在翻牌圈击中三条的概率',
    examples: ['手牌JJ，翻牌J72'],
  },
  {
    handType: '两对',
    stage: 'flop',
    probability: 2.0,
    ratio: '1:49',
    description: '两张不同牌在翻牌圈击中两对的概率',
    examples: ['手牌AK，翻牌AK7'],
  },
  {
    handType: '顶对',
    stage: 'flop',
    probability: 29.0,
    ratio: '1:2.5',
    description: '击中翻牌最大牌的对子',
    examples: ['手牌AK，翻牌A72'],
  },
  {
    handType: '同花听牌',
    stage: 'flop',
    probability: 10.9,
    ratio: '1:8.2',
    description: '同花牌在翻牌圈形成同花听牌的概率',
    examples: ['手牌A♠K♠，翻牌Q♠9♠3♥'],
  },
  {
    handType: '顺子听牌',
    stage: 'flop',
    probability: 10.5,
    ratio: '1:8.5',
    description: '连牌在翻牌圈形成顺子听牌的概率',
    examples: ['手牌98，翻牌JT2'],
  },

  // 转牌圈
  {
    handType: '完成同花',
    stage: 'turn',
    probability: 19.6,
    ratio: '1:4.1',
    description: '翻牌圈同花听牌在转牌完成的概率',
    examples: ['翻牌有4张同花，转牌第5张同花'],
  },
  {
    handType: '完成顺子',
    stage: 'turn',
    probability: 17.4,
    ratio: '1:4.75',
    description: '翻牌圈两端顺子听牌在转牌完成的概率',
    examples: ['翻牌JT98，转牌Q或7'],
  },

  // 河牌圈
  {
    handType: '完成同花',
    stage: 'river',
    probability: 19.6,
    ratio: '1:4.1',
    description: '转牌圈同花听牌在河牌完成的概率',
  },
  {
    handType: '完成顺子',
    stage: 'river',
    probability: 17.4,
    ratio: '1:4.75',
    description: '转牌圈两端顺子听牌在河牌完成的概率',
  },
  {
    handType: '翻牌到河牌完成同花',
    stage: 'river',
    probability: 35.0,
    ratio: '1:1.86',
    description: '翻牌圈同花听牌到河牌完成的概率',
  },
  {
    handType: '翻牌到河牌完成顺子',
    stage: 'river',
    probability: 31.5,
    ratio: '1:2.17',
    description: '翻牌圈两端顺子听牌到河牌完成的概率',
  },
];

/**
 * 改进概率表（基于Outs）
 */
export const IMPROVEMENT_PROBABILITIES: ImprovementProbability[] = [
  {
    currentHand: '同花听牌',
    targetHand: '同花',
    outs: 9,
    flopToTurn: 19.1,
    flopToRiver: 35.0,
    turnToRiver: 19.6,
    description: '有9张牌可以完成同花',
  },
  {
    currentHand: '两端顺子听牌',
    targetHand: '顺子',
    outs: 8,
    flopToTurn: 17.0,
    flopToRiver: 31.5,
    turnToRiver: 17.4,
    description: '有8张牌可以完成顺子',
  },
  {
    currentHand: '同花+顺子听牌',
    targetHand: '同花或顺子',
    outs: 15,
    flopToTurn: 31.9,
    flopToRiver: 54.1,
    turnToRiver: 32.6,
    description: '有15张牌可以完成同花或顺子',
  },
  {
    currentHand: '一对',
    targetHand: '三条',
    outs: 2,
    flopToTurn: 4.3,
    flopToRiver: 8.4,
    turnToRiver: 4.3,
    description: '有2张牌可以完成三条',
  },
  {
    currentHand: '一对',
    targetHand: '两对或三条',
    outs: 5,
    flopToTurn: 10.6,
    flopToRiver: 20.0,
    turnToRiver: 10.9,
    description: '有5张牌可以改进',
  },
  {
    currentHand: '两对',
    targetHand: '葫芦',
    outs: 4,
    flopToTurn: 8.5,
    flopToRiver: 16.5,
    turnToRiver: 8.7,
    description: '有4张牌可以完成葫芦',
  },
  {
    currentHand: '三条',
    targetHand: '葫芦或四条',
    outs: 7,
    flopToTurn: 14.9,
    flopToRiver: 28.0,
    turnToRiver: 15.2,
    description: '有7张牌可以改进',
  },
  {
    currentHand: '内听顺子',
    targetHand: '顺子',
    outs: 4,
    flopToTurn: 8.5,
    flopToRiver: 16.5,
    turnToRiver: 8.7,
    description: '有4张牌可以完成顺子',
  },
  {
    currentHand: '高牌',
    targetHand: '一对',
    outs: 6,
    flopToTurn: 12.8,
    flopToRiver: 24.1,
    turnToRiver: 13.0,
    description: '有6张牌可以击中对子',
  },
];

/**
 * 根据Outs计算概率
 */
export const calculateProbabilityFromOuts = (outs: number, cards: number): number => {
  const remaining = 52 - cards;
  return (outs / remaining) * 100;
};

/**
 * 计算翻牌到河牌的概率（两次机会）
 */
export const calculateFlopToRiverProbability = (outs: number): number => {
  const remaining = 47; // 52 - 2手牌 - 3翻牌
  const missOnTurn = (remaining - outs) / remaining;
  const missOnRiver = (remaining - 1 - outs) / (remaining - 1);
  const missOnBoth = missOnTurn * missOnRiver;
  return (1 - missOnBoth) * 100;
};

/**
 * 快速计算规则（Rule of 2 and 4）
 */
export const quickCalculation = {
  rule: '2和4法则',
  description: '快速估算改进概率的简单方法',
  method: {
    flopToTurn: 'Outs × 2 ≈ 转牌概率',
    flopToRiver: 'Outs × 4 ≈ 河牌概率',
    turnToRiver: 'Outs × 2 ≈ 河牌概率',
  },
  examples: [
    {
      situation: '同花听牌（9个outs）',
      calculation: '9 × 2 = 18%（转牌）, 9 × 4 = 36%（河牌）',
      actual: '实际：19.1%（转牌）, 35%（河牌）',
    },
    {
      situation: '顺子听牌（8个outs）',
      calculation: '8 × 2 = 16%（转牌）, 8 × 4 = 32%（河牌）',
      actual: '实际：17%（转牌）, 31.5%（河牌）',
    },
  ],
};

/**
 * 常见场景概率
 */
export const COMMON_SCENARIOS = [
  {
    scenario: '口袋对子击中三条',
    stage: '翻牌圈',
    probability: 11.8,
    ratio: '1:7.5',
    description: '你的口袋对子在翻牌圈变成三条',
  },
  {
    scenario: '口袋对子击中三条或更好',
    stage: '到河牌',
    probability: 19.0,
    ratio: '1:4.3',
    description: '从翻牌前到河牌，口袋对子改进成三条或更好',
  },
  {
    scenario: 'AK击中对子',
    stage: '翻牌圈',
    probability: 32.4,
    ratio: '1:2.1',
    description: 'AK在翻牌圈至少击中一对',
  },
  {
    scenario: 'AK击中两对或更好',
    stage: '翻牌圈',
    probability: 2.0,
    ratio: '1:49',
    description: 'AK在翻牌圈击中两对或更好',
  },
  {
    scenario: '翻牌出现对子',
    stage: '翻牌圈',
    probability: 16.9,
    ratio: '1:4.9',
    description: '翻牌三张牌中有一对',
  },
  {
    scenario: '翻牌出现三条',
    stage: '翻牌圈',
    probability: 0.24,
    ratio: '1:424',
    description: '翻牌三张牌都是同一点数',
  },
  {
    scenario: '翻牌同花面',
    stage: '翻牌圈',
    probability: 5.2,
    ratio: '1:18',
    description: '翻牌三张牌都是同一花色',
  },
  {
    scenario: '对手有更大对子',
    stage: '翻牌前',
    probability: 19.5,
    ratio: '1:4.1',
    description: '你有口袋对子，对手有更大的口袋对子',
  },
];