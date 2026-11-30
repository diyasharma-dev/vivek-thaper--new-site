<template>
  <section class="py-16 sm:py-20 bg-[#FAFAF8] border-t border-[#E2DED6]" aria-label="Instagram highlights">
    <div class="wrap-editorial">
      
      <!-- Header row matching reference .insta-head -->
      <div class="flex flex-wrap items-center justify-between gap-4 mb-7">
        <p class="font-heading font-extrabold text-[15.5px] sm:text-[16.5px] text-[#202020]">
          From Instagram <span class="font-normal text-[#666666]">· @yomirchi &amp; @keepitmirchi</span>
        </p>

        <a 
          href="https://www.instagram.com/yomirchi/" 
          target="_blank" 
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 font-heading font-bold text-[14.5px] text-[#B9452A] hover:text-[#202020] transition-colors"
        >
          <span>Follow along</span>
          <ArrowUpRight class="w-4 h-4" />
        </a>
      </div>

      <!-- 6-Card 4:5 Strip matching reference .insta-strip -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
        <button
          v-for="(item, idx) in instaItems"
          :key="item.id"
          type="button"
          @click="openItem(idx)"
          class="group relative aspect-[4/5] rounded-[12px] overflow-hidden bg-[#EAE6DF] border border-[#E2DED6] hover:border-[#B9452A] hover:-translate-y-1 shadow-editorial hover:shadow-editorial-lg transition-all duration-200 cursor-pointer text-left"
          :aria-label="item.isVideo ? `Play ${item.title} video` : `View ${item.title} photo`"
        >
          <img 
            :src="item.thumb" 
            :alt="item.alt"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
          />
          <div class="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#1B1A18]/80 via-[#1B1A18]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-between gap-1.5">
            <span class="font-heading font-bold text-[11.5px] text-white truncate">
              {{ item.title }}
            </span>
            <span v-if="item.isVideo" class="shrink-0 text-[10px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E65C3A] text-white">
              Play
            </span>
          </div>
        </button>
      </div>

    </div>

    <!-- In-Page Instagram Reel Video & Post Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div 
          v-if="activeIndex !== null"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1B1A18]/88 backdrop-blur-md"
          @click.self="closeModal"
        >
          <div class="relative w-full max-w-[440px] bg-[#202020] rounded-[22px] border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
            
            <!-- Modal Header -->
            <div class="flex items-center justify-between gap-3 px-4 py-3.5 bg-[#1B1A18] border-b border-white/10 shrink-0">
              <div class="min-w-0">
                <p class="font-heading font-extrabold text-[14px] text-[#F4F1EC] truncate">
                  {{ activeItem.title }}
                </p>
                <p class="text-[12px] text-[#B8B2A8] truncate">
                  {{ activeItem.handle }} · {{ activeItem.isVideo ? 'Instagram Reel' : 'Instagram Post' }}
                </p>
              </div>
              <button 
                @click="closeModal"
                class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                aria-label="Close modal"
              >
                <X class="w-4 h-4" />
              </button>
            </div>

            <!-- Player / Content Area -->
            <div class="relative bg-black flex-grow overflow-y-auto flex items-center justify-center min-h-[420px] sm:min-h-[520px]">
              <iframe
                v-if="activeItem.embedUrl"
                :key="activeItem.id"
                :src="activeItem.embedUrl"
                class="w-full h-[540px] sm:h-[600px] border-0 bg-white"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowfullscreen
                scrolling="no"
                :title="activeItem.title"
              ></iframe>
            </div>

            <!-- Modal Footer Controls -->
            <div class="px-4 py-3 bg-[#1B1A18] border-t border-white/10 flex items-center justify-between gap-2 shrink-0">
              <div class="flex items-center gap-1.5">
                <button 
                  @click="prevItem"
                  class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Previous post"
                >
                  <ChevronLeft class="w-4 h-4" />
                </button>
                <button 
                  @click="nextItem"
                  class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Next post"
                >
                  <ChevronRight class="w-4 h-4" />
                </button>
                <span class="text-[12px] text-[#B8B2A8] ml-1.5">
                  {{ activeIndex + 1 }} / {{ instaItems.length }}
                </span>
              </div>

              <a 
                :href="activeItem.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E65C3A] hover:bg-[#B9452A] text-white font-heading font-bold text-[12.5px] transition-colors"
              >
                <span>Open on Instagram</span>
                <ExternalLink class="w-3 h-3" />
              </a>
            </div>

          </div>
        </div>
      </Transition>
    </Teleport>

  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ArrowUpRight, X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-vue-next'

