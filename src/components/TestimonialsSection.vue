<template>
  <section class="section-editorial bg-[#F3F1EC] border-y border-[#E2DED6]">
    <div class="wrap-editorial">
      
      <!-- Section Header -->
      <div v-reveal class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div class="max-w-[680px] space-y-4">
          <span class="eyebrow">Google Business Reviews · 5.0 ★</span>
          <h2 class="section-title">What Clients Say.</h2>
          <p class="text-[16.5px] leading-[1.65] text-[#666666]">
            Real 5-star Google Business Profile reviews from CPAs, event organizers, business owners, and long-term partners.
          </p>
        </div>

        <a 
          href="https://g.page/r/CYRWKmu-WcghEAI/review" 
          target="_blank" 
          rel="noopener noreferrer"
          class="pill-chip shrink-0 self-start md:self-auto"
        >
          <div class="flex items-center gap-0.5 text-[#E65C3A]">
            <Star v-for="n in 5" :key="n" class="w-3.5 h-3.5 fill-[#E65C3A] text-[#E65C3A]" />
          </div>
          <span class="font-heading font-bold text-[13.5px]">5.0 on Google</span>
          <ExternalLink class="w-3.5 h-3.5 text-[#666666]" />
        </a>
      </div>

      <!-- Testimonials Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        <article 
          v-for="item in testimonials" 
          :key="item.author"
          v-reveal
          class="card-editorial p-7 flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-1 text-[#E65C3A]">
                <Star v-for="n in item.rating" :key="n" class="w-3.5 h-3.5 fill-[#E65C3A] text-[#E65C3A]" />
              </div>
              <span class="inline-flex items-center gap-1 text-[11px] font-heading font-bold text-[#666666]">
                <CheckCircle2 class="w-3.5 h-3.5 text-[#B9452A]" />
                Verified
              </span>
            </div>

            <p class="text-[14.5px] text-[#202020] leading-[1.68] mb-6">
              "{{ item.quote }}"
            </p>
          </div>

          <div class="pt-4 border-t border-[#E2DED6] flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-[#202020] text-[#F4F1EC] flex items-center justify-center font-heading font-bold text-[13px] shrink-0">
              {{ item.initials }}
            </div>
            <div class="min-w-0">
              <h4 class="text-[14.5px] font-heading font-bold text-[#202020] truncate">{{ item.author }}</h4>
              <p class="text-[12.5px] text-[#B9452A] font-medium truncate">{{ item.role }}</p>
            </div>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>

<script setup>
import { Star, CheckCircle2, ExternalLink } from 'lucide-vue-next'

const testimonials = [
  {
    quote: "We’ve had the pleasure of working with Vivek and his team at Mirch Media for several years, and they are truly amazing. Their creativity, professionalism, and dedication consistently deliver results that exceed our expectations. Communication is clear, deadlines are always met, and working with them is a genuinely positive experience.",
    author: "Edward Torres, CPA PC",
    role: "ETCPA Team · Client for 8+ Years",
    rating: 5,
    initials: "ET"
  },
  {
    quote: "Used Mirch Media's marketing services for promoting our organization. The team is proactive and super responsive. Getting consultations from Mr. Vik has been a game changer, especially for our web3 events. His network and references also provided us extra added value beyond their commitment.",
    author: "Siddhant Pandey",
    role: "Global Events & Web3 Initiatives",
    rating: 5,
    initials: "SP"
  },
  {
    quote: "I’ve had the pleasure of working with Vivek over the past few years, and I can’t recommend him enough! He’s incredibly easy to work with, always responsive, and consistently delivers high-quality work on time and to a high standard.",
    author: "Zoe Fernandez",
    role: "Web & Digital Marketing Client",
    rating: 5,
    initials: "ZF"
  },
  {
    quote: "Working with Mirch Media has been an excellent experience. Their creativity, professionalism, and dedication have made a significant impact on our social media presence. Their communication is outstanding, and they are always proactive in bringing fresh ideas and strategies to the table.",
    author: "Iris Alvarez",
    role: "Austin Optics · Optical Practice Owner",
    rating: 5,
    initials: "IA"
  },
  {
    quote: "Thank you for the work completed on the updated Fast Track Training & Learning Group Inc. website. We appreciate the effort your team put into improving our online presence and creating a more professional platform that better reflects our organization.",
    author: "Estefania Notice",
    role: "Executive Director · Fast Track Training",
    rating: 5,
    initials: "EN"
  },
  {
    quote: "I’ve used Mirch Media's services for 2 websites. They are professional and forthcoming on work and projects. I recommend anyone starting or redesigning their website to use Mirch Media.",
    author: "Heriberto Santiago",
    role: "Business Owner · 2 Website Projects",
    rating: 5,
    initials: "HS"
  }
]
</script>
