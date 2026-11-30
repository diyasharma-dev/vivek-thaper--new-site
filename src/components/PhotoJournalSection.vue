<template>
  <section id="moments" class="section-editorial bg-[#FAFAF8] scroll-mt-16">
    <div class="wrap-editorial">
      
      <!-- Header -->
      <div v-reveal class="max-w-[680px] space-y-4 mb-12 sm:mb-14">
        <span class="eyebrow">Photo Journal</span>
        <h2 class="section-title">Moments Along the Way.</h2>
      </div>

      <!-- 4-Column Dense Bento Gallery (Matches reference .gallery) -->
      <div class="grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-4 sm:gap-5 grid-flow-dense">
        <button
          v-for="(item, idx) in galleryItems"
          :key="item.caption"
          type="button"
          @click="openLightbox(idx)"
          :class="[
            'group relative rounded-[14px] overflow-hidden bg-[#EAE6DF] border border-[#E2DED6] shadow-editorial cursor-pointer text-left',
            item.spanClass
          ]"
        >
          <img 
            :src="item.image" 
            :alt="item.alt"
            :class="[
              'w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500',
              item.posClass || 'object-center'
            ]"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#1B1A18]/80 via-[#1B1A18]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <span class="font-heading font-bold text-[13.5px] text-white">
              {{ item.caption }}
            </span>
          </div>
        </button>
      </div>

    </div>

    <!-- Fullscreen Lightbox Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div 
          v-if="lightboxIndex !== null"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#1B1A18]/92 backdrop-blur-md"
          @click.self="closeLightbox"
        >
          <button 
            @click="closeLightbox"
            class="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Close photo lightbox"
          >
            <X class="w-5 h-5" />
          </button>

          <button 
            @click.stop="prevPhoto"
            class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Previous photo"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <div class="max-w-4xl w-full flex flex-col items-center gap-4">
            <div class="rounded-[18px] overflow-hidden bg-[#202020] border border-white/15 max-h-[75dvh] flex items-center justify-center">
              <img 
                :src="galleryItems[lightboxIndex].image" 
                :alt="galleryItems[lightboxIndex].alt"
                class="max-h-[75dvh] w-auto object-contain"
              />
            </div>
            <p class="font-heading font-semibold text-[14px] text-[#CFCAC2]">
              {{ galleryItems[lightboxIndex].caption }} · {{ lightboxIndex + 1 }} / {{ galleryItems.length }}
            </p>
          </div>

          <button 
            @click.stop="nextPhoto"
            class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Next photo"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </Transition>
    </Teleport>

  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const galleryItems = [
  { image: '/media/travel-journal.webp', alt: 'Vivek on a boat and with friends during his travels', caption: 'Travel adventures', spanClass: 'row-span-2', posClass: 'object-center' },
  { image: '/media/vivek-thapar-innovation.webp', alt: 'Vivek and colleagues at a conference', caption: 'Business events', spanClass: 'col-span-2', posClass: 'object-top' },
  { image: '/media/underbridge-dog-run.webp', alt: 'Dogs at the Underbridge Dog Run in Forest Hills', caption: 'Dogs & Volunteering', spanClass: '', posClass: 'object-center' },
  { image: '/media/cultural-music.webp', alt: 'Vivek taking part in a ceremony during his Asia trip', caption: 'Cultural celebrations', spanClass: 'row-span-2', posClass: 'object-center' },
  { image: '/media/vivek-thapar-seo.webp', alt: 'Vivek with fellow award recipients', caption: 'Friends and community', spanClass: '', posClass: 'object-top' },
  { image: '/media/vivek-thapar-awards.webp', alt: 'Vivek presenting on stage', caption: 'Creative projects', spanClass: '', posClass: 'object-center' },
  { image: '/media/queens-unisphere.webp', alt: 'The Unisphere at Flushing Meadows–Corona Park in Queens', caption: 'Around New York', spanClass: 'col-span-2', posClass: 'object-center' },
  { image: '/media/conference-abroad.webp', alt: 'Vivek at the AI Gaming Summit during his travels', caption: 'On the road', spanClass: '', posClass: 'object-top' },
]

const lightboxIndex = ref(null)

const openLightbox = (idx) => {
  lightboxIndex.value = idx
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxIndex.value = null
  document.body.style.overflow = ''
}

const prevPhoto = () => {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value - 1 + galleryItems.length) % galleryItems.length
}

const nextPhoto = () => {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value + 1) % galleryItems.length
}

const handleKeydown = (e) => {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') prevPhoto()
  if (e.key === 'ArrowRight') nextPhoto()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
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
