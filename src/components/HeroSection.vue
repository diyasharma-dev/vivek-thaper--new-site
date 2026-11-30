<template>
  <section id="top" class="pt-[108px] pb-16 sm:pb-24 lg:min-h-[calc(100vh-16px)] lg:flex lg:items-center bg-[#FAFAF8] overflow-hidden">
    <div class="wrap-editorial">
      <div class="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
        
        <!-- Left Column: Editorial Headline & Personal Voice -->
        <div class="space-y-6 text-center lg:text-left">
          <h1 class="font-heading font-extrabold text-[clamp(46px,7vw,88px)] leading-[1.03] tracking-[-0.035em] text-[#202020]">
            Vivek Thapar
          </h1>

          <p class="font-heading font-bold text-[clamp(18px,2.1vw,23px)] leading-[1.4] tracking-[-0.015em] text-[#202020]">
            Entrepreneur<span class="text-[#B9452A]">.</span>
            Creative Thinker<span class="text-[#B9452A]">.</span>
            Community Builder<span class="text-[#B9452A]">.</span>
          </p>

          <p class="text-[17px] sm:text-[18.5px] leading-[1.65] text-[#202020] max-w-[540px] mx-auto lg:mx-0">
            I started my first business at 25. Twenty years later, I'm still doing what I love: building businesses, exploring new ideas, connecting people, and making things happen.
          </p>

          <p class="text-[15.5px] leading-[1.65] text-[#666666] max-w-[520px] mx-auto lg:mx-0">
            Based in Forest Hills, Queens, New York City. Founder &amp; CEO of <strong class="font-semibold text-[#202020]">Mirch Media</strong> (Est. 2006) — inspired by technology, creativity, community, and experiences around the world.
          </p>

          <!-- Pill CTAs -->
          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
            <a href="#story" class="btn-primary">
              <span>My Story</span>
              <span aria-hidden="true">↓</span>
            </a>

            <a href="#connect" class="btn-ghost">
              <span>Let's Connect</span>
            </a>

            <router-link 
              to="/portfolio" 
              class="inline-flex items-center gap-1.5 px-3 py-2 text-[14.5px] font-heading font-bold text-[#B9452A] hover:text-[#202020] transition-colors"
            >
              <span>View Selected Work</span>
              <span aria-hidden="true">→</span>
            </router-link>
          </div>
        </div>

        <!-- Right Column: Layered Portrait Composition (Matches reference .hero-visual) -->
        <div class="relative max-w-[520px] w-full mx-auto lg:mx-0 lg:ml-auto pb-8 sm:pb-10 lg:pl-8">
          
          <!-- Primary Rounded Portrait Card -->
          <div class="relative rounded-[22px] overflow-hidden bg-[#EAE6DF] border border-[#E2DED6] shadow-editorial-lg aspect-[4/5]">
            <img 
              src="/media/vivek-thapar-ceo.webp" 
              alt="Vivek Thapar — Entrepreneur, Creative Thinker & Founder of Mirch Media in Queens, NYC"
              class="w-full h-full object-cover object-top"
              loading="eager"
            />

            <!-- Subtle bottom gradient for depth -->
            <div class="absolute inset-0 bg-gradient-to-t from-[#1B1A18]/25 via-transparent to-transparent pointer-events-none"></div>

            <!-- Floating Dark Pill: Watch Intro (Top-Left) -->
            <button 
              @click="$emit('open-video')"
              class="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#202020]/90 hover:bg-[#B9452A] text-white text-[13px] font-heading font-bold backdrop-blur-sm transition-all duration-200 shadow-md cursor-pointer"
              aria-label="Watch Vivek Thapar intro video"
            >
              <Play class="w-3.5 h-3.5 fill-current" />
              <span>Watch Intro</span>
            </button>

            <!-- Floating White Pill Badge: Queens, NYC (Top-Right) -->
            <div class="absolute top-4 right-4 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FAFAF8]/95 border border-[#E2DED6] text-[#202020] text-[12.5px] font-heading font-bold shadow-sm backdrop-blur-sm">
              <span class="w-2 h-2 rounded-full bg-[#E65C3A]"></span>
              <span>Queens, NYC</span>
            </div>
          </div>

          <!-- Overlapping Secondary Portrait Card (Bottom-Left) -->
          <div class="hidden sm:block absolute bottom-0 left-0 lg:-left-4 w-[32%] max-w-[168px] rounded-[18px] overflow-hidden bg-[#EAE6DF] border-[6px] border-[#FAFAF8] shadow-editorial-lg aspect-[4/5] z-20">
            <img 
              src="/media/travel-portrait.webp" 
              alt="Vivek wearing a colorful conical hat on his Asia trip"
              class="w-full h-full object-cover object-top"
              loading="eager"
            />
          </div>

        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { Play } from 'lucide-vue-next'

defineEmits(['open-video'])
</script>
