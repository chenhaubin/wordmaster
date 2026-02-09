<template>
  <div class="space-y-6 pb-24">
    <!-- 标题 -->
    <div class="flex items-center gap-4">
      <button @click="$emit('home')" class="text-white text-2xl hover:scale-110 transition">←</button>
      <h2 class="text-2xl font-bold text-white">学习统计</h2>
    </div>

    <!-- 总体统计 -->
    <div class="card">
      <h3 class="text-lg font-bold text-gray-800 mb-4">📊 总体进度</h3>
      
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 text-center">
          <p class="text-3xl font-bold text-primary">{{ store.masteredCount }}</p>
          <p class="text-gray-600">已掌握单词</p>
        </div>

        <div class="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-4 text-center">
          <p class="text-3xl font-bold text-secondary">{{ store.learningCount }}</p>
          <p class="text-gray-600">学习中</p>
        </div>

        <div class="bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl p-4 text-center">
          <p class="text-3xl font-bold text-accent">{{ store.totalPoints }}</p>
          <p class="text-gray-600">总积分</p>
        </div>

        <div class="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-4 text-center">
          <p class="text-3xl font-bold text-purple-600">{{ store.badges.length }}</p>
          <p class="text-gray-600">获得徽章</p>
        </div>
      </div>
    </div>

    <!-- 徽章展示 -->
    <div class="card">
      <h3 class="text-lg font-bold text-gray-800 mb-4">🏆 徽章墙</h3>
      
      <div class="grid grid-cols-2 gap-3">
        <div 
          v-for="badge in allBadges" 
          :key="badge.id"
          :class="['badge-item', store.hasBadge(badge.id) ? 'earned' : 'locked']"
        >
          <div class="text-3xl mb-2">{{ badge.icon }}</div>
          <p class="font-bold">{{ badge.name }}</p>
          <p class="text-xs text-gray-500">{{ badge.desc }}</p>
        </div>
      </div>
    </div>

    <!-- 学习趋势 -->
    <div class="card">
      <h3 class="text-lg font-bold text-gray-800 mb-4">📈 学习记录</h3>
      
      <div v-if="recentHistory.length > 0">
        <div class="space-y-3">
          <div 
            v-for="(item, index) in recentHistory.slice(0, 10)" 
            :key="index"
            class="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
          >
            <div class="flex items-center gap-3">
              <span class="text-2xl">{{ getQualityEmoji(item.quality) }}</span>
              <div>
                <p class="font-bold text-gray-800">{{ getWordName(item.wordId) }}</p>
                <p class="text-xs text-gray-500">{{ formatTime(item.timestamp) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="text-center py-8 text-gray-400">
        <p>还没有学习记录，快去学习吧！📚</p>
      </div>
    </div>

    <!-- 重置按钮 -->
    <button @click="showResetConfirm = true" class="w-full py-3 text-red-500 text-sm">
      重置所有数据
    </button>

    <!-- 重置确认弹窗 -->
    <div v-if="showResetConfirm" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="card max-w-sm mx-4">
        <p class="text-lg font-bold text-gray-800 mb-2">确定要重置吗？</p>
        <p class="text-gray-600 mb-4">所有学习进度将被清除，无法恢复。</p>
        
        <div class="flex gap-3">
          <button @click="showResetConfirm = false" class="flex-1 py-3 rounded-xl bg-gray-100 text-gray-600 font-bold">
            取消
          </button>
          <button @click="resetData" class="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold">
            确定重置
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStudyStore } from '../stores/study.js'
import { getWordById } from '../data/vocabulary.js'

const store = useStudyStore()
const emit = defineEmits(['home'])
const showResetConfirm = ref(false)

const recentHistory = computed(() => {
  return [...store.studyHistory].reverse()
})

const allBadges = [
  { id: 'beginner', name: '初学者', icon: '🌱', desc: '学习10个单词' },
  { id: 'streak_10', name: '连击王', icon: '🔥', desc: '连续答对10题' },
  { id: 'master_20', name: '掌握者', icon: '🧠', desc: '掌握20个单词' },
  { id: 'points_1000', name: '积分达人', icon: '⭐', desc: '累计1000分' },
]

function getQualityEmoji(quality) {
  const emojis = ['😭', '😣', '😐', '🙂', '🤩']
  return emojis[quality] || '😐'
}

function getWordName(wordId) {
  const word = getWordById(wordId)
  return word ? word.word : wordId
}

function formatTime(timestamp) {
  const date = new Date(timestamp)
  return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
}

function resetData() {
  store.resetData()
  showResetConfirm.value = false
}
</script>

<style scoped>
.badge-item {
  @apply rounded-2xl p-4 text-center transition-all;
}

.badge-item.earned {
  @apply bg-yellow-50 border-2 border-yellow-300;
}

.badge-item.locked {
  @apply bg-gray-100 text-gray-400;
}

.badge-item.locked .text-3xl {
  @apply grayscale;
}
</style>
