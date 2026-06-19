<template>
  <div class="subpage-bg-video">
    <video 
      ref="videoRef"
      class="background-video" 
      autoplay 
      muted 
      loop 
      playsinline 
      webkit-playsinline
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
    default: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4'
  }
})

const videoRef = ref(null)

const handleVideoError = () => {
  console.log('视频加载失败', videoRef.value)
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
  opacity: 0.85;
  /* 增加兼容属性，防止内置预览黑屏 */
  -webkit-object-fit: cover;
}

.video-overlay {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 30% 20%, rgba(26, 26, 26, 0.7), transparent 50%),
    radial-gradient(circle at 70% 80%, rgba(36, 36, 36, 0.65), transparent 40%),
    linear-gradient(180deg, rgba(26, 26, 26, 0.75) 0%, rgba(36, 36, 36, 0.5) 50%, rgba(26, 26, 26, 0.7) 100%);
}

@media (max-width: 768px) {
  .background-video {
    object-position: center center;
    -webkit-object-position: center center;
  }
}
</style>