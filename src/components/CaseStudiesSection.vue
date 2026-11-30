<template>
  <section id="projects" class="section-editorial bg-[#F3F1EC] border-y border-[#E2DED6] scroll-mt-16">
    <div class="wrap-editorial">
      
      <!-- Part 1: Reference Projects Header & 3 Venture Cards -->
      <div v-reveal class="max-w-[700px] space-y-4 mb-12 sm:mb-14">
        <span class="eyebrow">Projects</span>
        <h2 class="section-title">A Few Things I've Been Part Of.</h2>
        <p class="text-[16.5px] sm:text-[17.5px] leading-[1.65] text-[#666666]">
          Over the years I've had the chance to build businesses, work with talented people, and contribute to projects that keep shaping where I'm headed.
        </p>
      </div>

      <!-- 3-Column Venture Cards (Mirch Media, Green Vision Eco, Other Ventures) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 mb-20">
        
        <!-- 1. Mirch Media Inc. -->
        <article v-reveal class="card-editorial p-7 flex flex-col justify-between">
          <div class="space-y-5">
            <div class="flex items-center justify-between gap-3">
              <div class="h-12 w-32 rounded-[12px] bg-[#FAFAF8] border border-[#E2DED6] px-3 py-2 flex items-center justify-center">
                <img src="/media/mirch-logo.webp" alt="Mirch Media Inc." class="max-h-full max-w-full object-contain" loading="lazy" />
              </div>
              <span class="text-[12px] font-heading font-bold uppercase tracking-[0.08em] text-[#B9452A]">
                Founded 2006
              </span>
            </div>

            <div class="space-y-2">
              <h3 class="font-heading font-extrabold text-[21px] text-[#202020]">Mirch Media Inc.</h3>
              <p class="text-[15px] leading-[1.65] text-[#666666]">
                A creative and digital media company working across branding, marketing, technology, and digital experiences.
              </p>
            </div>
          </div>

          <div class="pt-6 mt-6 border-t border-[#E2DED6]">
            <a 
              href="https://mirchmedia.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 font-heading font-bold text-[14.5px] text-[#202020] hover:text-[#B9452A] transition-colors"
            >
              <span>Visit mirchmedia.com</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        <!-- 2. Green Vision Eco -->
        <article v-reveal class="card-editorial p-7 flex flex-col justify-between">
          <div class="space-y-5">
            <div class="flex items-center justify-between gap-3">
              <div class="h-12 w-32 rounded-[12px] bg-[#FAFAF8] border border-[#E2DED6] px-3 py-2 flex items-center justify-center">
                <img src="/media/green-vision.webp" alt="Green Vision Eco" class="max-h-full max-w-full object-contain" loading="lazy" />
              </div>
              <span class="text-[12px] font-heading font-bold uppercase tracking-[0.08em] text-[#B9452A]">
                Sustainability
              </span>
            </div>

            <div class="space-y-2">
              <h3 class="font-heading font-extrabold text-[21px] text-[#202020]">Green Vision Eco</h3>
              <p class="text-[15px] leading-[1.65] text-[#666666]">
                An environmental initiative exploring sustainability, restoration, and technology-driven approaches to environmental challenges.
              </p>
            </div>
          </div>

          <div class="pt-6 mt-6 border-t border-[#E2DED6]">
            <a 
              href="https://greenvision.eco/" 
              target="_blank" 
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 font-heading font-bold text-[14.5px] text-[#202020] hover:text-[#B9452A] transition-colors"
            >
              <span>Visit greenvision.eco</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        <!-- 3. Other Ventures & Collaborations -->
        <article v-reveal class="card-editorial p-7 flex flex-col justify-between">
          <div class="space-y-5">
            <div class="flex items-center justify-between gap-3">
              <div class="h-12 w-12 rounded-[12px] bg-[#202020] text-[#F4F1EC] flex items-center justify-center font-heading font-extrabold text-[22px]">
                +
              </div>
              <span class="text-[12px] font-heading font-bold uppercase tracking-[0.08em] text-[#666666]">
                Ongoing
              </span>
            </div>

            <div class="space-y-2">
              <h3 class="font-heading font-extrabold text-[21px] text-[#202020]">Other Ventures &amp; Collaborations</h3>
              <p class="text-[15px] leading-[1.65] text-[#666666]">
                Entrepreneurial experiments, technology projects, creative collaborations, and partnerships along the way.
              </p>
            </div>
          </div>

          <div class="pt-6 mt-6 border-t border-[#E2DED6]">
            <span class="font-heading font-bold text-[14.5px] text-[#8A857D]">
              More to share soon.
            </span>
          </div>
        </article>

      </div>

      <!-- Part 2: Selected Commercial Client Deployments (Warm Editorial Showcase) -->
      <div id="work" class="pt-14 border-t border-[#E2DED6] scroll-mt-20">
        <div v-reveal class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div class="max-w-[660px] space-y-3">
            <span class="eyebrow">Selected Client Work</span>
            <h3 class="font-heading font-extrabold text-[28px] sm:text-[36px] leading-[1.15] text-[#202020]">
              Commercial Websites Built Under Direct Oversight.
            </h3>
            <p class="text-[15.5px] text-[#666666] leading-[1.65]">
              Live commercial platforms, client intake funnels, and custom web applications built for New York and regional businesses.
            </p>
          </div>

          <!-- Filter Pills -->
          <div class="flex overflow-x-auto pb-1 scrollbar-none sm:flex-wrap items-center gap-2">
            <button
              v-for="cat in projectCategories"
              :key="cat.id"
              @click="activeCategory = cat.id"
              :class="[
                'px-4 py-2 rounded-full text-[13px] font-heading font-bold transition-all cursor-pointer whitespace-nowrap',
                activeCategory === cat.id
                  ? 'bg-[#202020] text-white'
                  : 'bg-white text-[#202020] border border-[#E2DED6] hover:border-[#202020]'
              ]"
            >
              {{ cat.label }}
            </button>
          </div>
        </div>

        <!-- Client Projects Grid (Show first 6 on home for balanced editorial pacing, full 11 on /portfolio) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <article 
            v-for="study in visibleStudies" 
            :key="study.id"
            v-reveal
            class="card-editorial overflow-hidden flex flex-col justify-between group cursor-pointer"
            @click="openModal(study)"
          >
            <div>
              <!-- Screenshot Container -->
              <div class="relative aspect-[16/10] bg-[#EAE6DF] border-b border-[#E2DED6] overflow-hidden">
                <img 
                  :src="study.image" 
                  :alt="study.title"
                  class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-[#1B1A18]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2.5 p-4">
                  <a
                    :href="study.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    @click.stop
                    class="px-4 py-2 rounded-full bg-white text-[#202020] hover:bg-[#E65C3A] hover:text-white font-heading font-bold text-[12.5px] transition-colors flex items-center gap-1.5"
                  >
                    <span>Visit Site</span>
                    <ExternalLink class="w-3 h-3" />
                  </a>
                  <button
                    class="px-4 py-2 rounded-full bg-[#202020] text-white font-heading font-bold text-[12.5px] flex items-center gap-1.5"
                  >
                    <span>Case Dossier</span>
                    <ArrowUpRight class="w-3 h-3 text-[#F08A6E]" />
                  </button>
                </div>
              </div>

              <!-- Card Body -->
              <div class="p-6 space-y-2.5">
                <span class="block font-heading font-bold text-[11.5px] uppercase tracking-[0.1em] text-[#B9452A]">
                  {{ study.industry }}
                </span>
                <h4 class="font-heading font-extrabold text-[19px] text-[#202020] group-hover:text-[#B9452A] transition-colors leading-snug">
                  {{ study.title }}
                </h4>
                <p class="text-[14px] leading-[1.6] text-[#666666] line-clamp-2">
                  {{ study.description }}
                </p>
              </div>
            </div>

            <!-- Card Footer -->
            <div class="px-6 py-3.5 bg-[#FAFAF8] border-t border-[#E2DED6] flex items-center justify-between gap-2 text-[13px]">
              <a
                :href="study.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                @click.stop
                class="font-medium text-[#666666] hover:text-[#B9452A] flex items-center gap-1.5 truncate max-w-[170px] transition-colors"
              >
                <Globe class="w-3.5 h-3.5 shrink-0" />
                <span class="truncate">{{ study.displayUrl }}</span>
              </a>
              <span class="font-heading font-bold text-[#202020] group-hover:text-[#B9452A] flex items-center gap-1 transition-colors shrink-0">
                <span>View Dossier</span>
                <ArrowRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </article>
        </div>

        <!-- View All Portfolio Link -->
        <div class="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#E2DED6]">
          <p class="text-[14.5px] text-[#666666]">
            Showing {{ visibleStudies.length }} of {{ projects.length }} commercial client deployments.
          </p>
          <router-link to="/portfolio" class="btn-primary">
            <span>Explore All {{ projects.length }} Projects</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>
      </div>

    </div>

    <!-- Interactive Project Dossier Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div 
          v-if="selectedStudy"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1B1A18]/75 backdrop-blur-sm"
          @click.self="closeModal"
        >
          <div class="bg-[#FAFAF8] rounded-[22px] max-w-2xl w-full max-h-[92dvh] overflow-y-auto border border-[#E2DED6] shadow-2xl relative animate-scale-in">
            <button 
              @click="closeModal"
              class="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-[#202020]/85 hover:bg-[#B9452A] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X class="w-4 h-4" />
            </button>

            <div class="relative aspect-[16/10] overflow-hidden bg-[#202020]">
              <img 
                :src="selectedStudy.image" 
                :alt="selectedStudy.title"
                class="w-full h-full object-cover object-top"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#1B1A18] via-[#1B1A18]/40 to-transparent"></div>
              <div class="absolute bottom-5 left-6 right-6">
                <span class="px-3 py-1 rounded-full bg-[#FAFAF8] text-[#B9452A] font-heading text-[11px] font-bold uppercase tracking-wider inline-block">
                  {{ selectedStudy.industry }}
                </span>
                <h3 class="text-xl sm:text-2xl font-heading font-extrabold text-white mt-2 leading-tight">
                  {{ selectedStudy.title }}
                </h3>
                <p class="text-[13px] text-[#CFCAC2] mt-0.5">{{ selectedStudy.subtitle }}</p>
              </div>
            </div>

            <div class="p-6 sm:p-8 space-y-4">
              <div class="p-4 rounded-[14px] bg-white border border-[#E2DED6] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div class="min-w-0">
                  <span class="text-[11px] font-heading uppercase tracking-wider text-[#8A857D] font-bold block">Live Commercial Website</span>
                  <span class="text-[15px] font-heading font-bold text-[#202020] truncate block">{{ selectedStudy.client }}</span>
                </div>
                <a 
                  :href="selectedStudy.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-primary text-[13px] py-2.5 px-5 w-full sm:w-auto shrink-0"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink class="w-3.5 h-3.5" />
                </a>
              </div>

              <div class="space-y-3">
                <div class="p-4 rounded-[14px] bg-white border border-[#E2DED6]">
                  <h4 class="text-[11.5px] font-heading uppercase tracking-wider text-[#B9452A] font-bold mb-1">
                    The Commercial Challenge
                  </h4>
                  <p class="text-[14.5px] text-[#666666] leading-relaxed">{{ selectedStudy.challenge }}</p>
                </div>

                <div class="p-4 rounded-[14px] bg-white border border-[#E2DED6]">
                  <h4 class="text-[11.5px] font-heading uppercase tracking-wider text-[#202020] font-bold mb-1">
                    Engineering &amp; Strategic Solution
                  </h4>
                  <p class="text-[14.5px] text-[#202020] leading-relaxed">{{ selectedStudy.solution }}</p>
                </div>

                <div class="p-4 rounded-[14px] bg-[#F3F1EC] border border-[#E2DED6]">
                  <h4 class="text-[11.5px] font-heading uppercase tracking-wider text-[#B9452A] font-bold mb-1">
                    Vivek Thapar's Guidance &amp; Oversight
                  </h4>
                  <p class="text-[14.5px] text-[#202020] leading-relaxed">{{ selectedStudy.guidance }}</p>
                </div>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-1">
                <span 
                  v-for="tag in selectedStudy.tags" 
                  :key="tag"
                  class="px-3 py-1 rounded-full text-[12px] bg-white text-[#666666] font-medium border border-[#E2DED6]"
                >
                  {{ tag }}
                </span>
              </div>

              <div class="pt-4 border-t border-[#E2DED6] flex flex-col sm:flex-row items-center justify-between gap-3">
                <a
                  :href="selectedStudy.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-[13.5px] font-medium text-[#666666] hover:text-[#B9452A] flex items-center gap-1.5 transition-colors"
                >
                  <Globe class="w-3.5 h-3.5" />
                  <span>{{ selectedStudy.displayUrl }}</span>
                </a>
                <router-link 
                  to="/contact" 
                  @click="closeModal"
                  class="btn-primary text-[13px] py-2.5 px-5 w-full sm:w-auto"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight class="w-3.5 h-3.5" />
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

  </section>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { ArrowUpRight, ArrowRight, X, ExternalLink, Globe } from 'lucide-vue-next'
import { projects, projectCategories } from '@/data/projects.js'

const activeCategory = ref('all')
const selectedStudy = ref(null)

const openModal = (study) => {
  selectedStudy.value = study
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedStudy.value = null
  document.body.style.overflow = ''
}

onUnmounted(() => {
  document.body.style.overflow = ''
})

const filteredStudies = computed(() => {
  if (activeCategory.value === 'all') return projects
  return projects.filter(s => s.category === activeCategory.value)
})

const visibleStudies = computed(() => {
  return activeCategory.value === 'all' ? filteredStudies.value.slice(0, 6) : filteredStudies.value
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
.animate-scale-in {
  animation: scaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes scaleIn {
  from {
    transform: scale(0.96);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
