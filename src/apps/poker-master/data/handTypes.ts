import { HandType, HandRank, Suit, Rank } from '@poker-master/types/types';

/**
 * 所有牌型的详细信息
 */
export const HAND_TYPES: HandType[] = [
  {
    rank: HandRank.ROYAL_FLUSH,
    name: '皇家同花顺',
    nameEn: 'Royal Flush',
    description:
      '同一花色的A、K、Q、J、10。这是德州扑克中最强的牌型，几乎不可能被击败。',
    examples: [
      [
        { suit: Suit.SPADES, rank: Rank.ACE },
        { suit: Suit.SPADES, rank: Rank.KING },
        { suit: Suit.SPADES, rank: Rank.QUEEN },
        { suit: Suit.SPADES, rank: Rank.JACK },
        { suit: Suit.SPADES, rank: Rank.TEN },
      ],
      [
        { suit: Suit.HEARTS, rank: Rank.ACE },
        { suit: Suit.HEARTS, rank: Rank.KING },
        { suit: Suit.HEARTS, rank: Rank.QUEEN },
        { suit: Suit.HEARTS, rank: Rank.JACK },
        { suit: Suit.HEARTS, rank: Rank.TEN },
      ],
    ],
  },
  {
    rank: HandRank.STRAIGHT_FLUSH,
    name: '同花顺',
    nameEn: 'Straight Flush',
    description:
      '同一花色的五张连续牌。如果多人都是同花顺，则比较最大的牌，A可以作为最小（A-2-3-4-5）或最大（10-J-Q-K-A）。',
    examples: [
      [
        { suit: Suit.DIAMONDS, rank: Rank.NINE },
        { suit: Suit.DIAMONDS, rank: Rank.EIGHT },
        { suit: Suit.DIAMONDS, rank: Rank.SEVEN },
        { suit: Suit.DIAMONDS, rank: Rank.SIX },
        { suit: Suit.DIAMONDS, rank: Rank.FIVE },
      ],
      [
        { suit: Suit.CLUBS, rank: Rank.FIVE },
        { suit: Suit.CLUBS, rank: Rank.FOUR },
        { suit: Suit.CLUBS, rank: Rank.THREE },
        { suit: Suit.CLUBS, rank: Rank.TWO },
        { suit: Suit.CLUBS, rank: Rank.ACE },
      ],
    ],
  },
  {
    rank: HandRank.FOUR_OF_A_KIND,
    name: '四条',
    nameEn: 'Four of a Kind',
    description:
      '四张相同点数的牌加一张其他牌（踢脚牌）。如果多人都是四条，先比较四条的大小，再比较踢脚牌。',
    examples: [
      [
        { suit: Suit.SPADES, rank: Rank.KING },
        { suit: Suit.HEARTS, rank: Rank.KING },
        { suit: Suit.DIAMONDS, rank: Rank.KING },
        { suit: Suit.CLUBS, rank: Rank.KING },
        { suit: Suit.SPADES, rank: Rank.ACE },
      ],
      [
        { suit: Suit.SPADES, rank: Rank.SEVEN },
        { suit: Suit.HEARTS, rank: Rank.SEVEN },
        { suit: Suit.DIAMONDS, rank: Rank.SEVEN },
        { suit: Suit.CLUBS, rank: Rank.SEVEN },
        { suit: Suit.HEARTS, rank: Rank.QUEEN },
      ],
    ],
  },
  {
    rank: HandRank.FULL_HOUSE,
    name: '葫芦',
    nameEn: 'Full House',
    description:
      '三张相同点数的牌加一对。如果多人都是葫芦，先比较三条的大小，再比较对子的大小。',
    examples: [
      [
        { suit: Suit.SPADES, rank: Rank.ACE },
        { suit: Suit.HEARTS, rank: Rank.ACE },
        { suit: Suit.DIAMONDS, rank: Rank.ACE },
        { suit: Suit.CLUBS, rank: Rank.KING },
        { suit: Suit.SPADES, rank: Rank.KING },
      ],
      [
        { suit: Suit.HEARTS, rank: Rank.EIGHT },
        { suit: Suit.DIAMONDS, rank: Rank.EIGHT },
        { suit: Suit.CLUBS, rank: Rank.EIGHT },
        { suit: Suit.SPADES, rank: Rank.FOUR },
        { suit: Suit.HEARTS, rank: Rank.FOUR },
      ],
    ],
  },
  {
    rank: HandRank.FLUSH,
    name: '同花',
    nameEn: 'Flush',
    description:
      '五张同一花色的牌（不连续）。如果多人都是同花，从最大的牌开始依次比较，直到分出胜负。',
    examples: [
      [
        { suit: Suit.HEARTS, rank: Rank.ACE },
        { suit: Suit.HEARTS, rank: Rank.JACK },
        { suit: Suit.HEARTS, rank: Rank.NINE },
        { suit: Suit.HEARTS, rank: Rank.SEVEN },
        { suit: Suit.HEARTS, rank: Rank.FOUR },
      ],
      [
        { suit: Suit.SPADES, rank: Rank.KING },
        { suit: Suit.SPADES, rank: Rank.TEN },
        { suit: Suit.SPADES, rank: Rank.EIGHT },
        { suit: Suit.SPADES, rank: Rank.SIX },
        { suit: Suit.SPADES, rank: Rank.THREE },
      ],
    ],
  },
  {
    rank: HandRank.STRAIGHT,
    name: '顺子',
    nameEn: 'Straight',
    description:
      '五张连续的牌（花色不同）。如果多人都是顺子，比较最大的牌。A可以作为最小（A-2-3-4-5）或最大（10-J-Q-K-A）。',
    examples: [
      [
        { suit: Suit.SPADES, rank: Rank.TEN },
        { suit: Suit.HEARTS, rank: Rank.NINE },
        { suit: Suit.DIAMONDS, rank: Rank.EIGHT },
        { suit: Suit.CLUBS, rank: Rank.SEVEN },
        { suit: Suit.SPADES, rank: Rank.SIX },
      ],
      [
        { suit: Suit.HEARTS, rank: Rank.FIVE },
        { suit: Suit.DIAMONDS, rank: Rank.FOUR },
        { suit: Suit.CLUBS, rank: Rank.THREE },
        { suit: Suit.SPADES, rank: Rank.TWO },
        { suit: Suit.HEARTS, rank: Rank.ACE },
      ],
    ],
  },
  {
    rank: HandRank.THREE_OF_A_KIND,
    name: '三条',
    nameEn: 'Three of a Kind',
    description:
      '三张相同点数的牌加两张其他牌。如果多人都是三条，先比较三条的大小，再依次比较踢脚牌。',
    examples: [
      [
        { suit: Suit.SPADES, rank: Rank.QUEEN },
        { suit: Suit.HEARTS, rank: Rank.QUEEN },
        { suit: Suit.DIAMONDS, rank: Rank.QUEEN },
        { suit: Suit.CLUBS, rank: Rank.ACE },
        { suit: Suit.SPADES, rank: Rank.NINE },
      ],
      [
        { suit: Suit.HEARTS, rank: Rank.FIVE },
        { suit: Suit.DIAMONDS, rank: Rank.FIVE },
        { suit: Suit.CLUBS, rank: Rank.FIVE },
        { suit: Suit.SPADES, rank: Rank.KING },
        { suit: Suit.HEARTS, rank: Rank.TWO },
      ],
    ],
  },
  {
    rank: HandRank.TWO_PAIR,
    name: '两对',
    nameEn: 'Two Pair',
    description:
      '两对不同点数的对子加一张其他牌。如果多人都是两对，先比较大对子，再比较小对子，最后比较踢脚牌。',
    examples: [
      [
        { suit: Suit.SPADES, rank: Rank.ACE },
        { suit: Suit.HEARTS, rank: Rank.ACE },
        { suit: Suit.DIAMONDS, rank: Rank.JACK },
        { suit: Suit.CLUBS, rank: Rank.JACK },
        { suit: Suit.SPADES, rank: Rank.SEVEN },
      ],
      [
        { suit: Suit.HEARTS, rank: Rank.NINE },
        { suit: Suit.DIAMONDS, rank: Rank.NINE },
        { suit: Suit.CLUBS, rank: Rank.SIX },
        { suit: Suit.SPADES, rank: Rank.SIX },
        { suit: Suit.HEARTS, rank: Rank.FOUR },
      ],
    ],
  },
  {
    rank: HandRank.ONE_PAIR,
    name: '一对',
    nameEn: 'One Pair',
    description:
      '两张相同点数的牌加三张其他牌。如果多人都是一对，先比较对子的大小，再依次比较踢脚牌。',
    examples: [
      [
        { suit: Suit.SPADES, rank: Rank.TEN },
        { suit: Suit.HEARTS, rank: Rank.TEN },
        { suit: Suit.DIAMONDS, rank: Rank.ACE },
        { suit: Suit.CLUBS, rank: Rank.KING },
        { suit: Suit.SPADES, rank: Rank.FOUR },
      ],
      [
        { suit: Suit.HEARTS, rank: Rank.THREE },
        { suit: Suit.DIAMONDS, rank: Rank.THREE },
        { suit: Suit.CLUBS, rank: Rank.JACK },
        { suit: Suit.SPADES, rank: Rank.EIGHT },
        { suit: Suit.HEARTS, rank: Rank.TWO },
      ],
    ],
  },
  {
    rank: HandRank.HIGH_CARD,
    name: '高牌',
    nameEn: 'High Card',
    description:
      '五张不构成任何牌型的牌。如果多人都是高牌，从最大的牌开始依次比较，直到分出胜负。',
    examples: [
      [
        { suit: Suit.SPADES, rank: Rank.ACE },
        { suit: Suit.HEARTS, rank: Rank.KING },
        { suit: Suit.DIAMONDS, rank: Rank.JACK },
        { suit: Suit.CLUBS, rank: Rank.EIGHT },
        { suit: Suit.SPADES, rank: Rank.FOUR },
      ],
      [
        { suit: Suit.HEARTS, rank: Rank.QUEEN },
        { suit: Suit.DIAMONDS, rank: Rank.TEN },
        { suit: Suit.CLUBS, rank: Rank.SEVEN },
        { suit: Suit.SPADES, rank: Rank.FIVE },
        { suit: Suit.HEARTS, rank: Rank.TWO },
      ],
    ],
  },
];