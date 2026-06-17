<template>
  <div class="subpage-bg-video">
    <video 
      ref="videoRef"
      class="background-video" 
      autoplay 
      muted 
      loop 
      playsinline 
      preload="metadata"
      @error="handleVideoError"
    >
      <source :src="src" type="video/mp4" />
    </video>
    <div class="video-overlay"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  src: {
    type: String,
    required: true
  }
})

const videoRef = ref(null)

const handleVideoError = () => {
  if (videoRef.value) {
    videoRef.value.style.display = 'none'
  }
}
</script>

<style scoped>
.subpage-bg-video {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.background-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.02);
  opacity: 0.6;
}

.video-overlay {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 30% 20%, rgba(10, 22, 40, 0.9), transparent 50%),
    radial-gradient(circle at 70% 80%, rgba(10, 22, 40, 0.8), transparent 40%),
    linear-gradient(180deg, rgba(10, 22, 40, 0.95) 0%, rgba(10, 22, 40, 0.7) 50%, rgba(10, 22, 40, 0.9) 100%);
}

@media (max-width: 768px) {
  .background-video {
    object-position: center center;
  }
}
</style>
