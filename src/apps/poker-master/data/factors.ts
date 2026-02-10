/**
 * 影响因素数据
 */

export interface Factor {
  id: string;
  name: string;
  category: string;
  description: string;
  importance: 'high' | 'medium' | 'low';
  examples: string[];
  improvements: string[];
  relatedFactors?: string[];
}

export const factorCategories = [
  { id: 'position', name: '位置因素', icon: '📍' },
  { id: 'stack', name: '筹码因素', icon: '💰' },
  { id: 'opponent', name: '对手因素', icon: '👥' },
  { id: 'psychology', name: '心理因素', icon: '🧠' },
];

export const factors: Factor[] = [
  // 位置因素
  {
    id: 'early-position',
    name: '早期位置（EP）',
    category: 'position',
    description: '在翻牌前行动顺序靠前的位置，包括UTG（枪口位）和UTG+1。早期位置需要更强的起手牌，因为后面还有很多玩家要行动。',
    importance: 'high',
    examples: [
      '在UTG位置，应该只玩顶级手牌（AA、KK、QQ、AK等）',
      '早期位置加注后被3-bet，需要更谨慎地评估继续游戏的价值',
      '在EP位置用中等牌力跟注容易陷入被动局面',
    ],
    improvements: [
      '严格控制起手牌范围，只玩强牌',
      '避免用投机性手牌（如小对子、同花连牌）在EP位置跟注',
      '加注时使用标准加注尺度（2.5-3BB）',
      '被3-bet时，只用顶级手牌继续',
    ],
    relatedFactors: ['late-position', 'hand-range'],
  },
  {
    id: 'middle-position',
    name: '中间位置（MP）',
    category: 'position',
    description: '在翻牌前行动顺序居中的位置，包括MP1和MP2。中间位置可以适当放宽起手牌范围，但仍需谨慎。',
    importance: 'high',
    examples: [
      '在MP位置可以加注更多的手牌（如AJ、KQ、中等对子）',
      '观察前面玩家的行动，调整自己的策略',
      '对后面位置的加注要有所防备',
    ],
    improvements: [
      '扩大起手牌范围，但保持选择性',
      '注意观察前面玩家的倾向',
      '对后面位置的3-bet要有应对计划',
      '利用位置优势进行半诈唬',
    ],
    relatedFactors: ['early-position', 'late-position'],
  },
  {
    id: 'late-position',
    name: '后期位置（LP）',
    category: 'position',
    description: '在翻牌前行动顺序靠后的位置，包括CO（关煞位）和BTN（按钮位）。后期位置是最有利的位置，可以玩更多的手牌。',
    importance: 'high',
    examples: [
      '在BTN位置可以加注偷盲（steal blinds）',
      '后期位置可以用更多的手牌进行3-bet',
      '翻牌后有位置优势，可以更好地控制底池',
    ],
    improvements: [
      '大幅扩大起手牌范围',
      '积极利用位置优势进行偷盲',
      '翻牌后利用位置进行持续下注',
      '对盲注位置的防守要有策略',
    ],
    relatedFactors: ['blind-position', 'steal-attempt'],
  },
  {
    id: 'blind-position',
    name: '盲注位置',
    category: 'position',
    description: '小盲（SB）和大盲（BB）位置。盲注位置在翻牌前最后行动，但翻牌后第一个行动，处于不利位置。',
    importance: 'high',
    examples: [
      '大盲位置可以用更宽的范围防守',
      '小盲位置通常应该弃牌或加注，避免跟注',
      '盲注对盲注的对抗需要特殊策略',
    ],
    improvements: [
      '大盲位置根据底池赔率防守',
      '小盲位置避免跟注，选择弃牌或加注',
      '翻牌后谨慎行动，因为位置不利',
      '对偷盲行为要有合理的防守频率',
    ],
    relatedFactors: ['late-position', 'pot-odds'],
  },

  // 筹码因素
  {
    id: 'deep-stack',
    name: '深筹码（Deep Stack）',
    category: 'stack',
    description: '有效筹码量大于100BB。深筹码游戏中，隐含赔率更重要，可以用更多投机性手牌。',
    importance: 'high',
    examples: [
      '深筹码时，小对子和同花连牌的价值增加',
      '可以进行更多的翻牌后游戏',
      '诈唬和半诈唬的空间更大',
    ],
    improvements: [
      '重视隐含赔率，用投机性手牌看翻牌',
      '翻牌后可以进行多轮下注',
      '避免在翻牌前全下（除非有顶级手牌）',
      '利用筹码优势施加压力',
    ],
    relatedFactors: ['implied-odds', 'post-flop-play'],
  },
  {
    id: 'medium-stack',
    name: '中等筹码',
    category: 'stack',
    description: '有效筹码量在30-100BB之间。中等筹码需要平衡翻牌前和翻牌后的游戏。',
    importance: 'medium',
    examples: [
      '中等筹码时，需要更谨慎地选择进入底池的手牌',
      '翻牌后的游戏空间有限',
      '避免陷入困难的决策',
    ],
    improvements: [
      '选择性地进入底池',
      '翻牌前加注尺度要合理',
      '避免用边缘牌力陷入大底池',
      '注意底池承诺（pot commitment）',
    ],
    relatedFactors: ['pot-commitment', 'hand-selection'],
  },
  {
    id: 'short-stack',
    name: '短筹码（Short Stack）',
    category: 'stack',
    description: '有效筹码量小于30BB。短筹码游戏更简单，主要是翻牌前的全下或弃牌决策。',
    importance: 'high',
    examples: [
      '短筹码时，翻牌后游戏空间很小',
      '需要更激进地寻找全下机会',
      '避免用弱牌跟注，浪费筹码',
    ],
    improvements: [
      '使用推或弃（push or fold）策略',
      '扩大全下范围，不要等待顶级手牌',
      '注意对手的跟注范围',
      '利用弃牌率（fold equity）',
    ],
    relatedFactors: ['push-fold', 'fold-equity'],
  },
  {
    id: 'effective-stack',
    name: '有效筹码',
    category: 'stack',
    description: '对局中两个玩家中较少的筹码量。有效筹码决定了底池的最大规模。',
    importance: 'high',
    examples: [
      '你有200BB，对手有50BB，有效筹码是50BB',
      '有效筹码决定了你能赢或输的最大金额',
      '根据有效筹码调整策略',
    ],
    improvements: [
      '始终关注有效筹码量',
      '根据有效筹码调整起手牌范围',
      '深筹码对深筹码时更谨慎',
      '短筹码对短筹码时更激进',
    ],
    relatedFactors: ['deep-stack', 'short-stack'],
  },

  // 对手因素
  {
    id: 'tight-player',
    name: '紧凶型玩家（TAG）',
    category: 'opponent',
    description: '只玩强牌，但玩得很激进。这类玩家是最难对付的对手。',
    importance: 'high',
    examples: [
      'TAG玩家的加注通常代表强牌',
      '对TAG玩家的诈唬成功率较低',
      'TAG玩家的弃牌率较高',
    ],
    improvements: [
      '尊重TAG玩家的加注',
      '避免用边缘牌力跟注TAG玩家',
      '在有位置优势时可以尝试偷取底池',
      '注意TAG玩家的下注模式',
    ],
    relatedFactors: ['loose-player', 'player-type'],
  },
  {
    id: 'loose-player',
    name: '松凶型玩家（LAG）',
    category: 'opponent',
    description: '玩很多手牌，且玩得很激进。这类玩家波动大，但长期可能盈利。',
    importance: 'high',
    examples: [
      'LAG玩家的加注范围很宽',
      '对LAG玩家可以用更多的手牌跟注',
      'LAG玩家的诈唬频率高',
    ],
    improvements: [
      '用强牌慢打（slow play）',
      '让LAG玩家主导行动',
      '在翻牌后用顶对或更好的牌跟注',
      '避免被LAG玩家的激进打法吓倒',
    ],
    relatedFactors: ['tight-player', 'bluff-frequency'],
  },
  {
    id: 'passive-player',
    name: '被动型玩家（Fish）',
    category: 'opponent',
    description: '跟注太多，加注太少。这类玩家是主要的利润来源。',
    importance: 'medium',
    examples: [
      '被动玩家很少诈唬',
      '被动玩家的下注通常代表强牌',
      '被动玩家容易被价值下注',
    ],
    improvements: [
      '对被动玩家进行价值下注',
      '避免诈唬被动玩家',
      '用强牌下注更大的尺度',
      '不要慢打，直接下注获取价值',
    ],
    relatedFactors: ['value-betting', 'bluff-frequency'],
  },
  {
    id: 'player-count',
    name: '玩家数量',
    category: 'opponent',
    description: '参与底池的玩家数量。玩家越多，需要的手牌越强。',
    importance: 'high',
    examples: [
      '多人底池中，顶对的价值降低',
      '多人底池中，听牌的隐含赔率增加',
      '单挑时，可以用更弱的牌进行价值下注',
    ],
    improvements: [
      '多人底池中只用强牌继续',
      '单挑时可以更激进',
      '根据玩家数量调整下注尺度',
      '多人底池中避免诈唬',
    ],
    relatedFactors: ['hand-strength', 'pot-odds'],
  },

  // 心理因素
  {
    id: 'tilt',
    name: '情绪失控（Tilt）',
    category: 'psychology',
    description: '因为连续输牌或坏节奏（bad beat）而情绪失控，做出非理性决策。',
    importance: 'high',
    examples: [
      '输掉大底池后立即玩弱牌',
      '因为愤怒而过度激进',
      '追逐损失，玩太多手牌',
    ],
    improvements: [
      '识别自己的情绪状态',
      '输掉大底池后休息一下',
      '设置止损点',
      '专注于正确的决策，而不是结果',
    ],
    relatedFactors: ['bankroll-management', 'mental-game'],
  },
  {
    id: 'patience',
    name: '耐心',
    category: 'psychology',
    description: '等待好牌和好机会的能力。耐心是德州扑克最重要的品质之一。',
    importance: 'high',
    examples: [
      '长时间没有好牌时保持冷静',
      '不因为无聊而玩弱牌',
      '等待有利的情况',
    ],
    improvements: [
      '接受长时间弃牌是正常的',
      '专注于质量而不是数量',
      '利用等待时间观察对手',
      '保持纪律性',
    ],
    relatedFactors: ['discipline', 'hand-selection'],
  },
  {
    id: 'confidence',
    name: '自信心',
    category: 'psychology',
    description: '相信自己的决策和能力。自信但不自大是成功的关键。',
    importance: 'medium',
    examples: [
      '在正确的时机进行大额下注',
      '不被对手的激进打法吓倒',
      '坚持自己的策略',
    ],
    improvements: [
      '通过学习和实践建立自信',
      '记录和分析自己的游戏',
      '从错误中学习',
      '保持谦逊，持续改进',
    ],
    relatedFactors: ['mental-game', 'decision-making'],
  },
  {
    id: 'focus',
    name: '专注力',
    category: 'psychology',
    description: '保持注意力集中，观察对手和牌桌动态。专注力直接影响决策质量。',
    importance: 'high',
    examples: [
      '注意对手的下注模式',
      '记住对手之前的行动',
      '观察对手的身体语言（线下）',
    ],
    improvements: [
      '避免在疲劳时游戏',
      '减少干扰（手机、电视等）',
      '定期休息保持专注',
      '做笔记记录对手信息',
    ],
    relatedFactors: ['observation', 'mental-game'],
  },
];

/**
 * 根据类别获取因素
 */
export const getFactorsByCategory = (categoryId: string): Factor[] => {
  return factors.filter((factor) => factor.category === categoryId);
};

/**
 * 根据ID获取因素
 */
export const getFactorById = (id: string): Factor | undefined => {
  return factors.find((factor) => factor.id === id);
};

/**
 * 获取相关因素
 */
export const getRelatedFactors = (factorId: string): Factor[] => {
  const factor = getFactorById(factorId);
  if (!factor || !factor.relatedFactors) {
    return [];
  }
  
  return factor.relatedFactors
    .map((id) => getFactorById(id))
    .filter((f): f is Factor => f !== undefined);
};
