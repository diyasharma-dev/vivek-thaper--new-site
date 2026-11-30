<template>
  <footer class="bg-[#202020] text-[#F4F1EC] pt-16 sm:pt-20 pb-10 relative overflow-hidden">
    <div class="wrap-editorial">
      
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
        
        <!-- Left: Brand & Essence (5 cols) -->
        <div class="md:col-span-5 space-y-4">
          <router-link to="/" class="inline-block font-heading font-extrabold text-[24px] tracking-[-0.03em] text-white">
            Vivek Thapar<span class="text-[#E65C3A]">.</span>
          </router-link>

          <p class="text-[15px] text-[#CFCAC2] leading-relaxed max-w-sm">
            Building businesses. Exploring the world. Staying connected.
          </p>
          <p class="text-[14px] text-[#9E978B]">
            Forest Hills, Queens, New York City.
          </p>

          <div class="pt-2 flex flex-wrap items-center gap-4 text-[13.5px] text-[#CFCAC2]">
            <a href="tel:+17182074446" class="hover:text-white transition-colors">(718) 207-4446</a>
            <span class="text-white/25">·</span>
            <a href="mailto:vivek@mirchmedia.com" class="text-[#F08A6E] hover:underline">vivek@mirchmedia.com</a>
          </div>
        </div>

        <!-- Middle: Pages (3 cols) -->
        <div class="md:col-span-3 space-y-3">
          <h4 class="text-[12px] font-heading font-bold uppercase tracking-[0.14em] text-[#9E978B]">Explore</h4>
          <ul class="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-[14.5px] text-[#CFCAC2]">
            <li><router-link to="/#story" class="hover:text-white transition-colors">My Story</router-link></li>
            <li><router-link to="/about" class="hover:text-white transition-colors">About Vivek</router-link></li>
            <li><router-link to="/services" class="hover:text-white transition-colors">What I Do</router-link></li>
            <li><router-link to="/portfolio" class="hover:text-white transition-colors">Projects</router-link></li>
            <li><router-link to="/community" class="hover:text-white transition-colors">Beyond Business</router-link></li>
            <li><router-link to="/speaking" class="hover:text-white transition-colors">Speaking</router-link></li>
            <li><router-link to="/blog" class="hover:text-white transition-colors">Journal</router-link></li>
            <li><router-link to="/contact" class="hover:text-white transition-colors">Connect</router-link></li>
          </ul>
        </div>

        <!-- Right: 2x2 Social Grid matching reference .f-social (4 cols) -->
        <div class="md:col-span-4 space-y-3">
          <h4 class="text-[12px] font-heading font-bold uppercase tracking-[0.14em] text-[#9E978B]">Follow Along</h4>
          <div class="grid grid-cols-2 gap-4 pt-1">
            <a 
              href="https://www.linkedin.com/in/vivekthapar" 
              target="_blank" 
              rel="noopener noreferrer"
              class="group block p-3.5 rounded-[14px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
            >
              <span class="block font-heading font-bold text-[15px] text-white group-hover:text-[#F08A6E] transition-colors">LinkedIn</span>
              <span class="block text-[12.5px] text-[#9E978B] mt-0.5">Professional profile</span>
            </a>

            <a 
              href="https://www.instagram.com/mirchi814/" 
              target="_blank" 
              rel="noopener noreferrer"
              class="group block p-3.5 rounded-[14px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
            >
              <span class="block font-heading font-bold text-[15px] text-white group-hover:text-[#F08A6E] transition-colors">Instagram</span>
              <span class="block text-[12.5px] text-[#9E978B] mt-0.5">Personal profile</span>
            </a>

            <a 
              href="https://www.instagram.com/yomirchi/" 
              target="_blank" 
              rel="noopener noreferrer"
              class="group block p-3.5 rounded-[14px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
            >
              <span class="block font-heading font-bold text-[15px] text-white group-hover:text-[#F08A6E] transition-colors">YoMirchi</span>
              <span class="block text-[12.5px] text-[#9E978B] mt-0.5">Instagram</span>
            </a>

            <a 
              href="https://www.instagram.com/keepitmirchi/" 
              target="_blank" 
              rel="noopener noreferrer"
              class="group block p-3.5 rounded-[14px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
            >
              <span class="block font-heading font-bold text-[15px] text-white group-hover:text-[#F08A6E] transition-colors">KeepItMirchi</span>
              <span class="block text-[12.5px] text-[#9E978B] mt-0.5">Instagram</span>
            </a>
          </div>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div class="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#9E978B]">
        <div>
          &copy; {{ new Date().getFullYear() }} Vivek Thapar. All Rights Reserved.
        </div>
        <button 
          @click="scrollToTop"
          class="inline-flex items-center gap-1.5 text-[#CFCAC2] hover:text-white transition-colors cursor-pointer font-medium"
        >
          <span>Back to top</span>
          <span aria-hidden="true">↑</span>
        </button>
      </div>

    </div>
  </footer>
</template>

<script setup>
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
