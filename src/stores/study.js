import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { SM2Card, sm2Review, getDueCards } from '../utils/sm2.js'
import { getWordById, getAllWords } from '../data/vocabulary.js'

export const useStudyStore = defineStore('study', () => {
  // ============ State ============
  const cards = ref({})           // wordId -> SM2Card
  const studyHistory = ref([])    // 学习历史
  const currentStreak = ref(0)    // 当前连击
  const totalPoints = ref(0)      // 总积分
  const todayStudyCount = ref(0)  // 今日学习数
  const badges = ref([])          // 已获得的徽章

  // ============ Getters ============
  const dueCards = computed(() => {
    return getDueCards(Object.values(cards.value))
  })

  const dueCount = computed(() => dueCards.value.length)

  const masteredCount = computed(() => {
    return Object.values(cards.value).filter(c => c.repetitions >= 5).length
  })

  const learningCount = computed(() => {
    return Object.values(cards.value).filter(c => c.repetitions > 0 && c.repetitions < 5).length
  })

  // ============ Actions ============
  
  /**
   * 初始化或加载数据
   */
  function initData() {
    const saved = localStorage.getItem('wordmaster_data')
    if (saved) {
      const data = JSON.parse(saved)
      cards.value = data.cards || {}
      studyHistory.value = data.studyHistory || []
      totalPoints.value = data.totalPoints || 0
      currentStreak.value = data.currentStreak || 0
      todayStudyCount.value = data.todayStudyCount || 0
      badges.value = data.badges || []
      
      // 检查是否是新的一天
      const lastStudy = data.lastStudyDate
      const today = new Date().toDateString()
      if (lastStudy !== today) {
        todayStudyCount.value = 0
      }
    }
    
    // 为新单词创建卡片
    const allWords = getAllWords()
    for (const word of allWords) {
      if (!cards.value[word.id]) {
        cards.value[word.id] = new SM2Card(word.id)
      }
    }
    
    saveData()
  }

  /**
   * 保存数据到本地存储
   */
  function saveData() {
    const data = {
      cards: cards.value,
      studyHistory: studyHistory.value,
      totalPoints: totalPoints.value,
      currentStreak: currentStreak.value,
      todayStudyCount: todayStudyCount.value,
      badges: badges.value,
      lastStudyDate: new Date().toDateString()
    }
    localStorage.setItem('wordmaster_data', JSON.stringify(data))
  }

  /**
   * 复习一个单词
   * @param {string} wordId 
   * @param {number} quality - 0-5
   */
  function reviewWord(wordId, quality) {
    const card = cards.value[wordId]
    if (!card) return

    // 应用SM-2算法
    sm2Review(card, quality)

    // 记录历史
    studyHistory.value.push({
      wordId,
      quality,
      timestamp: Date.now()
    })

    // 计算积分
    const points = calculatePoints(quality)
    totalPoints.value += points
    todayStudyCount.value++

    // 更新连击
    if (quality >= 3) {
      currentStreak.value++
    } else {
      currentStreak.value = 0
    }

    // 检查徽章
    checkBadges()

    saveData()
    return { points, streak: currentStreak.value }
  }

  /**
   * 计算积分
   */
  function calculatePoints(quality) {
    const basePoints = [0, 5, 10, 20, 30, 50]  // 根据质量对应积分
    const streakBonus = Math.floor(currentStreak.value / 5) * 5  // 每5连击加5分
    return basePoints[quality] + streakBonus
  }

  /**
   * 检查并授予徽章
   */
  function checkBadges() {
    const newBadges = []

    // 初学者 - 学习10个单词
    if (todayStudyCount.value >= 10 && !hasBadge('beginner')) {
      newBadges.push('beginner')
    }

    // 坚持者 - 连击10次
    if (currentStreak.value >= 10 && !hasBadge('streak_10')) {
      newBadges.push('streak_10')
    }

    // 掌握者 - 掌握20个单词
    if (masteredCount.value >= 20 && !hasBadge('master_20')) {
      newBadges.push('master_20')
    }

    // 积分达人 - 1000分
    if (totalPoints.value >= 1000 && !hasBadge('points_1000')) {
      newBadges.push('points_1000')
    }

    badges.value.push(...newBadges)
    return newBadges
  }

  function hasBadge(badgeId) {
    return badges.value.includes(badgeId)
  }

  /**
   * 获取需要学习的下一个单词
   */
  function getNextWord() {
    const due = dueCards.value
    if (due.length === 0) return null
    return getWordById(due[0].wordId)
  }

  /**
   * 重置数据（用于测试）
   */
  function resetData() {
    cards.value = {}
    studyHistory.value = []
    totalPoints.value = 0
    currentStreak.value = 0
    todayStudyCount.value = 0
    badges.value = []
    initData()
  }

  return {
    cards,
    studyHistory,
    currentStreak,
    totalPoints,
    todayStudyCount,
    badges,
    dueCards,
    dueCount,
    masteredCount,
    learningCount,
    initData,
    reviewWord,
    getNextWord,
    hasBadge,
    resetData,
    saveData
  }
})
