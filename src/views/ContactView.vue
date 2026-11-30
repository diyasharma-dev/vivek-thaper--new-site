<template>
  <div class="bg-[#FAFAF8]">
    
    <!-- Hero (#FAFAF8) -->
    <section class="pt-[116px] pb-16 sm:pb-20 bg-[#FAFAF8] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span class="eyebrow justify-center lg:justify-start">Direct Connect · New York City</span>
            <h1 class="font-heading font-extrabold text-[clamp(36px,4.8vw,60px)] leading-[1.1] tracking-[-0.03em] text-[#202020]">
              Good Conversations Start <span class="text-[#B9452A]">Somewhere.</span>
            </h1>
            <p class="text-[16.5px] sm:text-[18px] leading-[1.65] text-[#666666] max-w-2xl mx-auto lg:mx-0">
              A business idea, a creative project, a community initiative, or custom web engineering through Mirch Media — reach out directly with zero intermediaries.
            </p>
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <a href="tel:+17182074446" class="pill-chip text-[13px] py-2 px-4 font-semibold">
                (718) 207-4446
              </a>
              <span class="pill-chip text-[13px] py-2 px-4">Forest Hills, Queens Office</span>
              <span class="pill-chip text-[13px] py-2 px-4">Direct Founder Oversight</span>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="card-editorial p-3 sm:p-4">
              <div class="rounded-[14px] overflow-hidden aspect-[4/3] bg-[#EAE6DF]">
                <img src="/media/queens-unisphere.webp" alt="The Unisphere at Flushing Meadows–Corona Park in Queens" class="w-full h-full object-cover object-center" loading="eager" />
              </div>
              <div class="pt-3.5 px-1">
                <p class="font-heading font-extrabold text-[15px] text-[#202020]">Mirch Media New York Office</p>
                <p class="text-[12.5px] text-[#666666] mt-0.5">108-14 72nd Avenue, Forest Hills, Queens, NYC</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <ContactConsultation />

    <!-- FAQ Section -->
    <FaqSection />

  </div>
</template>

<script setup>
import ContactConsultation from '@/components/ContactConsultation.vue'
import FaqSection from '@/components/FaqSection.vue'
</script>