const instaItems = [
  {
    id: 'Dc90y97RmzX',
    title: 'Garden of Love',
    handle: '@yomirchi',
    isVideo: true,
    thumb: '/media/insta/garden.webp',
    alt: 'Tomatoes and green beans from Vivek’s garden',
    url: 'https://www.instagram.com/yomirchi/reel/Dc90y97RmzX/',
    embedUrl: 'https://www.instagram.com/reel/Dc90y97RmzX/embed/?autoplay=1'
  },
  {
    id: 'DcUQYnJDZ4r',
    title: 'What Makes a Website Work',
    handle: '@keepitmirchi',
    isVideo: true,
    thumb: '/media/insta/website.webp',
    alt: 'Vivek at the Unisphere in Queens',
    url: 'https://www.instagram.com/keepitmirchi/reel/DcUQYnJDZ4r/',
    embedUrl: 'https://www.instagram.com/reel/DcUQYnJDZ4r/embed/?autoplay=1'
  },
  {
    id: 'DbzGX0Yxwln',
    title: 'From Forest Hills',
    handle: '@yomirchi',
    isVideo: false,
    thumb: '/media/insta/forest-hills.webp',
    alt: 'Green and red chiles grown in Forest Hills',
    url: 'https://www.instagram.com/yomirchi/p/DbzGX0Yxwln/',
    embedUrl: 'https://www.instagram.com/p/DbzGX0Yxwln/embed/'
  },
  {
    id: 'DbkL2gFOBWF',
    title: 'Musaafer NYC',
    handle: '@yomirchi',
    isVideo: false,
    thumb: '/media/insta/musaafer.webp',
    alt: 'Mural at Musaafer NYC',
    url: 'https://www.instagram.com/yomirchi/p/DbkL2gFOBWF/',
    embedUrl: 'https://www.instagram.com/p/DbkL2gFOBWF/embed/'
  },
  {
    id: 'DaRESrMxlYq',
    title: 'Around Roosevelt Avenue',
    handle: '@yomirchi',
    isVideo: true,
    thumb: '/media/insta/roosevelt.webp',
    alt: 'A scene from Roosevelt Avenue in Queens',
    url: 'https://www.instagram.com/yomirchi/reel/DaRESrMxlYq/',
    embedUrl: 'https://www.instagram.com/reel/DaRESrMxlYq/embed/?autoplay=1'
  },
  {
    id: 'DatJZ0Ct_qx',
    title: 'The Blueprint of Last Night',
    handle: '@yomirchi',
    isVideo: true,
    thumb: '/media/insta/blueprint.webp',
    alt: 'Audience at the Blueprint show',
    url: 'https://www.instagram.com/yomirchi/reel/DatJZ0Ct_qx/',
    embedUrl: 'https://www.instagram.com/reel/DatJZ0Ct_qx/embed/?autoplay=1'
  }
]

const activeIndex = ref(null)

const activeItem = computed(() => {
  return activeIndex.value !== null ? instaItems[activeIndex.value] : null
})

const openItem = (idx) => {
  activeIndex.value = idx
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  activeIndex.value = null
  document.body.style.overflow = ''
}

const prevItem = () => {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value - 1 + instaItems.length) % instaItems.length
}

const nextItem = () => {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % instaItems.length
}

const handleKeydown = (e) => {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') closeModal()
  if (e.key === 'ArrowLeft') prevItem()
  if (e.key === 'ArrowRight') nextItem()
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
