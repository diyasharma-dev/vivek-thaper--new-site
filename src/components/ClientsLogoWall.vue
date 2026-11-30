<template>
  <section class="py-12 sm:py-16 relative overflow-hidden bg-[#FAFAF8] border-b border-[#E2DED6]">
    <div class="wrap-editorial">
      
      <div class="text-center mb-8">
        <span class="eyebrow justify-center mb-2">Commercial Partnerships</span>
        <p class="text-[14.5px] font-heading font-bold text-[#666666]">
          Trusted by Commercial Businesses &amp; New York Regional Institutions
        </p>
      </div>

      <!-- Infinite Smooth Moving Marquee Carousel -->
      <div class="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-2">
        <div class="animate-marquee flex items-center gap-4 sm:gap-5 w-max">
          <div 
            v-for="(client, index) in marqueeClients" 
            :key="`${client.name}-${index}`"
            class="w-44 sm:w-52 h-20 sm:h-24 px-4 py-3 rounded-[16px] bg-white border border-[#E2DED6] shadow-editorial hover:border-[#B9452A] transition-all flex flex-col items-center justify-center gap-1.5 group cursor-default shrink-0"
          >
            <div class="h-8 sm:h-9 w-full flex items-center justify-center">
              <img 
                :src="client.logo" 
                :alt="client.name"
                class="max-h-7 sm:max-h-8 max-w-[110px] sm:max-w-[130px] w-auto h-auto object-contain filter grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                loading="lazy"
              />
            </div>
            <span class="text-[11px] font-heading font-bold text-[#8A857D] group-hover:text-[#B9452A] transition-colors truncate max-w-full">
              {{ client.name }}
            </span>
          </div>
        </div>
      </div>

      <!-- Trust & Engagement Principles -->
      <div class="mt-8 pt-6 border-t border-[#E2DED6] flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[#202020] text-[13.5px]">
        <div class="flex items-center gap-2">
          <ShieldCheck class="w-4 h-4 text-[#B9452A] shrink-0" />
          <span class="font-semibold">100% Client Code &amp; Asset Ownership</span>
        </div>
        <div class="flex items-center gap-2">
          <CheckCircle class="w-4 h-4 text-[#B9452A] shrink-0" />
          <span class="font-semibold">Direct Executive Oversight</span>
        </div>
        <div class="flex items-center gap-2">
          <Clock class="w-4 h-4 text-[#B9452A] shrink-0" />
          <span class="font-semibold">Responsive, Direct Communication</span>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { ShieldCheck, CheckCircle, Clock } from 'lucide-vue-next'

const clients = [
  { name: '1-800-ACCIDENT', logo: '/media/client-1800accident.webp' },
  { name: 'MetroPCS NYC', logo: '/media/client-metropcs.webp' },
  { name: 'Zara Realty', logo: '/media/client-zara.webp' },
  { name: 'Austin Optics', logo: '/media/client-austin.webp' },
  { name: 'ETCPA Global', logo: '/media/client-etcpa.webp' },
  { name: 'R&S Law Group', logo: '/media/client-rs.webp' },
  { name: 'TOBI Fashion', logo: '/media/client-tobi.webp' },
  { name: 'Community Pharmacy', logo: '/media/client-communitypharmacy.webp' },
  { name: 'Bespoke Metals', logo: '/media/client-bespoke.webp' },
  { name: 'BarberAnywhere', logo: '/media/client-barber.webp' },
  { name: 'Divs.io Tech', logo: '/media/client-divs.webp' },
  { name: 'GreenVision Eco', logo: '/media/client-greenvision.webp' }
]

const marqueeClients = computed(() => [...clients, ...clients])
</script>

<style scoped>
@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marquee 28s linear infinite;
}

.animate-marquee:hover {
  animation-play-state: paused;
}
</style>
