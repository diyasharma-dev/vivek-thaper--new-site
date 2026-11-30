<template>
  <section id="faq" class="section-editorial bg-[#F3F1EC] border-t border-[#E2DED6]">
    <div class="max-w-4xl mx-auto px-5 sm:px-6">
      
      <div class="max-w-2xl mb-12 space-y-4">
        <span class="eyebrow">Clarity &amp; Engagements</span>
        <h2 class="section-title">Frequently Asked Questions.</h2>
        <p class="text-[16px] text-[#666666] leading-[1.65]">
          Straightforward answers regarding advisory engagements, technical capabilities, and project timelines.
        </p>
      </div>

      <div class="space-y-3.5">
        <div 
          v-for="(item, idx) in faqs" 
          :key="item.q"
          class="rounded-[16px] border border-[#E2DED6] bg-white overflow-hidden transition-all"
        >
          <button 
            @click="activeFaq = activeFaq === idx ? -1 : idx"
            class="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAFAF8] transition-colors"
          >
            <span class="text-[15.5px] sm:text-[17px] font-heading font-extrabold text-[#202020]">{{ item.q }}</span>
            <ChevronDown 
              class="w-4 h-4 shrink-0 transition-transform duration-200"
              :class="activeFaq === idx ? 'rotate-180 text-[#B9452A]' : 'text-[#8A857D]'"
            />
          </button>

          <div 
            v-if="activeFaq === idx"
            class="px-5 sm:px-6 pb-6 pt-3 text-[15px] text-[#666666] leading-[1.68] border-t border-[#E2DED6] bg-[#FAFAF8]"
          >
            {{ item.a }}
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

const activeFaq = ref(0)

const faqs = [
  {
    q: 'Who works directly on my project?',
    a: 'Unlike traditional agencies that sell with senior leadership and then hand your work to offshore subcontractors or junior account managers, Vivek Thapar maintains direct strategic and technical oversight on every single engagement.'
  },
  {
    q: 'Do I own the code, design files, and ad accounts?',
    a: 'Yes, 100%. All intellectual property, source code, design systems, domain names, and advertising accounts remain your exclusive property from day one.'
  },
  {
    q: 'What industries does Vivek specialize in?',
    a: 'Over the past 20+ years, Vivek has architected platforms across 15+ sectors, with particular depth in personal injury law, commercial real estate, retail telecom, healthcare systems, and hospitality.'
  },
  {
    q: 'How fast can an engagement begin?',
    a: 'Following our initial discovery call, we typically deliver a clear scope and logic blueprint within 3 to 5 business days, and begin sprints immediately upon approval.'
  },
  {
    q: 'Can Vivek be booked for keynotes or panel discussions?',
    a: 'Yes. Vivek delivers keynotes and fireside chats on project management, digital acquisition, building enduring agencies, and civic leadership.'
  }
]
</script>
