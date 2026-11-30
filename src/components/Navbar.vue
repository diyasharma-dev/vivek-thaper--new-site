<template>
  <header 
    :class="[
      'fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-300',
      scrolled 
        ? 'bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#E2DED6]' 
        : 'bg-[#FAFAF8]/80 backdrop-blur-sm border-b border-transparent'
    ]"
  >
    <div class="wrap-editorial flex items-center justify-between gap-6">
      
      <!-- Brand Wordmark (Vivek Thapar. with terracotta period) -->
      <router-link to="/" class="inline-flex items-baseline group shrink-0">
        <span class="font-heading font-extrabold text-[20px] sm:text-[22px] tracking-[-0.03em] text-[#202020]">
          Vivek Thapar<span class="text-[#E65C3A]">.</span>
        </span>
      </router-link>

      <!-- Desktop Navigation Links (Exact 6 items matching reference header) -->
      <nav class="hidden md:flex items-center gap-7 lg:gap-[34px]">
        <router-link 
          v-for="item in navLinks" 
          :key="item.name" 
          :to="item.to"
          class="nav-link relative py-1.5 text-[15px] font-medium text-[#202020] hover:text-[#B9452A] transition-colors whitespace-nowrap"
          :class="{ 'is-active text-[#B9452A]': isActiveLink(item) }"
        >
          {{ item.name }}
        </router-link>
      </nav>

      <!-- Mobile Hamburger (< 768px) -->
      <button 
        @click="mobileMenuOpen = !mobileMenuOpen"
        class="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[#E2DED6] bg-white text-[#202020] hover:border-[#202020] transition-colors cursor-pointer"
        aria-label="Toggle navigation menu"
        :aria-expanded="mobileMenuOpen"
      >
        <Menu v-if="!mobileMenuOpen" class="w-5 h-5" />
        <X v-else class="w-5 h-5" />
      </button>

    </div>

    <!-- Mobile Backdrop Overlay -->
    <Transition name="fade">
      <div
        v-if="mobileMenuOpen"
        @click="mobileMenuOpen = false"
        class="md:hidden fixed inset-x-0 top-[72px] h-[100dvh] bg-[#1B1A18]/35 backdrop-blur-[2px] z-40"
        aria-hidden="true"
      ></div>
    </Transition>

    <!-- Mobile Slide-Down Menu -->
    <Transition name="slide-down">
      <div 
        v-if="mobileMenuOpen" 
        class="md:hidden fixed inset-x-0 top-[72px] z-50 bg-[#FAFAF8] border-b border-[#E2DED6] px-5 py-5 shadow-editorial-lg max-h-[calc(100dvh-72px)] overflow-y-auto"
      >
        <div class="flex flex-col gap-1">
          <router-link 
            v-for="item in navLinks" 
            :key="item.name" 
            :to="item.to"
            @click="mobileMenuOpen = false"
            class="px-4 py-3 rounded-xl text-[15px] font-heading font-bold text-[#202020] hover:bg-[#F3F1EC] transition-colors flex items-center justify-between"
            :class="{ 'bg-[#F3F1EC] text-[#B9452A]': isActiveLink(item) }"
          >
            <span>{{ item.name }}</span>
            <ArrowRight class="w-4 h-4 text-[#8A857D] shrink-0" />
          </router-link>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, Menu, X } from 'lucide-vue-next'

const route = useRoute()
const scrolled = ref(false)
const mobileMenuOpen = ref(false)

watch(() => route.fullPath, () => {
  mobileMenuOpen.value = false
})

watch(mobileMenuOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

const navLinks = [
  { name: 'My Story', to: '/#story', hash: '#story' },
  { name: 'About', to: '/about', path: '/about' },
  { name: 'What I Do', to: '/#what-i-do', hash: '#what-i-do' },
  { name: 'Beyond Business', to: '/#beyond', hash: '#beyond' },
  { name: 'Projects', to: '/#projects', hash: '#projects' },
  { name: 'Connect', to: '/#connect', hash: '#connect' },
]

const isActiveLink = (item) => {
  if (item.path) {
    return route.path === item.path
  }
  if (item.hash) {
    return route.path === '/' && route.hash === item.hash
  }
  return false
}

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background-color: #E65C3A;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.25s ease-out;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
