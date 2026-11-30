<template>
  <section id="beyond" class="section-editorial bg-[#FAFAF8] scroll-mt-16">
    <div class="wrap-editorial">
      
      <!-- Section Header -->
      <div v-reveal class="max-w-[680px] space-y-4 mb-12 sm:mb-14">
        <span class="eyebrow">Beyond Business</span>
        <h2 class="section-title">There's More to Life Than Work.</h2>
        <p class="text-[16.5px] sm:text-[17.5px] leading-[1.65] text-[#666666]">
          Business is a big part of my story, but it's far from the whole story.
        </p>
      </div>

      <!-- 2x2 Editorial Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
        
        <!-- Card 1: Dogs & Volunteering -->
        <article v-reveal class="card-editorial overflow-hidden flex flex-col">
          <div class="aspect-[4/3] bg-[#EAE6DF] border-b border-[#E2DED6] overflow-hidden">
            <img 
              src="/media/underbridge-dog-run.webp" 
              alt="Dogs at the Underbridge Dog Run in Forest Hills"
              class="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
          <div class="p-7 sm:p-8 flex-grow flex flex-col justify-between space-y-5">
            <div class="space-y-2.5">
              <span class="block font-heading font-bold text-[12px] uppercase tracking-[0.12em] text-[#B9452A]">
                Dogs &amp; Volunteering
              </span>
              <h3 class="font-heading font-extrabold text-[22px] sm:text-[24px] leading-[1.2] text-[#202020]">
                Four legs, full schedule.
              </h3>
              <p class="text-[15.5px] leading-[1.65] text-[#666666]">
                I'm a dog person, and my dog Lucy makes sure I don't forget it. I'm also president of the Underbridge Dog Run Volunteer Group.
              </p>
            </div>
            <div>
              <button 
                @click="activeModal = 'dogs'"
                class="inline-flex items-center gap-1.5 font-heading font-bold text-[14.5px] text-[#B9452A] hover:text-[#202020] transition-colors cursor-pointer"
              >
                <span>More +</span>
              </button>
            </div>
          </div>
        </article>

        <!-- Card 2: Community & NYC -->
        <article v-reveal class="card-editorial overflow-hidden flex flex-col">
          <div class="aspect-[4/3] bg-[#EAE6DF] border-b border-[#E2DED6] overflow-hidden">
            <img 
              src="/media/queens-unisphere.webp" 
              alt="The Unisphere at Flushing Meadows–Corona Park in Queens"
              class="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
          <div class="p-7 sm:p-8 flex-grow flex flex-col justify-between space-y-5">
            <div class="space-y-2.5">
              <span class="block font-heading font-bold text-[12px] uppercase tracking-[0.12em] text-[#B9452A]">
                Community &amp; NYC
              </span>
              <h3 class="font-heading font-extrabold text-[22px] sm:text-[24px] leading-[1.2] text-[#202020]">
                Queens is home.
              </h3>
              <p class="text-[15.5px] leading-[1.65] text-[#666666]">
                I like being useful close to home, whether that's keeping the neighborhood in good shape or showing up for local projects.
              </p>
            </div>
            <div>
              <button 
                @click="activeModal = 'community'"
                class="inline-flex items-center gap-1.5 font-heading font-bold text-[14.5px] text-[#B9452A] hover:text-[#202020] transition-colors cursor-pointer"
              >
                <span>More +</span>
              </button>
            </div>
          </div>
        </article>

        <!-- Card 3: South Asian Culture -->
        <article v-reveal class="card-editorial overflow-hidden flex flex-col">
          <div class="aspect-[4/3] bg-[#EAE6DF] border-b border-[#E2DED6] overflow-hidden">
            <img 
              src="/media/diwali-diya.webp" 
              alt="A lit clay diya among other lamps at a temple"
              class="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
          <div class="p-7 sm:p-8 flex-grow flex flex-col justify-between space-y-5">
            <div class="space-y-2.5">
              <span class="block font-heading font-bold text-[12px] uppercase tracking-[0.12em] text-[#B9452A]">
                South Asian Culture
              </span>
              <h3 class="font-heading font-extrabold text-[22px] sm:text-[24px] leading-[1.2] text-[#202020]">
                Staying close to my roots.
              </h3>
              <p class="text-[15.5px] leading-[1.65] text-[#666666]">
                Food, festivals, family, and community. Heritage is something I'd rather celebrate than just remember.
              </p>
            </div>
            <div>
              <button 
                @click="activeModal = 'culture'"
                class="inline-flex items-center gap-1.5 font-heading font-bold text-[14.5px] text-[#B9452A] hover:text-[#202020] transition-colors cursor-pointer"
              >
                <span>More +</span>
              </button>
            </div>
          </div>
        </article>

        <!-- Card 4: Travel & Exploration (2-up split photo header) -->
        <article v-reveal class="card-editorial overflow-hidden flex flex-col">
          <div class="aspect-[4/3] bg-[#EAE6DF] border-b border-[#E2DED6] grid grid-cols-2 gap-0.5 overflow-hidden">
            <img 
              src="/media/travel-outdoors.webp" 
              alt="Vivek outdoors during his trip across Asia"
              class="w-full h-full object-cover object-top"
              loading="lazy"
            />
            <img 
              src="/media/travel-journal.webp" 
              alt="Vivek on a boat and with friends during his travels"
              class="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
          <div class="p-7 sm:p-8 flex-grow flex flex-col justify-between space-y-5">
            <div class="space-y-2.5">
              <span class="block font-heading font-bold text-[12px] uppercase tracking-[0.12em] text-[#B9452A]">
                Travel &amp; Exploration
              </span>
              <h3 class="font-heading font-extrabold text-[22px] sm:text-[24px] leading-[1.2] text-[#202020]">
                New places, new people.
              </h3>
              <p class="text-[15.5px] leading-[1.65] text-[#666666]">
                Discovering new places, meeting people, and finding inspiration outside the everyday routine.
              </p>
            </div>
            <div>
              <router-link 
                to="/community"
                class="inline-flex items-center gap-1.5 font-heading font-bold text-[14.5px] text-[#202020] hover:text-[#B9452A] transition-colors"
              >
                <span>All Civic &amp; Community Stories →</span>
              </router-link>
            </div>
          </div>
        </article>

      </div>

    </div>

    <!-- Story Detail Modal (Progressive Disclosure matching reference <dialog>) -->
    <Teleport to="body">
      <Transition name="fade">
        <div 
          v-if="activeModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1B1A18]/70 backdrop-blur-sm"
          @click.self="activeModal = null"
        >
          <div class="bg-[#FAFAF8] border border-[#E2DED6] rounded-[22px] max-w-lg w-full p-7 sm:p-9 shadow-2xl relative space-y-5">
            <button 
              @click="activeModal = null"
              class="absolute top-5 right-5 w-9 h-9 rounded-full bg-white border border-[#E2DED6] hover:border-[#202020] text-[#202020] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close modal"
            >
              <X class="w-4 h-4" />
            </button>

            <span class="eyebrow">{{ modalData[activeModal].eyebrow }}</span>
            <h3 class="font-heading font-extrabold text-[26px] leading-[1.2] text-[#202020]">
              {{ modalData[activeModal].title }}
            </h3>
            <div class="space-y-3 text-[15.5px] leading-[1.68] text-[#666666]">
              <p v-for="para in modalData[activeModal].paragraphs" :key="para">
                {{ para }}
              </p>
            </div>

            <div class="pt-3 flex items-center justify-between border-t border-[#E2DED6]">
              <router-link 
                to="/community" 
                @click="activeModal = null"
                class="font-heading font-bold text-[14px] text-[#B9452A] hover:text-[#202020] transition-colors"
              >
                Explore full community page →
              </router-link>
              <button 
                @click="activeModal = null"
                class="px-5 py-2 rounded-full bg-[#202020] hover:bg-[#B9452A] text-white font-heading font-bold text-[13.5px] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

  </section>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import { X } from 'lucide-vue-next'

const activeModal = ref(null)

const modalData = {
  dogs: {
    eyebrow: 'Dogs & Volunteering',
    title: 'Good dogs deserve good spaces.',
    paragraphs: [
      'As president of the Underbridge Dog Run Volunteer Group, I work directly with the NYC Parks Department, Partnership for Parks, and city agencies to help keep neighborhood green spaces clean, safe, and welcoming.',
      'And at home in Queens, Lucy is firmly in charge.'
    ]
  },
  community: {
    eyebrow: 'Community & NYC',
    title: 'Showing up close to home.',
    paragraphs: [
      'Through Own My Mile, I work alongside local officials, business owners, and neighbors to help keep our Queens streets and community corridors in great shape.',
      'I also volunteer my time mentoring New York City high school students exploring business, technology, and entrepreneurship.'
    ]
  },
  culture: {
    eyebrow: 'South Asian Culture',
    title: 'Roots worth celebrating.',
    paragraphs: [
      'I serve on the National Board of Directors of Iota Nu Delta, the first South Asian fraternal organization in America.',
      'From cultural celebrations and food to supporting collegiate leaders across the country, staying connected to heritage keeps everything grounded.'
    ]
  }
}

onUnmounted(() => {
  activeModal.value = null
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
