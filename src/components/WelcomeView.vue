<template>
  <div class="space-y-6">
    <!-- 每日状态卡片 -->
    <div class="card text-center">
      <div class="mb-4">
        <div class="text-6xl mb-2">🎯</div>
        <h2 class="text-xl font-bold text-gray-800">今天待复习</h2>
        <p class="text-4xl font-bold text-primary mt-2">{{ store.dueCount }}</p>
        <p class="text-gray-500 text-sm">个单词</p>
      </div>

      <!-- 今日进度条 -->
      <div class="mb-4">
        <div class="flex justify-between text-sm text-gray-600 mb-1">
          <span>今日学习</span>
          <span>{{ store.todayStudyCount }}/20</span>
        </div>
        <div class="h-4 bg-gray-200 rounded-full overflow-hidden">
          <div 
            class="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
            :style="{ width: Math.min(store.todayStudyCount * 5, 100) + '%' }"
          ></div>
        </div>
      </div>

      <button 
        @click="$emit('start')" 
        class="btn-primary text-lg w-full"
        :disabled="store.dueCount === 0"
      >
        {{ store.dueCount === 0 ? '今日已完成! 🎉' : '开始学习' }}
      </button>
    </div>

    <!-- 快捷统计 -->
    <div class="grid grid-cols-3 gap-4">
      <div class="card text-center p-4">
        <div class="text-3xl mb-1">🧠</div>
        <p class="text-2xl font-bold text-secondary">{{ store.masteredCount }}</p>
        <p class="text-xs text-gray-500">已掌握</p>
      </div>

      <div class="card text-center p-4">
        <div class="text-3xl mb-1">📖</div>
        <p class="text-2xl font-bold text-accent">{{ store.learningCount }}</p>
        <p class="text-xs text-gray-500">学习中</p>
      </div>

      <div class="card text-center p-4">
        <div class="text-3xl mb-1">🏆</div>
        <p class="text-2xl font-bold text-warning">{{ store.badges.length }}</p>
        <p class="text-xs text-gray-500">徽章</p>
      </div>
    </div>

    <!-- 脑科学提示 -->
    <div class="card bg-gradient-to-r from-blue-50 to-purple-50">
      <div class="flex items-start gap-4">
        <div class="text-4xl">💡</div>
        <div>
          <h3 class="font-bold text-gray-800 mb-1">今日脑科学小贴士</h3>
          <p class="text-gray-600 text-sm">{{ tip }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStudyStore } from '../stores/study.js'

const store = useStudyStore()

defineEmits(['start'])

const tips = [
  '间隔重复：在遗忘临界点复习，记忆效率最高！',
  '主动回忆：测试比阅读更能强化记忆',
  '多感官学习：边看边听边说，三重编码',
  '微学习：每次5-10分钟，保持注意力',
  '睡眠巩固：学完后睡一觉，记忆更牢固',
  '教是最好的学：试着给别人讲解这个单词',
]

const tip = computed(() => {
  const dayOfWeek = new Date().getDay()
  return tips[dayOfWeek % tips.length]
})
</script>
