<template>
  <svg class="icon-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path v-if="name === 'search'" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
    <path v-else-if="name === 'user'" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle v-else-if="name === 'user'" cx="12" cy="7" r="4"/>
    <path v-else-if="name === 'settings'" d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
    <path v-else-if="name === 'clock'" d="M12 8v4l3 3"/>
    <circle v-else-if="name === 'clock'" cx="12" cy="12" r="10"/>
    <path v-else-if="name === 'external'" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline v-else-if="name === 'external'" points="15 3 21 3 21 9"/>
    <path v-else-if="name === 'arrow-up'" d="M5 12h14"/>
    <polyline v-else-if="name === 'arrow-up'" points="12 5 17 12 7 12"/>
    <path v-else-if="name === 'arrow-down'" d="M5 12h14"/>
    <polyline v-else-if="name === 'arrow-down'" points="12 19 17 12 7 12"/>
    <path v-else-if="name === 'arrow-left'" d="M12 5H5"/>
    <polyline v-else-if="name === 'arrow-left'" points="12 19 5 12 12 5"/>
    <path v-else-if="name === 'arrow-right'" d="M12 19h7"/>
    <polyline v-else-if="name === 'arrow-right'" points="5 12 12 19 12 5"/>
    <path v-else-if="name === 'menu'" d="M3 12h18M3 6h18M3 18h18"/>
    <path v-else-if="name === 'x'" d="M18 6L6 18M6 6l12 12"/>
    <path v-else-if="name === 'plus'" d="M12 5v14M5 12h14"/>
    <path v-else-if="name === 'minus'" d="M5 12h14"/>
    <path v-else-if="name === 'chevron-right'" d="M9 18l6-6-6-6"/>
    <path v-else-if="name === 'chevron-left'" d="M15 18l-6-6 6-6"/>
    <path v-else-if="name === 'chevron-up'" d="M18 15l-6-6-6 6"/>
    <path v-else-if="name === 'chevron-down'" d="M18 9l-6 6-6-6"/>
    <path v-else-if="name === 'file'" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline v-else-if="name === 'file'" points="14 2 14 8 20 8"/>
    <path v-else-if="name === 'file-text'" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline v-else-if="name === 'file-text'" points="14 2 14 8 20 8"/>
    <line v-else-if="name === 'file-text'" x1="16" y1="13" x2="8" y2="13"/>
    <line v-else-if="name === 'file-text'" x1="16" y1="17" x2="8" y2="17"/>
    <polyline v-else-if="name === 'file-text'" points="10 9 9 9 8 9"/>
    <path v-else-if="name === 'alert-triangle'" d="M12 9v4M12 17h.01"/>
    <path v-else-if="name === 'alert-triangle'" d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <path v-else-if="name === 'trending-up'" d="M23 6l-10 10M13 6l-10 10"/>
    <path v-else-if="name === 'database'" d="M12 6V4m0 2a2 2 0 1 0 0 4m0-4a2 2 0 1 1 0 4m-6 8a2 2 0 1 0 0-4m0 4a2 2 0 1 1 0-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 1 0 0-4m0 4a2 2 0 1 1 0-4m0 4v2m0-6V4"/>
    <path v-else-if="name === 'globe'" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-5-5 1.41-1.41L11 14.17l7.59-7.59L20 8l-9 9z"/>
    <path v-else-if="name === 'activity'" d="M20 13V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7m16 0v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5m16 0h-2.586a1 1 0 0 0-.707.293l-2.414 2.414a1 1 0 0 1-.707.293h-3.172a1 1 0 0 1-.707-.293l-2.414-2.414A1 1 0 0 0 6.586 13H4"/>
    <circle v-else-if="name === 'circle'" cx="12" cy="12" r="10"/>
    <circle v-else-if="name === 'circle-dot'" cx="12" cy="12" r="10"/>
    <circle v-else-if="name === 'circle-dot'" cx="12" cy="12" r="4"/>
    <path v-else-if="name === 'shield'" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path v-else-if="name === 'bar-chart-2'" d="M18 20V10M12 20V4M6 20v-6"/>
    <path v-else-if="name === 'pie-chart'" d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 8l3.26-3.26A9.75 9.75 0 0 1 12 3a9 9 0 0 1 9 9z"/>
    <path v-else-if="name === 'radar'" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    <path v-else-if="name === 'gauge'" d="M12 8v4l3 3"/>
    <circle v-else-if="name === 'gauge'" cx="12" cy="12" r="10"/>
    <path v-else-if="name === 'book-open'" d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path v-else-if="name === 'book-open'" d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    <path v-else-if="name === 'users'" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle v-else-if="name === 'users'" cx="9" cy="7" r="4"/>
    <path v-else-if="name === 'users'" d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path v-else-if="name === 'users'" d="M16 3.13a4 4 0 0 1 0 7.75"/>
    <circle v-else-if="name === 'users'" cx="19" cy="7" r="4"/>
    <path v-else-if="name === 'download'" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline v-else-if="name === 'download'" points="7 10 12 15 17 10"/>
    <line v-else-if="name === 'download'" x1="12" y1="15" x2="12" y2="3"/>
    <path v-else-if="name === 'upload'" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline v-else-if="name === 'upload'" points="12 11 17 6 22 11"/>
    <line v-else-if="name === 'upload'" x1="12" y1="19" x2="12" y2="5"/>
    <path v-else-if="name === 'refresh-cw'" d="M23 4L14 14.01l-3-3"/>
    <path v-else-if="name === 'refresh-cw'" d="M23 20L14 10l-3 3"/>
    <path v-else-if="name === 'star'" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    <path v-else-if="name === 'check'" d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline v-else-if="name === 'check'" points="22 4 12 14.01 9 11.01"/>
    <path v-else-if="name === 'mail'" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline v-else-if="name === 'mail'" points="22,6 12,13 2,6"/>
    <path v-else-if="name === 'phone'" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    <path v-else-if="name === 'link'" d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path v-else-if="name === 'link'" d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    <path v-else-if="name === 'help'" d="M12 20h9M12 10h.01M12 14h.01M12 18h.01M8 21h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2z"/>
    <path v-else-if="name === 'logout'" d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline v-else-if="name === 'logout'" points="16 17 21 12 16 7"/>
    <line v-else-if="name === 'logout'" x1="21" y1="12" x2="9" y2="12"/>
    <path v-else-if="name === 'palette'" d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    <path v-else-if="name === 'bell'" d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path v-else-if="name === 'bell'" d="M13.73 21a2 2 0 0 1-3.46 0"/>
    <path v-else-if="name === 'shield'" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
</template>

<script setup>
defineProps({
  name: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.icon-glyph {
  width: 1em;
  height: 1em;
  display: inline-block;
}
</style>
