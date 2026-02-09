<template>
  <div class="min-h-screen p-4">
    <!-- 头部导航 -->
    <header class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <div class="text-4xl">🦀</div>
        <div>
          <h1 class="text-2xl font-bold text-white">单词小达人</h1>
          <p class="text-white/80 text-sm">WordMaster</p>
        </div>
      </div>
      <div class="flex items-center gap-4">
        <div class="bg-white/20 backdrop-blur rounded-full px-4 py-2 text-white">
          <span class="text-yellow-300">⭐</span> {{ store.totalPoints }}
        </div>
        <div class="bg-white/20 backdrop-blur rounded-full px-4 py-2 text-white">
          <span class="text-orange-400">🔥</span> {{ store.currentStreak }}
        </div>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="max-w-2xl mx-auto">
      <!-- 欢迎页 -->
      <WelcomeView v-if="currentView === 'welcome'" @start="startLearning" />
      
      <!-- 学习模式 -->
      <StudyView v-else-if="currentView === 'study'" @finish="finishStudy" @home="goHome" />
      
      <!-- 统计页 -->
      <StatsView v-else-if="currentView === 'stats'" @home="goHome" />
      
      <!-- 词库页 -->
      <VocabView v-else-if="currentView === 'vocab'" @home="goHome" />
    </main>

    <!-- 底部导航 -->
    <nav class="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur rounded-full px-6 py-3 shadow-2xl flex gap-6">
      <button @click="goHome" :class="['nav-btn', currentView === 'welcome' ? 'active' : '']">
        <span class="text-2xl">🏠</span>
        <span class="text-xs">首页</span>
      </button>
      <button @click="showStats" :class="['nav-btn', currentView === 'stats' ? 'active' : '']">
        <span class="text-2xl">📊</span>
        <span class="text-xs">进度</span>
      </button>
      <button @click="showVocab" :class="['nav-btn', currentView === 'vocab' ? 'active' : '']">
        <span class="text-2xl">📚</span>
        <span class="text-xs">词库</span>
      </button>
    </nav>

    <!-- 徽章弹窗 -->
    <BadgeModal v-if="newBadges.length > 0" :badges="newBadges" @close="newBadges = []" />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useStudyStore } from './stores/study.js'
import WelcomeView from './components/WelcomeView.vue'
import StudyView from './components/StudyView.vue'
import StatsView from './components/StatsView.vue'
import VocabView from './components/VocabView.vue'
import BadgeModal from './components/BadgeModal.vue'

const store = useStudyStore()
const currentView = ref('welcome')
const newBadges = ref([])

onMounted(() => {
  store.initData()
})

function startLearning() {
  currentView.value = 'study'
}

function finishStudy(badges) {
  newBadges.value = badges
  currentView.value = 'welcome'
}

function goHome() {
  currentView.value = 'welcome'
}

function showStats() {
  currentView.value = 'stats'
}

function showVocab() {
  currentView.value = 'vocab'
}
</script>

<style scoped>
.nav-btn {
  @apply flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200 text-gray-500;
}
.nav-btn:hover {
  @apply bg-gray-100;
}
.nav-btn.active {
  @apply text-primary bg-primary/10;
}
</style>
