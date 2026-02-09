/**
 * SM-2 间隔重复算法
 * 基于 SuperMemo-2 算法实现
 */

export class SM2Card {
  constructor(wordId) {
    this.wordId = wordId
    this.interval = 0           // 复习间隔（天）
    this.repetitions = 0        // 连续成功次数
    this.easeFactor = 2.5       // 难度系数
    this.nextReview = Date.now() // 下次复习时间
    this.lastReview = null      // 上次复习时间
  }
}

/**
 * SM-2 核心算法
 * @param {SM2Card} card - 卡片对象
 * @param {number} quality - 回答质量 (0-5)
 *   0-1: 完全不会/想不起来
 *   2: 很难想起
 *   3: 犹豫后想起（默认通过）
 *   4: 有些犹豫
 *   5: 完美回答
 * @returns {SM2Card} 更新后的卡片
 */
export function sm2Review(card, quality) {
  // 质量低于3，重置间隔
  if (quality < 3) {
    card.repetitions = 0
    card.interval = 1
  } else {
    // 更新连续成功次数
    card.repetitions += 1
    
    // 计算新间隔
    if (card.repetitions === 1) {
      card.interval = 1
    } else if (card.repetitions === 2) {
      card.interval = 6
    } else {
      card.interval = Math.round(card.interval * card.easeFactor)
    }
  }
  
  // 更新难度系数 (EF')
  // EF' = EF + (0.1 - (5-q) * (0.08 + (5-q) * 0.02))
  card.easeFactor = card.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  
  // 难度系数最小值为1.3
  if (card.easeFactor < 1.3) {
    card.easeFactor = 1.3
  }
  
  // 设置下次复习时间
  const dayInMs = 24 * 60 * 60 * 1000
  card.nextReview = Date.now() + card.interval * dayInMs
  card.lastReview = Date.now()
  
  return card
}

/**
 * 检查卡片是否到复习时间
 * @param {SM2Card} card 
 * @returns {boolean}
 */
export function isDue(card) {
  return card.nextReview <= Date.now()
}

/**
 * 获取今天需要复习的卡片
 * @param {SM2Card[]} cards 
 * @returns {SM2Card[]}
 */
export function getDueCards(cards) {
  return cards.filter(isDue).sort((a, b) => a.nextReview - b.nextReview)
}
