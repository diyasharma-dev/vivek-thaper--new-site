<template>
  <section id="story" class="section-editorial bg-[#F3F1EC] border-y border-[#E2DED6] scroll-mt-16">
    <div class="wrap-editorial">
      
      <!-- Section Header -->
      <div v-reveal class="max-w-[720px] space-y-4 mb-14 sm:mb-16">
        <span class="eyebrow">My Journey</span>
        <h2 class="section-title">Betting on Myself at 25.</h2>
        <p class="text-[16.5px] sm:text-[17.5px] leading-[1.68] text-[#666666]">
          I got my start buying ads on an internet that was brand new. In 2006, I took the risk of building something of my own. That became Mirch Media, a business built around creativity, technology, and helping other businesses grow. Since then, the journey has grown into new industries, collaborations, and opportunities in different parts of the world.
        </p>
      </div>

      <!-- 5-Column Horizontal Editorial Timeline -->
      <div class="relative">
        <!-- Connecting Horizontal Track (Desktop) -->
        <div class="hidden lg:block absolute top-[6px] left-[8%] right-[8%] h-[1px] bg-[#E2DED6] pointer-events-none"></div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          <article 
            v-for="(step, idx) in journeySteps" 
            :key="step.period"
            v-reveal
            class="relative flex flex-col"
          >
            <!-- Timeline Node Dot -->
            <div class="hidden lg:flex items-center mb-5 relative z-10">
              <span 
                :class="[
                  'w-[13px] h-[13px] rounded-full border-2 border-[#E65C3A] transition-colors',
                  idx === 0 || idx === journeySteps.length - 1 ? 'bg-[#E65C3A]' : 'bg-[#F3F1EC]'
                ]"
              ></span>
            </div>

            <!-- 4:5 Matted Media Frame -->
            <div class="rounded-[16px] overflow-hidden bg-[#EAE6DF] border border-[#E2DED6] aspect-[4/5] mb-5 shadow-editorial relative">
              <!-- Special Step 1: Retro 56K Dial-Up Window Illustration -->
              <div 
                v-if="step.isRetro" 
                class="w-full h-full bg-[#202020] text-[#F4F1EC] p-4 flex flex-col justify-between font-mono select-none"
              >
                <div class="flex items-center justify-between border-b border-white/15 pb-2.5 text-[11px] text-[#B8B2A8]">
                  <span class="font-bold tracking-wider uppercase">Dial-Up 56K</span>
                  <div class="flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-[#E65C3A]"></span>
                    <span class="w-2 h-2 rounded-full bg-white/30"></span>
                    <span class="w-2 h-2 rounded-full bg-white/30"></span>
                  </div>
                </div>

                <div class="my-auto space-y-3 py-3">
                  <div class="text-[11px] uppercase tracking-[0.14em] text-[#F08A6E]">Connecting…</div>
                  <div class="text-[15px] font-bold text-white leading-snug">
                    Dialing...
                  </div>
                  <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div class="h-full w-2/3 bg-[#E65C3A] rounded-full animate-pulse"></div>
                  </div>
                  <div class="text-[11px] text-[#B8B2A8] leading-relaxed">
                    AltaVista · Yahoo · AOL<br />Friendster · MySpace
                  </div>
                </div>

                <div class="pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-[#9E978B]">
                  <span>56K · 2002</span>
                  <span class="text-[#F08A6E]">Online</span>
                </div>
              </div>

              <!-- Standard Photo Card (Matted cleanly) -->
              <img 
                v-else
                :src="step.image" 
                :alt="step.title"
                class="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>

            <!-- Copy -->
            <div class="space-y-2">
              <span class="block font-heading font-bold text-[12.5px] uppercase tracking-[0.12em] text-[#B9452A]">
                {{ step.period }}
              </span>
              <h3 class="font-heading font-extrabold text-[19px] leading-[1.25] text-[#202020]">
                {{ step.title }}
              </h3>
              <p class="text-[14.5px] leading-[1.6] text-[#666666]">
                {{ step.description }}
              </p>
            </div>
          </article>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
const journeySteps = [
  {
    period: '2002–2005',
    title: 'Dialing In',
    isRetro: true,
    description: 'Bought banners, video spots, and affiliate placements across AltaVista, Yahoo, AOL, Friendster, and MySpace, as one of the first generation of online media buyers and planners.'
  },
  {
    period: '2006',
    title: 'Taking the Leap',
    image: '/media/mirch-anniversary.webp',
    description: 'Started Mirch Media at 25, turning an interest in technology and creativity into a business.'
  },
  {
    period: 'The Middle Years',
    title: 'Building & Growing',
    image: '/media/vivek-thapar-strategy.webp',
    description: 'Expanded into digital media, branding, web development, marketing, and leading creative teams.'
  },
  {
    period: 'Along the Way',
    title: 'Exploring New Opportunities',
    image: '/media/vivek-thapar-keynote.webp',
    description: 'Technology ventures, partnerships, and projects across industries and international markets.'
  },
  {
    period: 'Today',
    title: 'Still Creating',
    image: '/media/vivek-thapar-awards.webp',
    description: 'Still building, collaborating, and looking for the next interesting challenge.'
  }
]
</script>
