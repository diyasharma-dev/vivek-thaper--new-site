<template>
  <div class="bg-[#FAFAF8]">
    
    <!-- Hero Banner (#FAFAF8) -->
    <section class="pt-[116px] pb-16 sm:pb-20 bg-[#FAFAF8] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span class="eyebrow justify-center lg:justify-start">Commercial Client Portfolios · 2006 – Present</span>
            <h1 class="font-heading font-extrabold text-[clamp(36px,4.8vw,60px)] leading-[1.1] tracking-[-0.03em] text-[#202020]">
              Commercial Websites Built Under <span class="text-[#B9452A]">Vivek Thapar’s Guidance.</span>
            </h1>
            <p class="text-[16.5px] sm:text-[18px] leading-[1.65] text-[#666666] max-w-2xl mx-auto lg:mx-0">
              Review real-world digital platforms, intake funnels, and responsive web applications engineered for New York and regional commercial clients.
            </p>

            <!-- Category Filter Pills -->
            <div class="pt-1">
              <div class="flex overflow-x-auto pb-1 scrollbar-none sm:flex-wrap items-center justify-center lg:justify-start gap-2">
                <button
                  v-for="filter in projectCategories"
                  :key="filter.id"
                  @click="activeFilter = filter.id"
                  :class="[
                    'px-4 py-2 rounded-full text-[13px] font-heading font-bold transition-all cursor-pointer whitespace-nowrap',
                    activeFilter === filter.id
                      ? 'bg-[#202020] text-white'
                      : 'bg-white text-[#202020] border border-[#E2DED6] hover:border-[#202020]'
                  ]"
                >
                  {{ filter.label }}
                </button>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="card-editorial p-3 sm:p-4">
              <div class="rounded-[14px] overflow-hidden aspect-[4/3] bg-[#EAE6DF]">
                <img src="/media/work-transformation.webp" alt="Commercial Web Engineering Showcase" class="w-full h-full object-cover object-center" loading="eager" />
              </div>
              <div class="pt-3.5 px-1">
                <p class="font-heading font-extrabold text-[15px] text-[#202020]">{{ projects.length }} Live Production Platforms</p>
                <p class="text-[12.5px] text-[#666666] mt-0.5">Legal, Real Estate, Healthcare, Finance &amp; Hospitality</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- All Projects Grid (#F3F1EC) -->
    <section class="section-editorial bg-[#F3F1EC] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <article 
            v-for="study in filteredStudies" 
            :key="study.id"
            v-reveal
            class="card-editorial overflow-hidden flex flex-col justify-between group cursor-pointer"
            @click="openModal(study)"
          >
            <div>
              <div class="relative aspect-[16/10] overflow-hidden bg-[#EAE6DF] border-b border-[#E2DED6]">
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
                    <span>Visit Live Site</span>
                    <ExternalLink class="w-3 h-3" />
                  </a>
                  <button class="px-4 py-2 rounded-full bg-[#202020] text-white font-heading font-bold text-[12.5px] flex items-center gap-1.5">
                    <span>Case Dossier</span>
                    <ArrowUpRight class="w-3 h-3 text-[#F08A6E]" />
                  </button>
                </div>
              </div>

              <div class="p-6 space-y-2.5">
                <span class="block font-heading font-bold text-[11.5px] uppercase tracking-[0.1em] text-[#B9452A]">
                  {{ study.industry }}
                </span>
                <h2 class="text-[19px] font-heading font-extrabold text-[#202020] group-hover:text-[#B9452A] transition-colors leading-snug">
                  {{ study.title }}
                </h2>
                <p class="text-[13px] text-[#8A857D] font-medium">{{ study.subtitle }}</p>
                <p class="text-[14px] text-[#666666] leading-[1.6] line-clamp-2">{{ study.description }}</p>

                <div class="p-3 rounded-[12px] bg-[#FAFAF8] border border-[#E2DED6] text-[12.5px] text-[#202020] leading-relaxed">
                  <span class="font-heading font-bold text-[#B9452A] text-[10.5px] uppercase tracking-wider block mb-0.5">Key Deliverable</span>
                  {{ study.deliverable }}
                </div>
              </div>
            </div>

            <div class="px-6 py-3.5 bg-[#FAFAF8] border-t border-[#E2DED6] flex items-center justify-between gap-2 text-[13px]">
              <a 
                :href="study.liveUrl" 
                target="_blank" 
                rel="noopener noreferrer"
                @click.stop
                class="inline-flex items-center gap-1.5 font-medium text-[#666666] hover:text-[#B9452A] transition-colors truncate max-w-[170px]"
              >
                <Globe class="w-3.5 h-3.5 shrink-0" />
                <span class="truncate">{{ study.displayUrl }}</span>
              </a>

              <div class="font-heading font-bold text-[#202020] group-hover:text-[#B9452A] flex items-center gap-1 transition-colors shrink-0">
                <span>View Dossier</span>
                <ArrowRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Dossier Modal -->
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
              <img :src="selectedStudy.image" :alt="selectedStudy.title" class="w-full h-full object-cover object-top" />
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
                <a :href="selectedStudy.liveUrl" target="_blank" rel="noopener noreferrer" class="btn-primary text-[13px] py-2.5 px-5 w-full sm:w-auto shrink-0">
                  <span>Visit Live Website</span>
                  <ExternalLink class="w-3.5 h-3.5" />
                </a>
              </div>

              <div class="space-y-3">
                <div class="p-4 rounded-[14px] bg-white border border-[#E2DED6]">
                  <h4 class="text-[11.5px] font-heading uppercase tracking-wider text-[#B9452A] font-bold mb-1">The Commercial Challenge</h4>
                  <p class="text-[14.5px] text-[#666666] leading-relaxed">{{ selectedStudy.challenge }}</p>
                </div>
                <div class="p-4 rounded-[14px] bg-white border border-[#E2DED6]">
                  <h4 class="text-[11.5px] font-heading uppercase tracking-wider text-[#202020] font-bold mb-1">Engineering &amp; Strategic Solution</h4>
                  <p class="text-[14.5px] text-[#202020] leading-relaxed">{{ selectedStudy.solution }}</p>
                </div>
                <div class="p-4 rounded-[14px] bg-[#F3F1EC] border border-[#E2DED6]">
                  <h4 class="text-[11.5px] font-heading uppercase tracking-wider text-[#B9452A] font-bold mb-1">Vivek Thapar's Guidance &amp; Oversight</h4>
                  <p class="text-[14.5px] text-[#202020] leading-relaxed">{{ selectedStudy.guidance }}</p>
                </div>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-1">
                <span v-for="tag in selectedStudy.tags" :key="tag" class="px-3 py-1 rounded-full text-[12px] bg-white text-[#666666] font-medium border border-[#E2DED6]">
                  {{ tag }}
                </span>
              </div>

              <div class="pt-4 border-t border-[#E2DED6] flex flex-col sm:flex-row items-center justify-between gap-3">
                <a :href="selectedStudy.liveUrl" target="_blank" rel="noopener noreferrer" class="text-[13.5px] font-medium text-[#666666] hover:text-[#B9452A] flex items-center gap-1.5">
                  <Globe class="w-3.5 h-3.5" />
                  <span>{{ selectedStudy.displayUrl }}</span>
                </a>
                <router-link to="/contact" @click="closeModal" class="btn-primary text-[13px] py-2.5 px-5 w-full sm:w-auto">
                  <span>Discuss Your Project</span>
                  <ArrowRight class="w-3.5 h-3.5" />
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Client Verification Strip -->
    <ClientsLogoWall />

  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { ExternalLink, Globe, ArrowRight, ArrowUpRight, X } from 'lucide-vue-next'
import ClientsLogoWall from '@/components/ClientsLogoWall.vue'
import { projects, projectCategories } from '@/data/projects.js'

const activeFilter = ref('all')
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
  if (activeFilter.value === 'all') return projects
  return projects.filter(s => s.category === activeFilter.value)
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
  from { transform: scale(0.96); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>
