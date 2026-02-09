<template>
  <div class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
    <div class="card max-w-sm w-full text-center animate-pop">
      <div class="text-6xl mb-4">🎊</div>
      
      <h2 class="text-2xl font-bold text-gray-800 mb-2">恭喜获得徽章!</h2>
      
      <div class="my-6 space-y-3">
        <div 
          v-for="badgeId in badges" 
          :key="badgeId"
          class="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-4"
        >
          <div class="text-5xl mb-2">{{ getBadgeInfo(badgeId).icon }}</div>
          <p class="font-bold text-lg text-gray-800">{{ getBadgeInfo(badgeId).name }}</p>
          <p class="text-gray-600">{{ getBadgeInfo(badgeId).desc }}</p>
        </div>
      </div>

      <button @click="$emit('close')" class="btn-primary w-full">
        太棒了!
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  badges: {
    type: Array,
    required: true
  }
})

defineEmits(['close'])

const badgeInfo = {
  beginner: { name: '初学者', icon: '🌱', desc: '学习10个单词' },
  streak_10: { name: '连击王', icon: '🔥', desc: '连续答对10题' },
  master_20: { name: '掌握者', icon: '🧠', desc: '掌握20个单词' },
  points_1000: { name: '积分达人', icon: '⭐', desc: '累计1000分' },
}

function getBadgeInfo(id) {
  return badgeInfo[id] || { name: '未知徽章', icon: '❓', desc: '' }
}
</script>
