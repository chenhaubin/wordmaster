<template>
  <span :class="['status-badge', status]">
    {{ label }}
  </span>
</template>

<script setup>
const props = defineProps({
  status: {
    type: String,
    default: 'new'  // new, learning, mastered
  }
})

const labels = {
  new: '未学习',
  learning: '学习中',
  mastered: '已掌握'
}

const label = labels[props.status] || '未学习'
</script>

<style scoped>
.status-badge {
  @apply inline-block px-3 py-1 rounded-full text-xs font-bold;
}

.status-badge.new {
  @apply bg-gray-100 text-gray-500;
}

.status-badge.learning {
  @apply bg-blue-100 text-blue-600;
}

.status-badge.mastered {
  @apply bg-green-100 text-green-600;
}
</style>
