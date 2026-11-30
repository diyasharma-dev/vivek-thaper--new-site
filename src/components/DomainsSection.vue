<template>
  <section id="what-i-do" class="section-editorial bg-[#FAFAF8] scroll-mt-16">
    <div class="wrap-editorial">
      
      <!-- Split Editorial Header (Matches reference .enjoy-head) -->
      <div v-reveal class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-12 sm:mb-14">
        <div class="space-y-4">
          <span class="eyebrow">What I Do</span>
          <h2 class="section-title">I Like Making Things Happen.</h2>
        </div>

        <p class="text-[20px] sm:text-[24px] leading-[1.45] font-heading font-semibold text-[#666666] lg:pb-1">
          Some people enjoy coming up with ideas. Others enjoy executing them.
          <strong class="font-extrabold text-[#202020]">I enjoy both.</strong>
        </p>
      </div>

      <!-- 4-Column Numbered Editorial Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <article 
          v-for="item in pillars" 
          :key="item.num"
          v-reveal
          class="card-editorial p-7 flex flex-col justify-between"
        >
          <div class="space-y-5">
            <div class="flex items-center justify-between">
              <span class="font-heading font-extrabold text-[14px] tracking-[0.08em] text-[#B9452A]">
                {{ item.num }}
              </span>
              <component :is="item.icon" class="w-[22px] h-[22px] text-[#202020] stroke-[1.75]" />
            </div>

            <div class="space-y-2.5">
              <h3 class="font-heading font-extrabold text-[20px] leading-[1.25] text-[#202020]">
                {{ item.title }}
              </h3>
              <p class="text-[15px] leading-[1.6] text-[#666666]">
                {{ item.description }}
              </p>
            </div>
          </div>
        </article>
      </div>

      <!-- Clean Bridge Link to Detailed Agency Capabilities -->
      <div class="mt-10 flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-[#E2DED6]">
        <p class="text-[14.5px] text-[#666666]">
          Looking for custom web architecture, local Google Maps SEO, or sales automation through Mirch Media?
        </p>
        <router-link 
          to="/services" 
          class="inline-flex items-center gap-2 font-heading font-bold text-[14.5px] text-[#B9452A] hover:text-[#202020] transition-colors"
        >
          <span>Explore Full Capabilities &amp; Stack</span>
          <span aria-hidden="true">→</span>
        </router-link>
      </div>

    </div>
  </section>
</template>

<script setup>
import { Briefcase, Sparkles, Layers, Cpu } from 'lucide-vue-next'

const pillars = [
  {
    num: '01',
    title: 'Entrepreneurship',
    icon: Briefcase,
    description: 'Building businesses, spotting opportunities, and bringing new ideas to life.'
  },
  {
    num: '02',
    title: 'Creativity',
    icon: Sparkles,
    description: 'Branding, design, storytelling, marketing, and finding a different way into a problem.'
  },
  {
    num: '03',
    title: 'Project Management',
    icon: Layers,
    description: 'Connecting the right people, organizing the moving parts, and getting plans finished.'
  },
  {
    num: '04',
    title: 'Technology & Innovation',
    icon: Cpu,
    description: 'Digital platforms, emerging tech, automation, and new ways of doing old things.'
  }
]
</script>
