<template>
  <div class="space-y-6 pb-24">
    <!-- 标题 -->
    <div class="flex items-center gap-4">
      <button @click="$emit('home')" class="text-white text-2xl hover:scale-110 transition">←</button>
      <h2 class="text-2xl font-bold text-white">单词词库</h2>
    </div>

    <!-- 年级选择 -->
    <div class="flex gap-2 overflow-x-auto pb-2">
      <button 
        v-for="grade in grades" 
        :key="grade.key"
        @click="selectedGrade = grade.key"
        :class="['grade-btn', selectedGrade === grade.key ? 'active' : '']"
      >
        {{ grade.name }}
      </button>
    </div>

    <!-- 单词列表 -->
    <div class="card">
      <div class="space-y-4">
        <div 
          v-for="word in currentWords" 
          :key="word.id"
          class="word-item"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-1">
                <h3 class="text-xl font-bold text-gray-800">{{ word.word }}</h3>
                <span class="text-sm text-gray-500">{{ word.phonetic }}</span>
                <button @click="speak(word.word)" class="text-primary hover:scale-110 transition">
                  🔊
                </button>
              </div>
              
              <p class="text-lg text-secondary font-bold">{{ word.meaning }}</p>
              <p class="text-gray-500 text-sm mt-1">{{ word.example }}</p>
            </div>

            <div class="ml-4">
              <StatusBadge :status="getWordStatus(word.id)" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStudyStore } from '../stores/study.js'
import { vocabulary } from '../data/vocabulary.js'
import { speak } from '../utils/speech.js'
import StatusBadge from './StatusBadge.vue'

const store = useStudyStore()
const emit = defineEmits(['home'])

const selectedGrade = ref('grade1')

const grades = [
  { key: 'grade1', name: '一年级' },
  { key: 'grade2', name: '二年级' },
  { key: 'grade3', name: '三年级' },
]

const currentWords = computed(() => {
  return vocabulary[selectedGrade.value]?.words || []
})

function getWordStatus(wordId) {
  const card = store.cards[wordId]
  if (!card || card.repetitions === 0) return 'new'
  if (card.repetitions >= 5) return 'mastered'
  return 'learning'
}
</script>

<style scoped>
.grade-btn {
  @apply px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 bg-white/80 text-gray-600;
}

.grade-btn.active {
  @apply bg-primary text-white;
}

.word-item {
  @apply bg-gray-50 rounded-2xl p-4 hover:bg-gray-100 transition;
}
</style>
