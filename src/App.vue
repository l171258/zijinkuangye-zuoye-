<template>
  <RouterView />
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'

function handleResize() {
  document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`)
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>
