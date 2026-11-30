<template>
  <section id="video" class="section-editorial bg-[#1B1A18] text-[#F4F1EC] scroll-mt-16">
    <div class="wrap-editorial">
      
      <!-- Header -->
      <div v-reveal class="max-w-[640px] space-y-4 mb-10 sm:mb-12">
        <span class="eyebrow eyebrow-dark">Featured Video</span>
        <h2 class="section-title !text-[#F4F1EC]">Life in Motion.</h2>
        <p class="text-[16.5px] sm:text-[17.5px] leading-[1.65] text-[#B8B2A8]">
          A little business, a little travel, a lot of experiences along the way.
        </p>
      </div>

      <!-- 16:9 Rounded Video Frame -->
      <div 
        v-reveal
        class="relative rounded-[22px] overflow-hidden aspect-video bg-black border border-white/10 shadow-2xl group cursor-pointer"
        @click="openTheatre"
      >
        <video 
          ref="loopVideo"
          src="/media/vivek-intro-video.mp4#t=2"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          class="w-full h-full object-contain bg-black"
        ></video>

        <!-- Dark Gradient Vignette -->
        <div class="absolute inset-0 bg-gradient-to-t from-[#1B1A18]/90 via-[#1B1A18]/20 to-transparent pointer-events-none"></div>

        <!-- Centered Pulsing Play Button -->
        <button
          type="button"
          @click.stop="openTheatre"
          class="absolute inset-0 m-auto w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] rounded-full bg-[#E65C3A] hover:bg-[#B9452A] text-white flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-105 cursor-pointer"
          aria-label="Play Featured Video in Theatre View"
        >
          <span class="absolute inset-0 rounded-full bg-[#E65C3A]/50 animate-ping pointer-events-none"></span>
          <Play class="w-7 h-7 sm:w-8 sm:h-8 fill-white translate-x-0.5 relative z-10" />
        </button>

        <!-- Bottom Caption & Theatre Button -->
        <div class="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-7 sm:right-7 flex flex-wrap items-end justify-between gap-3 z-10">
          <div>
            <p class="font-heading font-extrabold text-[17px] sm:text-[20px] text-[#F4F1EC] leading-tight">
              Vivek Thapar
            </p>
            <p class="text-[13px] text-[#B8B2A8] mt-0.5">
              Queens, New York · 1:20
            </p>
          </div>

          <button 
            type="button"
            @click.stop="openTheatre"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#202020]/90 hover:bg-white text-white hover:text-[#202020] border border-white/20 text-[13px] font-heading font-bold backdrop-blur-sm transition-colors cursor-pointer"
          >
            <Maximize2 class="w-3.5 h-3.5" />
            <span>Theatre view</span>
          </button>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { Play, Maximize2 } from 'lucide-vue-next'

const emit = defineEmits(['open-video'])
const loopVideo = ref(null)

function openTheatre() {
  if (loopVideo.value) {
    loopVideo.value.pause()
  }
  emit('open-video')
}
</script>
