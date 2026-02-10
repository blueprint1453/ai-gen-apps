// 花色枚举
export enum Suit {
  HEARTS = 'hearts',     // 红桃
  DIAMONDS = 'diamonds', // 方块
  CLUBS = 'clubs',       // 梅花
  SPADES = 'spades',     // 黑桃
}

// 点数枚举
export enum Rank {
  TWO = '2',
  THREE = '3',
  FOUR = '4',
  FIVE = '5',
  SIX = '6',
  SEVEN = '7',
  EIGHT = '8',
  NINE = '9',
  TEN = 'T',
  JACK = 'J',
  QUEEN = 'Q',
  KING = 'K',
  ACE = 'A',
}

// 扑克牌接口
export interface Card {
  suit: Suit;
  rank: Rank;
}

// 牌型枚举
export enum HandRank {
  HIGH_CARD = 0,          // 高牌
  ONE_PAIR = 1,           // 一对
  TWO_PAIR = 2,           // 两对
  THREE_OF_A_KIND = 3,    // 三条
  STRAIGHT = 4,           // 顺子
  FLUSH = 5,              // 同花
  FULL_HOUSE = 6,         // 葫芦
  FOUR_OF_A_KIND = 7,     // 四条
  STRAIGHT_FLUSH = 8,     // 同花顺
  ROYAL_FLUSH = 9,        // 皇家同花顺
}

// 牌型信息
export interface HandType {
  rank: HandRank;
  name: string;
  nameEn: string;
  description: string;
  examples: Card[][];
}

// 手牌评估结果
export interface HandEvaluation {
  handRank: HandRank;
  cards: Card[];
  kickers: Card[];
  description: string;
}

// 术语类别
export enum TermCategory {
  BASIC = 'basic',
  BETTING = 'betting',
  POSITION = 'position',
  STRATEGY = 'strategy',
  PROBABILITY = 'probability',
  ADVANCED = 'advanced',
}

// 术语接口
export interface Term {
  id: string;
  english: string;
  chinese: string;
  abbreviation?: string;
  category: TermCategory;
  description: string;
  example?: string;
  relatedTerms?: string[];
}

// 策略类别
export enum StrategyCategory {
  STARTING_HANDS = 'starting_hands',
  FLOP_PLAY = 'flop_play',
  TURN_PLAY = 'turn_play',
  RIVER_PLAY = 'river_play',
  ADVANCED = 'advanced',
  TOURNAMENT = 'tournament',
}

// 策略难度
export enum StrategyDifficulty {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
}

// 策略接口
export interface Strategy {
  id: string;
  title: string;
  category: StrategyCategory;
  difficulty: StrategyDifficulty;
  principle: string;
  scenarios: string[];
  examples: string[];
  tips: string[];
}

// 概率数据接口
export interface ProbabilityData {
  handType: string;
  probability: number;
  ratio: string;
  description: string;
}

// 胜率计算结果
export interface WinRateResult {
  winRate: number;
  tieRate: number;
  loseRate: number;
  currentHand: HandEvaluation;
  outs: number;
  outsCards: Card[];
}

// 游戏阶段
export enum GameStage {
  PRE_FLOP = 'pre_flop',
  FLOP = 'flop',
  TURN = 'turn',
  RIVER = 'river',
}

// 主题模式
export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
}