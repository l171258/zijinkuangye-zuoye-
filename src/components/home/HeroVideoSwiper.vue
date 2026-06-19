<template>
  <section class="hero-video" aria-label="首页视频背景">
    <div class="video-fallback"></div>
    <Swiper class="video-swiper" :modules="modules" effect="fade" :loop="true" :speed="1200"
      :autoplay="{ delay: 5200, disableOnInteraction: false }">
      <SwiperSlide v-for="slide in slides" :key="slide.src">
        <video class="background-video" autoplay muted loop playsinline preload="metadata" @error="handleVideoError">
          <source :src="slide.src" type="video/mp4" />
        </video>
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<script setup>
import { Autoplay, EffectFade } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/effect-fade'

defineProps({
  slides: {
    type: Array,
    required: true,
  },
})

const modules = [Autoplay, EffectFade]

const handleVideoError = (event) => {
  event.target.style.display = 'none'
}
</script>

<style scoped>
.hero-video,
.video-swiper,
:deep(.swiper-wrapper),
:deep(.swiper-slide) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.hero-video {
  z-index: 1;
}

.video-fallback {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: 
    radial-gradient(ellipse at 20% 20%, rgba(201, 162, 39, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(100, 100, 100, 0.1) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 50%, rgba(201, 162, 39, 0.08) 0%, transparent 70%),
    linear-gradient(180deg, rgba(26, 26, 26, 0.95) 0%, rgba(36, 36, 36, 0.9) 50%, rgba(26, 26, 26, 0.95) 100%);
}

.background-video {
  display: block;
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.02);
}
</style>
