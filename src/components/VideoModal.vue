<template>
  <Teleport to="body">
    <Transition name="fade">
      <div 
        v-if="isOpen" 
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-[#1B1A18]/90 backdrop-blur-md"
        @click.self="close"
      >
        <div class="relative w-full max-w-4xl max-h-[92dvh] flex flex-col bg-[#202020] rounded-[22px] border border-white/15 shadow-2xl overflow-hidden">
          
          <!-- Modal Header -->
          <div class="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10 bg-[#1B1A18] shrink-0">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full bg-[#E65C3A] shrink-0"></span>
              <div class="min-w-0">
                <h3 class="text-[14px] font-heading font-bold text-[#F4F1EC] truncate">Vivek Thapar — Life in Motion</h3>
                <p class="text-[12px] text-[#B8B2A8] truncate">Queens, New York City · Founder &amp; CEO, Mirch Media</p>
              </div>
            </div>

            <button 
              @click="close"
              class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label="Close theatre view"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- Video Player Container -->
          <div class="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
            <video 
              ref="videoEl"
              src="/media/vivek-intro-video.mp4" 
              controls
              autoplay
              playsinline
              class="w-full h-full object-contain"
            ></video>
          </div>

          <!-- Modal Footer -->
          <div class="px-5 py-4 bg-[#1B1A18] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            <p class="text-[13px] text-[#B8B2A8] text-center sm:text-left">
              A little business, a little travel, a lot of experiences along the way.
            </p>

            <router-link 
              to="/contact" 
              @click="close"
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-heading font-bold text-[13.5px] text-white bg-[#E65C3A] hover:bg-[#B9452A] transition-colors shrink-0 w-full sm:w-auto"
            >
              <span>Let's Connect</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </router-link>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { X, ArrowRight } from 'lucide-vue-next'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])
const videoEl = ref(null)

const close = () => {
  if (videoEl.value) {
    videoEl.value.pause()
  }
  emit('close')
}

const handleKeydown = (e) => {
  if (e.key === 'Escape' && props.isOpen) {
    close()
  }
}

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
    if (videoEl.value) {
      videoEl.value.pause()
    }
  }
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
