import { Strategy, StrategyCategory } from '@poker-master/types/types';

/**
 * 德州扑克策略库
 */
export const STRATEGIES: Strategy[] = [
  // 起手牌选择策略
  {
    id: 'starting-hands-premium',
    title: '优质起手牌策略',
    category: StrategyCategory.STARTING_HANDS,
    difficulty: 'beginner',
    description: '学习识别和游戏优质起手牌，这是盈利的基础。',
    principle:
      '优质起手牌包括高对子（AA-JJ）、高同花连牌（AKs-AJs）和高非同花大牌（AK-AQ）。这些牌在翻牌前就有很高的胜率。',
    scenarios: [
      '在任何位置都可以加注',
      '面对加注可以再加注',
      '多人底池中仍然有优势',
    ],
    examples: [
      {
        situation: '你在按钮位拿到 A♠ A♥',
        action: '加注到3倍大盲注',
        reasoning: 'AA是最强的起手牌，应该积极加注建立底池',
      },
      {
        situation: '枪口位加注，你在关煞位拿到 K♠ K♦',
        action: '再加注到原加注的3倍',
        reasoning: 'KK是第二强的起手牌，应该再加注保护手牌',
      },
    ],
    tips: [
      '不要慢打AA或KK，应该积极加注',
      '注意对手的范围，避免过度投入',
      '在多人底池中要更谨慎',
    ],
  },
  {
    id: 'starting-hands-position',
    title: '位置相关起手牌策略',
    category: StrategyCategory.STARTING_HANDS,
    difficulty: 'intermediate',
    description: '根据位置调整起手牌范围，位置越好可以游戏的牌越多。',
    principle:
      '位置是德州扑克中最重要的因素之一。在后位可以看到对手的行动后再做决定，因此可以游戏更宽的范围。',
    scenarios: [
      '枪口位：只游戏最强的15%手牌',
      '中位：可以游戏20-25%的手牌',
      '按钮位：可以游戏30-40%的手牌',
    ],
    examples: [
      {
        situation: '你在枪口位拿到 9♠ 9♥',
        action: '加注到3倍大盲注',
        reasoning: '99在枪口位是可以游戏的牌，但要小心翻牌后的高牌',
      },
      {
        situation: '你在按钮位拿到 7♠ 6♠，前面都弃牌',
        action: '加注偷盲',
        reasoning: '在按钮位可以用更宽的范围偷盲注',
      },
    ],
    tips: [
      '位置越早，起手牌要求越高',
      '在按钮位可以更激进',
      '注意对手的游戏风格调整范围',
    ],
  },

  // 翻牌圈策略
  {
    id: 'flop-continuation-bet',
    title: '持续下注策略',
    category: StrategyCategory.FLOP_PLAY,
    difficulty: 'beginner',
    description: '翻牌前加注者在翻牌圈继续下注，这是最常见的策略。',
    principle:
      '持续下注（C-Bet）利用翻牌前的主动权继续施压。即使没有击中翻牌，对手也可能弃牌。',
    scenarios: [
      '你是翻牌前加注者',
      '翻牌面对你的范围有利',
      '对手数量较少（1-2人）',
    ],
    examples: [
      {
        situation: '你用 A♠ K♦ 加注，翻牌是 Q♥ 7♣ 2♠',
        action: '下注2/3底池',
        reasoning: '虽然没击中，但翻牌面干燥，对手也可能没击中',
      },
      {
        situation: '你用 J♠ J♥ 加注，翻牌是 A♦ K♠ 9♣',
        action: '过牌',
        reasoning: '翻牌面对对手范围有利，不适合持续下注',
      },
    ],
    tips: [
      '不要在所有翻牌面都持续下注',
      '对手越多，持续下注成功率越低',
      '注意翻牌面的结构',
    ],
  },
  {
    id: 'flop-draw-play',
    title: '听牌游戏策略',
    category: StrategyCategory.FLOP_PLAY,
    difficulty: 'intermediate',
    description: '如何正确游戏同花听牌和顺子听牌。',
    principle:
      '听牌需要考虑底池赔率和隐含赔率。强听牌（9个以上outs）可以激进游戏，弱听牌需要好的赔率才能跟注。',
    scenarios: [
      '同花听牌（9个outs）',
      '两端顺子听牌（8个outs）',
      '组合听牌（12个以上outs）',
    ],
    examples: [
      {
        situation: '你有 A♠ K♠，翻牌是 Q♠ 9♠ 3♥',
        action: '加注或半诈唬',
        reasoning: '同花听牌+两张高牌，有很多outs',
      },
      {
        situation: '你有 8♦ 7♦，翻牌是 9♠ 6♣ 2♥',
        action: '跟注或弃牌',
        reasoning: '两端顺子听牌，需要好的赔率',
      },
    ],
    tips: [
      '计算你的outs数量',
      '考虑隐含赔率',
      '强听牌可以半诈唬',
    ],
  },

  // 转牌圈策略
  {
    id: 'turn-pot-control',
    title: '底池控制策略',
    category: StrategyCategory.TURN_PLAY,
    difficulty: 'intermediate',
    description: '在转牌圈控制底池大小，避免过度投入。',
    principle:
      '转牌圈是关键决策点。如果你的牌不够强，应该控制底池大小；如果牌很强，应该继续建立底池。',
    scenarios: [
      '你有中等强度的牌（顶对弱踢脚）',
      '对手显示出强牌迹象',
      '底池已经很大',
    ],
    examples: [
      {
        situation: '你有 A♠ 9♦，公共牌是 A♥ K♣ 7♠ 4♦',
        action: '过牌或小额下注',
        reasoning: '顶对弱踢脚，不想让底池太大',
      },
      {
        situation: '你有 K♠ K♥，公共牌是 Q♦ J♠ 10♣ 9♥',
        action: '谨慎游戏或弃牌',
        reasoning: '公共牌有很多顺子可能，要小心',
      },
    ],
    tips: [
      '评估你的牌力相对强度',
      '注意公共牌的危险性',
      '不要害怕弃掉中等牌',
    ],
  },

  // 河牌圈策略
  {
    id: 'river-value-betting',
    title: '河牌价值下注',
    category: StrategyCategory.RIVER_PLAY,
    difficulty: 'intermediate',
    description: '在河牌圈最大化强牌的价值。',
    principle:
      '河牌圈是最后一次下注机会。要准确评估对手的范围，选择合适的下注大小来最大化价值。',
    scenarios: [
      '你有很强的牌（两对以上）',
      '对手可能有次强牌',
      '底池已经有一定大小',
    ],
    examples: [
      {
        situation: '你有 A♠ K♠，公共牌是 A♥ K♣ 7♠ 4♦ 2♣',
        action: '下注2/3到3/4底池',
        reasoning: '两对很强，对手可能有顶对会跟注',
      },
      {
        situation: '你有 9♠ 8♠，公共牌是 J♠ 10♠ 7♣ 6♥ 5♠',
        action: '下注底池大小',
        reasoning: '完成了同花，可以大额价值下注',
      },
    ],
    tips: [
      '考虑对手的跟注范围',
      '不要下注太大吓跑对手',
      '也不要下注太小损失价值',
    ],
  },
  {
    id: 'river-bluffing',
    title: '河牌诈唬策略',
    category: StrategyCategory.RIVER_PLAY,
    difficulty: 'advanced',
    description: '在河牌圈进行有效的诈唬。',
    principle:
      '河牌诈唬需要讲故事。你的下注要符合你之前的行动，让对手相信你有强牌。',
    scenarios: [
      '你的听牌没有完成',
      '对手显示出弱牌迹象',
      '公共牌有利于你的范围',
    ],
    examples: [
      {
        situation: '你有 A♠ K♠，公共牌是 Q♥ J♦ 9♣ 7♠ 2♣',
        action: '下注2/3底池',
        reasoning: '虽然只有高牌，但可以代表顺子或两对',
      },
      {
        situation: '你有 7♦ 6♦，公共牌是 A♠ K♣ Q♥ J♠ 10♠',
        action: '弃牌',
        reasoning: '公共牌太强，诈唬不可信',
      },
    ],
    tips: [
      '选择合适的诈唬时机',
      '注意对手的类型',
      '不要过度诈唬',
    ],
  },

  // 高级策略
  {
    id: 'advanced-range-analysis',
    title: '范围分析策略',
    category: StrategyCategory.ADVANCED,
    difficulty: 'advanced',
    description: '分析对手的手牌范围，做出最优决策。',
    principle:
      '不要只考虑对手可能有什么牌，而要考虑对手的整个范围。根据对手的行动缩小范围，评估你的牌对抗这个范围的胜率。',
    scenarios: [
      '对手在不同位置的开局范围',
      '对手面对加注的反应',
      '对手在不同公共牌面的行动',
    ],
    examples: [
      {
        situation: '枪口位玩家加注，你在按钮位拿到 A♠ Q♦',
        action: '跟注或弃牌',
        reasoning: '枪口位范围很强，AQ可能处于劣势',
      },
      {
        situation: '对手在干燥翻牌面过牌-加注',
        action: '评估对手范围',
        reasoning: '过牌-加注通常代表很强的牌或诈唬',
      },
    ],
    tips: [
      '记录对手的游戏模式',
      '根据位置调整范围估计',
      '考虑对手的频率',
    ],
  },
  {
    id: 'advanced-gto',
    title: 'GTO平衡策略',
    category: StrategyCategory.ADVANCED,
    difficulty: 'advanced',
    description: '学习博弈论最优策略，建立平衡的游戏风格。',
    principle:
      'GTO策略追求无法被剥削的平衡。通过混合价值下注和诈唬，让对手无法利用你的模式。',
    scenarios: [
      '在相同情况下混合不同行动',
      '平衡你的下注范围',
      '防止被对手剥削',
    ],
    examples: [
      {
        situation: '河牌圈你有坚果牌',
        action: '有时下注，有时过牌',
        reasoning: '如果总是下注，对手会学会弃牌',
      },
      {
        situation: '翻牌圈持续下注',
        action: '混合价值牌和诈唬',
        reasoning: '让对手无法判断你的牌力',
      },
    ],
    tips: [
      '不要太可预测',
      '平衡你的范围',
      '根据对手调整',
    ],
  },

  // 锦标赛策略
  {
    id: 'tournament-icm',
    title: 'ICM锦标赛策略',
    category: StrategyCategory.TOURNAMENT,
    difficulty: 'advanced',
    description: '理解ICM（独立筹码模型）在锦标赛中的应用。',
    principle:
      '在锦标赛中，筹码的价值不是线性的。接近奖金圈时，保存筹码比冒险更重要。',
    scenarios: [
      '泡沫期（接近奖金圈）',
      '决赛桌',
      '短筹码情况',
    ],
    examples: [
      {
        situation: '泡沫期，你是中等筹码',
        action: '更保守地游戏',
        reasoning: '让短筹码玩家先出局',
      },
      {
        situation: '决赛桌，你是筹码领先者',
        action: '对短筹码施压',
        reasoning: '利用ICM压力迫使对手弃牌',
      },
    ],
    tips: [
      '理解筹码的真实价值',
      '在泡沫期更保守',
      '作为大筹码要更激进',
    ],
  },
];

/**
 * 按类别获取策略
 */
export const getStrategiesByCategory = (
  category: StrategyCategory
): Strategy[] => {
  return STRATEGIES.filter((strategy) => strategy.category === category);
};

/**
 * 按难度获取策略
 */
export const getStrategiesByDifficulty = (
  difficulty: 'beginner' | 'intermediate' | 'advanced'
): Strategy[] => {
  return STRATEGIES.filter((strategy) => strategy.difficulty === difficulty);
};

/**
 * 搜索策略
 */
export const searchStrategies = (keyword: string): Strategy[] => {
  const lowerKeyword = keyword.toLowerCase();
  return STRATEGIES.filter(
    (strategy) =>
      strategy.title.toLowerCase().includes(lowerKeyword) ||
      strategy.description.toLowerCase().includes(lowerKeyword) ||
      strategy.principle.toLowerCase().includes(lowerKeyword)
  );
};

/**
 * 根据ID获取策略
 */
export const getStrategyById = (id: string): Strategy | undefined => {
  return STRATEGIES.find((strategy) => strategy.id === id);
};