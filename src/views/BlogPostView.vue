<template>
  <div class="pt-[116px] pb-20 bg-[#FAFAF8]">
    <div class="max-w-4xl mx-auto px-5 sm:px-6">
      
      <div class="mb-7">
        <router-link 
          to="/blog"
          class="inline-flex items-center gap-2 text-[13.5px] font-heading font-bold text-[#666666] hover:text-[#B9452A] transition-colors group"
        >
          <ArrowLeft class="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Essays</span>
        </router-link>
      </div>

      <div v-if="!post" class="card-editorial text-center py-20 p-8">
        <h1 class="text-2xl font-heading font-extrabold text-[#202020]">Essay Not Found</h1>
        <p class="text-[14.5px] text-[#666666] mt-2">The requested essay could not be found.</p>
        <router-link to="/blog" class="mt-5 btn-primary text-[13.5px]">
          Return to Essays
        </router-link>
      </div>

      <article v-else class="card-editorial p-6 sm:p-10 md:p-12 space-y-7">
        
        <header class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <span class="px-3.5 py-1 rounded-full text-[11px] font-heading uppercase tracking-wider bg-[#F3F1EC] text-[#B9452A] font-bold border border-[#E2DED6]">
              {{ post.category }}
            </span>
            <span class="text-[12.5px] font-heading font-bold text-[#8A857D]">{{ post.readTime }}</span>
          </div>

          <h1 class="font-heading font-extrabold text-[clamp(28px,4vw,44px)] leading-[1.15] tracking-[-0.025em] text-[#202020]">
            {{ post.title }}
          </h1>

          <div class="flex items-center gap-3.5 pt-3 pb-4 border-b border-[#E2DED6]">
            <div class="w-11 h-11 rounded-full overflow-hidden border border-[#E2DED6] bg-[#EAE6DF] shrink-0">
              <img src="/media/vivek-thapar-ceo.webp" alt="Vivek Thapar" class="w-full h-full object-cover object-top" />
            </div>
            <div class="min-w-0">
              <p class="text-[14px] font-heading font-bold text-[#202020]">{{ post.author }}</p>
              <p class="text-[12.5px] text-[#B9452A] font-medium">{{ post.date }} · Founder &amp; CEO, Mirch Media</p>
            </div>
          </div>
        </header>

        <div class="rounded-[16px] overflow-hidden aspect-[16/10] sm:aspect-[2/1] max-h-[440px] border border-[#E2DED6] bg-[#EAE6DF]">
          <img :src="post.image" :alt="post.title" class="w-full h-full object-cover object-center" />
        </div>

        <div 
          class="prose max-w-none text-[#202020] text-[15.5px] sm:text-[16.5px] leading-[1.75] space-y-5 font-sans break-words [&>h2]:text-xl sm:[&>h2]:text-2xl [&>h2]:font-heading [&>h2]:font-extrabold [&>h2]:text-[#202020] [&>h2]:mt-8 [&>blockquote]:p-5 [&>blockquote]:rounded-r-[14px] [&>blockquote]:bg-[#F3F1EC] [&>blockquote]:border-l-2 [&>blockquote]:border-[#E65C3A] [&>blockquote]:font-heading [&>blockquote]:font-semibold [&>blockquote]:text-[#202020] [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:space-y-2"
          v-html="post.content"
        ></div>

        <div class="pt-6 border-t border-[#E2DED6] flex flex-wrap items-center gap-2">
          <span class="text-[12px] font-heading uppercase tracking-wider text-[#8A857D] font-bold">Topics:</span>
          <span 
            v-for="tag in post.tags" 
            :key="tag"
            class="px-3 py-1 rounded-full text-[12px] bg-[#F3F1EC] text-[#202020] font-medium border border-[#E2DED6]"
          >
            #{{ tag }}
          </span>
        </div>

        <div class="p-6 sm:p-8 rounded-[18px] bg-[#F3F1EC] border border-[#E2DED6] flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <div class="w-20 h-20 rounded-[16px] overflow-hidden border border-[#E2DED6] bg-[#EAE6DF] shrink-0">
            <img src="/media/vivek-thapar-ceo.webp" alt="Vivek Thapar" class="w-full h-full object-cover object-top" />
          </div>
          <div class="space-y-2">
            <h3 class="text-[18px] font-heading font-extrabold text-[#202020]">About Vivek Thapar</h3>
            <p class="text-[14.5px] text-[#666666] leading-[1.65]">
              Serial entrepreneur, growth strategist, and Founder &amp; CEO of Mirch Media in Queens, NYC. With 20+ years in technology and digital marketing, Vivek leads custom web engineering, search visibility, and civic initiatives across New York City.
            </p>
            <div class="pt-1">
              <router-link to="/contact" class="inline-flex items-center gap-1.5 text-[14px] font-heading font-bold text-[#B9452A] hover:text-[#202020] transition-colors">
                <span>Connect With Vivek</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </router-link>
            </div>
          </div>
        </div>

      </article>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { blogPosts } from '@/data/blogPosts.js'

const route = useRoute()
const post = computed(() => {
  return blogPosts.find(p => p.slug === route.params.slug)
})
</script>
