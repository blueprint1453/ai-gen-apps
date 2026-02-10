import { Term, TermCategory } from '@poker-master/types/types';

/**
 * 德州扑克专业术语词典
 */
export const GLOSSARY_TERMS: Term[] = [
  // 基础术语
  {
    id: 'hole-cards',
    name: '底牌',
    nameEn: 'Hole Cards',
    abbreviation: 'HC',
    category: TermCategory.BASIC,
    definition: '每位玩家在游戏开始时发到的两张私有牌，只有自己可以看到。',
    usage: '在翻牌前，玩家需要根据自己的底牌决定是否继续游戏。',
    examples: ['你的底牌是 A♠ K♠，这是一手非常强的起手牌。'],
    relatedTerms: ['community-cards', 'pocket-pair'],
  },
  {
    id: 'community-cards',
    name: '公共牌',
    nameEn: 'Community Cards',
    abbreviation: 'CC',
    category: TermCategory.BASIC,
    definition: '桌面上公开的牌，所有玩家都可以使用这些牌与自己的底牌组合成最佳手牌。',
    usage: '公共牌分三个阶段发出：翻牌（3张）、转牌（1张）、河牌（1张）。',
    examples: ['翻牌圈的公共牌是 K♥ Q♦ J♣，你有顺子的可能性。'],
    relatedTerms: ['flop', 'turn', 'river'],
  },
  {
    id: 'pocket-pair',
    name: '口袋对子',
    nameEn: 'Pocket Pair',
    abbreviation: 'PP',
    category: TermCategory.BASIC,
    definition: '底牌是两张相同点数的牌。',
    usage: '口袋对子是很强的起手牌，尤其是高对子（JJ以上）。',
    examples: ['你拿到 Q♠ Q♥，这是一个口袋对子。'],
    relatedTerms: ['hole-cards', 'set'],
  },
  {
    id: 'flop',
    name: '翻牌',
    nameEn: 'Flop',
    category: TermCategory.BASIC,
    definition: '第一轮公共牌，一次性发出三张牌。',
    usage: '翻牌后，玩家可以看到5张牌（2张底牌+3张公共牌）。',
    examples: ['翻牌是 A♠ K♦ 7♣，你的 AK 击中了顶对顶踢脚。'],
    relatedTerms: ['community-cards', 'turn', 'river'],
  },
  {
    id: 'turn',
    name: '转牌',
    nameEn: 'Turn',
    category: TermCategory.BASIC,
    definition: '第二轮公共牌，发出第四张公共牌。',
    usage: '转牌后，玩家可以看到6张牌。',
    examples: ['转牌发出 9♥，你的同花听牌还没有完成。'],
    relatedTerms: ['flop', 'river', 'community-cards'],
  },
  {
    id: 'river',
    name: '河牌',
    nameEn: 'River',
    category: TermCategory.BASIC,
    definition: '第三轮也是最后一轮公共牌，发出第五张公共牌。',
    usage: '河牌后，玩家可以看到全部7张牌，形成最终手牌。',
    examples: ['河牌是 A♦，你完成了同花。'],
    relatedTerms: ['flop', 'turn', 'showdown'],
  },

  // 下注术语
  {
    id: 'bet',
    name: '下注',
    nameEn: 'Bet',
    category: TermCategory.BETTING,
    definition: '在当前回合第一个投入筹码的行动。',
    usage: '当前面没有人下注时，你可以选择下注或过牌。',
    examples: ['你在翻牌圈下注底池的一半。'],
    relatedTerms: ['raise', 'call', 'fold'],
  },
  {
    id: 'raise',
    name: '加注',
    nameEn: 'Raise',
    category: TermCategory.BETTING,
    definition: '在别人下注后，投入更多筹码。',
    usage: '加注可以迫使对手投入更多筹码或弃牌。',
    examples: ['对手下注100，你加注到300。'],
    relatedTerms: ['bet', 're-raise', 'call'],
  },
  {
    id: 're-raise',
    name: '再加注',
    nameEn: 'Re-raise',
    abbreviation: '3-Bet',
    category: TermCategory.BETTING,
    definition: '在别人加注后再次加注。',
    usage: '再加注通常表示非常强的手牌。',
    examples: ['对手加注到300，你再加注到900。'],
    relatedTerms: ['raise', '4-bet', 'squeeze'],
  },
  {
    id: 'call',
    name: '跟注',
    nameEn: 'Call',
    category: TermCategory.BETTING,
    definition: '投入与前面玩家相同数量的筹码。',
    usage: '当你想继续游戏但不想加注时使用。',
    examples: ['对手下注200，你选择跟注。'],
    relatedTerms: ['bet', 'raise', 'fold'],
  },
  {
    id: 'fold',
    name: '弃牌',
    nameEn: 'Fold',
    category: TermCategory.BETTING,
    definition: '放弃当前手牌，不再参与本局游戏。',
    usage: '当你认为手牌不够强或对手可能有更好的牌时弃牌。',
    examples: ['面对对手的全下，你选择弃牌。'],
    relatedTerms: ['bet', 'call', 'raise'],
  },
  {
    id: 'check',
    name: '过牌',
    nameEn: 'Check',
    category: TermCategory.BETTING,
    definition: '不下注，将行动权传递给下一位玩家。',
    usage: '只有在前面没有人下注时才能过牌。',
    examples: ['你在按钮位置过牌，看看对手的反应。'],
    relatedTerms: ['bet', 'check-raise'],
  },
  {
    id: 'all-in',
    name: '全下',
    nameEn: 'All-in',
    category: TermCategory.BETTING,
    definition: '将所有剩余筹码投入底池。',
    usage: '全下是最激进的行动，通常用于强牌或诈唬。',
    examples: ['你在河牌圈全下，对手陷入长考。'],
    relatedTerms: ['bet', 'raise', 'pot-committed'],
  },

  // 位置术语
  {
    id: 'button',
    name: '按钮位',
    nameEn: 'Button',
    abbreviation: 'BTN',
    category: TermCategory.POSITION,
    definition: '庄家位置，是最有利的位置，最后一个行动。',
    usage: '在按钮位可以看到所有对手的行动后再做决定。',
    examples: ['你在按钮位拿到 A♠ K♠，可以考虑加注。'],
    relatedTerms: ['cutoff', 'small-blind', 'big-blind'],
  },
  {
    id: 'small-blind',
    name: '小盲注',
    nameEn: 'Small Blind',
    abbreviation: 'SB',
    category: TermCategory.POSITION,
    definition: '按钮位左边第一个位置，需要强制下注小盲注。',
    usage: '小盲注位置不利，翻牌后第一个行动。',
    examples: ['你在小盲注位置，需要投入半个大盲注。'],
    relatedTerms: ['big-blind', 'button', 'blinds'],
  },
  {
    id: 'big-blind',
    name: '大盲注',
    nameEn: 'Big Blind',
    abbreviation: 'BB',
    category: TermCategory.POSITION,
    definition: '小盲注左边的位置，需要强制下注大盲注。',
    usage: '大盲注是翻牌前最后一个行动的位置。',
    examples: ['你在大盲注位置，需要投入一个大盲注。'],
    relatedTerms: ['small-blind', 'button', 'blinds'],
  },
  {
    id: 'cutoff',
    name: '关煞位',
    nameEn: 'Cutoff',
    abbreviation: 'CO',
    category: TermCategory.POSITION,
    definition: '按钮位右边的位置，是第二有利的位置。',
    usage: '关煞位可以偷盲注，也可以隔离按钮位。',
    examples: ['你在关煞位加注，按钮位弃牌。'],
    relatedTerms: ['button', 'hijack', 'position'],
  },
  {
    id: 'utg',
    name: '枪口位',
    nameEn: 'Under the Gun',
    abbreviation: 'UTG',
    category: TermCategory.POSITION,
    definition: '大盲注左边的位置，翻牌前第一个行动。',
    usage: '枪口位是最不利的位置，需要更强的手牌才能游戏。',
    examples: ['你在枪口位拿到 JJ，可以考虑加注。'],
    relatedTerms: ['position', 'early-position', 'big-blind'],
  },

  // 策略术语
  {
    id: 'bluff',
    name: '诈唬',
    nameEn: 'Bluff',
    category: TermCategory.STRATEGY,
    definition: '用弱牌下注或加注，试图让对手弃掉更好的牌。',
    usage: '诈唬是德州扑克的重要策略，但要适度使用。',
    examples: ['你在河牌圈用高牌诈唬，对手弃掉了中对。'],
    relatedTerms: ['semi-bluff', 'value-bet', 'fold-equity'],
  },
  {
    id: 'semi-bluff',
    name: '半诈唬',
    nameEn: 'Semi-bluff',
    category: TermCategory.STRATEGY,
    definition: '用有改进潜力的牌下注或加注。',
    usage: '半诈唬既可以让对手弃牌，也可能在后续改进成强牌。',
    examples: ['你在翻牌圈用同花听牌半诈唬。'],
    relatedTerms: ['bluff', 'draw', 'outs'],
  },
  {
    id: 'value-bet',
    name: '价值下注',
    nameEn: 'Value Bet',
    category: TermCategory.STRATEGY,
    definition: '用强牌下注，期望被更弱的牌跟注。',
    usage: '价值下注是盈利的主要来源。',
    examples: ['你在河牌圈用顶对价值下注。'],
    relatedTerms: ['thin-value', 'bluff', 'bet-sizing'],
  },
  {
    id: 'slow-play',
    name: '慢打',
    nameEn: 'Slow Play',
    category: TermCategory.STRATEGY,
    definition: '用强牌过牌或跟注，隐藏牌力。',
    usage: '慢打可以诱导对手下注，但也有风险。',
    examples: ['你在翻牌圈用三条慢打，转牌圈加注。'],
    relatedTerms: ['trap', 'check-raise', 'value-bet'],
  },
  {
    id: 'continuation-bet',
    name: '持续下注',
    nameEn: 'Continuation Bet',
    abbreviation: 'C-Bet',
    category: TermCategory.STRATEGY,
    definition: '翻牌前加注者在翻牌圈继续下注。',
    usage: '持续下注是最常见的策略之一。',
    examples: ['你翻牌前加注，翻牌圈继续下注2/3底池。'],
    relatedTerms: ['aggression', 'bluff', 'value-bet'],
  },

  // 概率术语
  {
    id: 'outs',
    name: '出牌',
    nameEn: 'Outs',
    category: TermCategory.PROBABILITY,
    definition: '能够改进你手牌的剩余牌数。',
    usage: '计算出牌可以帮助你评估改进的概率。',
    examples: ['你有同花听牌，还有9张出牌（9个outs）。'],
    relatedTerms: ['pot-odds', 'implied-odds', 'draw'],
  },
  {
    id: 'pot-odds',
    name: '底池赔率',
    nameEn: 'Pot Odds',
    category: TermCategory.PROBABILITY,
    definition: '跟注所需筹码与底池大小的比率。',
    usage: '比较底池赔率和胜率来决定是否跟注。',
    examples: ['底池有300，对手下注100，你的底池赔率是4:1。'],
    relatedTerms: ['outs', 'implied-odds', 'equity'],
  },
  {
    id: 'implied-odds',
    name: '隐含赔率',
    nameEn: 'Implied Odds',
    category: TermCategory.PROBABILITY,
    definition: '考虑后续回合可能赢得的筹码的赔率。',
    usage: '隐含赔率高时，可以用更弱的听牌跟注。',
    examples: ['虽然底池赔率不够，但对手筹码深，隐含赔率很好。'],
    relatedTerms: ['pot-odds', 'reverse-implied-odds', 'outs'],
  },
  {
    id: 'equity',
    name: '权益',
    nameEn: 'Equity',
    category: TermCategory.PROBABILITY,
    definition: '你的手牌在底池中的期望份额。',
    usage: '权益越高，你赢得底池的概率越大。',
    examples: ['你的 AK 对抗 QQ 有约45%的权益。'],
    relatedTerms: ['pot-odds', 'fold-equity', 'showdown-value'],
  },

  // 高级术语
  {
    id: 'range',
    name: '范围',
    nameEn: 'Range',
    category: TermCategory.ADVANCED,
    definition: '玩家可能持有的所有手牌组合。',
    usage: '分析对手的范围是高级策略的核心。',
    examples: ['根据对手的行动，他的范围可能是强对子或AK。'],
    relatedTerms: ['hand-reading', 'polarized', 'merged'],
  },
  {
    id: 'gto',
    name: '博弈论最优',
    nameEn: 'Game Theory Optimal',
    abbreviation: 'GTO',
    category: TermCategory.ADVANCED,
    definition: '理论上无法被剥削的策略。',
    usage: 'GTO策略追求平衡，不给对手可乘之机。',
    examples: ['GTO策略建议在这个位置用30%的范围加注。'],
    relatedTerms: ['exploitative', 'balanced', 'range'],
  },
  {
    id: 'exploitative',
    name: '剥削性打法',
    nameEn: 'Exploitative Play',
    category: TermCategory.ADVANCED,
    definition: '针对对手弱点调整策略。',
    usage: '剥削性打法可以最大化对特定对手的盈利。',
    examples: ['对手太紧，你可以增加诈唬频率。'],
    relatedTerms: ['gto', 'adjustment', 'player-type'],
  },
  {
    id: 'icm',
    name: '独立筹码模型',
    nameEn: 'Independent Chip Model',
    abbreviation: 'ICM',
    category: TermCategory.ADVANCED,
    definition: '锦标赛中筹码的真实价值模型。',
    usage: 'ICM考虑了奖金结构对筹码价值的影响。',
    examples: ['根据ICM，你应该在泡沫期更保守。'],
    relatedTerms: ['tournament', 'bubble', 'chip-ev'],
  },
];

/**
 * 按类别分组术语
 */
export const getTermsByCategory = (
  category: TermCategory
): Term[] => {
  return GLOSSARY_TERMS.filter((term) => term.category === category);
};

/**
 * 搜索术语
 */
export const searchTerms = (keyword: string): Term[] => {
  const lowerKeyword = keyword.toLowerCase();
  return GLOSSARY_TERMS.filter(
    (term) =>
      term.name.toLowerCase().includes(lowerKeyword) ||
      term.nameEn.toLowerCase().includes(lowerKeyword) ||
      term.abbreviation?.toLowerCase().includes(lowerKeyword) ||
      term.definition.toLowerCase().includes(lowerKeyword)
  );
};

/**
 * 根据ID获取术语
 */
export const getTermById = (id: string): Term | undefined => {
  return GLOSSARY_TERMS.find((term) => term.id === id);
};

/**
 * 获取相关术语
 */
export const getRelatedTerms = (termId: string): Term[] => {
  const term = getTermById(termId);
  if (!term || !term.relatedTerms) {
    return [];
  }

  return term.relatedTerms
    .map((id) => getTermById(id))
    .filter((t): t is Term => t !== undefined);
};