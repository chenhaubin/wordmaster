<template>
  <div class="space-y-6">
    <!-- 学习进度 -->
    <div class="flex items-center justify-between bg-white/20 backdrop-blur rounded-full px-4 py-2">
      <button @click="$emit('home')" class="text-white text-xl hover:scale-110 transition">←</button>
      <div class="flex-1 mx-4">
        <div class="h-2 bg-white/30 rounded-full overflow-hidden">
          <div 
            class="h-full bg-white rounded-full transition-all duration-300"
            :style="{ width: ((currentIndex + 1) / totalCount * 100) + '%' }"
          ></div>
        </div>
      </div>
      <span class="text-white font-bold">{{ currentIndex + 1 }}/{{ totalCount }}</span>
    </div>

    <!-- 单词卡片 -->
    <div v-if="currentWord" class="word-card text-center">
      <!-- 连击提示 -->
      <div v-if="store.currentStreak > 0" class="mb-4">
        <span class="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full font-bold">
          🔥 {{ store.currentStreak }} 连击!
        </span>
      </div>

      <!-- 单词 -->
      <div class="mb-6">
        <h2 class="text-5xl font-bold text-gray-800 mb-2 tracking-wide">{{ currentWord.word }}</h2>
        <p class="text-xl text-gray-500 mb-4">{{ currentWord.phonetic }}</p>
        
        <button 
          @click="speakWord" 
          class="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full hover:bg-primary/20 transition"
        >
          <span class="text-2xl">🔊</span>
          <span>点击发音</span>
        </button>
      </div>

      <!-- 翻转按钮 -->
      <div v-if="!showAnswer" class="mb-6">
        <button 
          @click="showAnswer = true" 
          class="btn-secondary text-lg w-full"
        >
          我记住了，显示答案
        </button>
        <p class="text-gray-500 text-sm mt-3">先想一想这个单词的意思，再点击查看</p>
      </div>

      <!-- 答案 -->
      <div v-else class="mb-6 animate-pop">
        <div class="bg-white rounded-2xl p-6 mb-4">
          <p class="text-3xl font-bold text-secondary mb-2">{{ currentWord.meaning }}</p>
          <p class="text-gray-600">{{ currentWord.example }}</p>
        </div>

        <p class="text-gray-600 mb-4">你觉得掌握得怎么样？</p>

        <!-- 评分按钮 -->
        <div class="grid grid-cols-4 gap-2">
          <button 
            v-for="q in [1, 2, 3, 4, 5]" 
            :key="q"
            @click="rateWord(q)"
            :class="['rating-btn', `rating-${q}`]"
          >
            {{ getRatingLabel(q) }}
          </button>
        </div>
      </div>
    </div>

    <!-- 完成页面 -->
    <div v-else class="card text-center">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="text-2xl font-bold text-gray-800 mb-2">太棒了!</h2>
      <p class="text-gray-600 mb-6">你完成了今天的所有复习</p>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="bg-yellow-50 rounded-2xl p-4">
          <p class="text-3xl font-bold text-yellow-600">+{{ sessionPoints }}</p>
          <p class="text-gray-600">本局积分</p>
        </div>
        <div class="bg-orange-50 rounded-2xl p-4">
          <p class="text-3xl font-bold text-orange-600">{{ maxStreak }}</p>
          <p class="text-gray-600">最高连击</p>
        </div>
      </div>

      <button @click="finish" class="btn-primary w-full">
        返回首页
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useStudyStore } from '../stores/study.js'
import { speak } from '../utils/speech.js'

const store = useStudyStore()
const emit = defineEmits(['finish', 'home'])

const currentWord = ref(null)
const showAnswer = ref(false)
const currentIndex = ref(0)
const totalCount = ref(0)
const sessionPoints = ref(0)
const maxStreak = ref(0)
const newBadges = ref([])

onMounted(() => {
  nextWord()
})

function nextWord() {
  const word = store.getNextWord()
  if (word) {
    currentWord.value = word
    showAnswer.value = false
    totalCount.value = store.dueCount
    maxStreak.value = Math.max(maxStreak.value, store.currentStreak)
  } else {
    currentWord.value = null
  }
}

function speakWord() {
  if (currentWord.value) {
    speak(currentWord.value.word)
  }
}

function getRatingLabel(quality) {
  const labels = {
    1: '完全不会',
    2: '很难想起',
    3: '有点犹豫',
    4: '基本记得',
    5: '完美!'
  }
  return labels[quality]
}

function rateWord(quality) {
  const result = store.reviewWord(currentWord.value.id, quality)
  sessionPoints.value += result.points
  currentIndex.value++
  
  // 检查新徽章
  const badges = store.checkBadges()
  newBadges.value.push(...badges)
  
  nextWord()
}

function finish() {
  emit('finish', newBadges.value)
}
</script>

<style scoped>
.rating-btn {
  @apply py-3 px-2 rounded-xl text-sm font-bold transition-all duration-200;
}

.rating-1 {
  @apply bg-red-100 text-red-600 hover:bg-red-200;
}

.rating-2 {
  @apply bg-orange-100 text-orange-600 hover:bg-orange-200;
}

.rating-3 {
  @apply bg-yellow-100 text-yellow-600 hover:bg-yellow-200;
}

.rating-4 {
  @apply bg-blue-100 text-blue-600 hover:bg-blue-200;
}

.rating-5 {
  @apply bg-green-100 text-green-600 hover:bg-green-200;
}
</style>
