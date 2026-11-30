<template>
  <div class="bg-[#FAFAF8]">
    
    <!-- Hero (#FAFAF8) -->
    <section class="pt-[116px] pb-16 sm:pb-20 bg-[#FAFAF8] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span class="eyebrow justify-center lg:justify-start">Journal &amp; Technical Perspectives · 2006 – Present</span>
            <h1 class="font-heading font-extrabold text-[clamp(36px,4.8vw,60px)] leading-[1.1] tracking-[-0.03em] text-[#202020]">
              Essays on Engineering, <span class="text-[#B9452A]">Search &amp; Leadership.</span>
            </h1>
            <p class="text-[16.5px] sm:text-[18px] leading-[1.65] text-[#666666] max-w-2xl mx-auto lg:mx-0">
              Perspectives on search engine mastery, high-performance web systems, executive discipline, and 20+ years of digital craftsmanship.
            </p>

            <!-- Search Input -->
            <div class="pt-1 max-w-xl mx-auto lg:mx-0">
              <div class="relative w-full">
                <Search class="w-4 h-4 text-[#8A857D] absolute left-4 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  v-model="searchQuery"
                  placeholder="Search essays by keyword, topic, or technology..."
                  class="form-input-field pl-11 rounded-full bg-white"
                />
              </div>
            </div>

            <!-- Category Pills -->
            <div class="flex overflow-x-auto py-1 scrollbar-none sm:flex-wrap items-center justify-center lg:justify-start gap-2">
              <button
                v-for="cat in categories"
                :key="cat"
                @click="selectedCategory = cat"
                :class="[
                  'px-4 py-2 rounded-full text-[13px] font-heading font-bold transition-all cursor-pointer whitespace-nowrap shrink-0',
                  selectedCategory === cat 
                    ? 'bg-[#202020] text-white' 
                    : 'bg-white text-[#202020] border border-[#E2DED6] hover:border-[#202020]'
                ]"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="card-editorial p-3 sm:p-4">
              <div class="rounded-[14px] overflow-hidden aspect-[4/3] bg-[#EAE6DF]">
                <img src="/media/work-ideas.webp" alt="Strategic Ideas and Thought Leadership - Vivek Thapar" class="w-full h-full object-cover object-center" loading="eager" />
              </div>
              <div class="pt-3.5 px-1">
                <p class="font-heading font-extrabold text-[15px] text-[#202020]">Original Insights &amp; Search Mastery</p>
                <p class="text-[12.5px] text-[#666666] mt-0.5">Vivek Thapar · 20+ Years Agency Archives</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Articles Grid (#F3F1EC) -->
    <section class="section-editorial bg-[#F3F1EC]">
      <div class="wrap-editorial">
        <div v-if="filteredPosts.length === 0" class="card-editorial text-center py-16 p-8">
          <h3 class="text-xl font-heading font-extrabold text-[#202020]">No Essays Found</h3>
          <p class="text-[14.5px] text-[#666666] mt-1">No articles matched your search query. Try broadening your terms.</p>
          <button @click="resetFilters" class="mt-5 btn-ghost text-[13.5px]">
            Clear Filters
          </button>
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <article 
            v-for="post in filteredPosts" 
            :key="post.slug"
            class="card-editorial overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <router-link :to="`/blog/${post.slug}`" class="block relative aspect-[16/10] overflow-hidden bg-[#EAE6DF] border-b border-[#E2DED6]">
                <img 
                  :src="post.image" 
                  :alt="post.title"
                  class="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
                  loading="lazy"
                />
                <div class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#FAFAF8]/95 border border-[#E2DED6] text-[11px] font-heading uppercase tracking-wider text-[#B9452A] font-bold">
                  {{ post.category }}
                </div>
              </router-link>

              <div class="p-6 space-y-3">
                <div class="flex items-center gap-2 text-[12px] font-heading font-bold text-[#8A857D]">
                  <span class="text-[#B9452A]">{{ post.date }}</span>
                  <span>·</span>
                  <span>{{ post.readTime }}</span>
                </div>

                <h2 class="text-[20px] font-heading font-extrabold text-[#202020] group-hover:text-[#B9452A] transition-colors leading-snug">
                  <router-link :to="`/blog/${post.slug}`">
                    {{ post.title }}
                  </router-link>
                </h2>

                <p class="text-[14.5px] text-[#666666] leading-[1.6] line-clamp-3">
                  {{ post.excerpt }}
                </p>
              </div>
            </div>

            <div class="px-6 py-4 bg-[#FAFAF8] border-t border-[#E2DED6] flex items-center justify-between text-[13px]">
              <span class="text-[#666666] font-medium">By {{ post.author }}</span>
              <router-link 
                :to="`/blog/${post.slug}`" 
                class="inline-flex items-center gap-1 font-heading font-bold text-[#B9452A] hover:text-[#202020] transition-colors"
              >
                <span>Read Essay</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search, ArrowRight } from 'lucide-vue-next'
import { blogPosts } from '@/data/blogPosts.js'

const searchQuery = ref('')
const selectedCategory = ref('All')

const categories = ['All', 'Development', 'Leadership', 'Strategy', 'SEO', 'Philosophy', 'Lifestyle']

const filteredPosts = computed(() => {
  return blogPosts.filter(post => {
    const matchesCategory = selectedCategory.value === 'All' || post.category === selectedCategory.value
    const matchesSearch = searchQuery.value === '' || 
      post.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.value.toLowerCase()))
    
    return matchesCategory && matchesSearch
  })
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'All'
}
</script>
