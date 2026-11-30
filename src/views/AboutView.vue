<template>
  <div class="bg-[#FAFAF8]">
    
    <!-- Hero (#top) -->
    <section id="top" class="pt-[116px] pb-16 sm:pb-24 bg-[#FAFAF8] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          <!-- Left Column (7 cols) -->
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span class="eyebrow justify-center lg:justify-start">Executive Profile &amp; Biography · Queens, NYC</span>

            <h1 class="font-heading font-extrabold text-[clamp(36px,4.8vw,62px)] leading-[1.1] tracking-[-0.03em] text-[#202020]">
              Twenty years building digital businesses, directing strategy, and leading teams in <span class="text-[#B9452A]">New York City.</span>
            </h1>

            <p class="text-[16.5px] sm:text-[18px] leading-[1.65] text-[#666666] max-w-2xl mx-auto lg:mx-0">
              Founder &amp; CEO of Mirch Media, natural project manager, serial entrepreneur, and civic champion based in Forest Hills, Queens.
            </p>

            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Est. 2006 in Queens</span>
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">20+ Years Field Experience</span>
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Direct Founder Oversight</span>
            </div>

            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <router-link to="/portfolio" class="btn-primary">
                <span>View Commercial Client Work</span>
                <ArrowRight class="w-4 h-4 shrink-0" />
              </router-link>
              <router-link to="/contact" class="btn-ghost">
                <span>Connect Directly</span>
              </router-link>
            </div>
          </div>

          <!-- Right Column (5 cols): 16:9 Video Preview Card (Matches reference /about) -->
          <div class="lg:col-span-5">
            <div class="card-editorial p-3 sm:p-4">
              <div class="relative rounded-[14px] overflow-hidden aspect-video bg-black">
                <video 
                  ref="aboutVideo"
                  src="/media/vivek-intro-video.mp4" 
                  autoplay
                  muted
                  loop
                  playsinline
                  preload="metadata"
                  class="w-full h-full object-contain bg-black"
                ></video>
              </div>

              <div class="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
                <div class="flex items-center gap-2">
                  <button 
                    @click="openTheatre"
                    class="px-4 py-2 rounded-full bg-[#202020] hover:bg-[#B9452A] text-white font-heading font-bold text-[12.5px] flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Play class="w-3.5 h-3.5 fill-current" />
                    <span>Watch Intro</span>
                  </button>
                  <button 
                    @click="togglePreview"
                    class="px-3.5 py-2 rounded-full bg-[#F3F1EC] hover:bg-[#EAE6DF] border border-[#E2DED6] text-[#202020] font-heading font-bold text-[12.5px] transition-colors cursor-pointer"
                  >
                    {{ isPlaying ? 'Pause preview' : 'Play preview' }}
                  </button>
                </div>
              </div>

              <div class="mt-3.5 pt-3 border-t border-[#E2DED6]">
                <p class="font-heading font-extrabold text-[15px] text-[#202020]">Vivek Thapar</p>
                <p class="text-[12.5px] text-[#666666] mt-0.5">Founder &amp; Principal Consultant · Mirch Media (Est. 2006)</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- The Queens Foundation (#F3F1EC) -->
    <section id="queens-foundation" class="section-editorial bg-[#F3F1EC] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <!-- Portrait (5 cols) -->
          <div class="lg:col-span-5 lg:sticky lg:top-28 order-2 lg:order-1">
            <div class="card-editorial p-3 sm:p-4">
              <div class="rounded-[14px] overflow-hidden aspect-[4/5] bg-[#EAE6DF]">
                <img 
                  src="/media/vivek-thapar-wbs.webp" 
                  alt="Vivek Thapar at World Blockchain Summit"
                  class="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div class="pt-3.5 px-1">
                <h3 class="text-[16px] font-heading font-extrabold text-[#202020]">Vivek Thapar</h3>
                <p class="text-[13px] text-[#B9452A] font-semibold mt-0.5">Technology Leadership &amp; Innovation · NYC</p>
              </div>
            </div>
          </div>

          <!-- Editorial Bio (7 cols) -->
          <div class="lg:col-span-7 space-y-6 text-[16px] leading-[1.7] text-[#666666] order-1 lg:order-2">
            <div class="space-y-3">
              <span class="eyebrow">The Queens Foundation</span>
              <h2 class="section-title">From a Solo Freelancer in Forest Hills to an Enduring Agency Leader.</h2>
            </div>

            <p>
              In 2006, Vivek Thapar founded <strong class="text-[#202020] font-semibold">Mirch Media</strong> in Queens, New York, armed with a laptop, an internet connection, and a conviction that businesses deserved an agency that prioritized genuine execution over inflated promises.
            </p>

            <p>
              What began as a hands-on operation engineering responsive websites for local New York legal practices and medical offices has grown over two decades into an enduring full-service digital agency. Throughout this journey, Vivek has directly managed technical deliverables across personal injury law, commercial real estate, multi-location healthcare systems, and hospitality brands.
            </p>

            <!-- Pull Quote with 2px solid #E65C3A border -->
            <blockquote class="my-6 pl-5 py-2 border-l-2 border-[#E65C3A] text-[18px] sm:text-[20px] font-heading font-semibold text-[#202020] leading-[1.5]">
              “We don't just do marketing; we have built and managed the actual businesses that marketing needs to support.”
              <footer class="block text-[13px] font-sans font-semibold text-[#B9452A] mt-2 not-italic">
                — Vivek Thapar, Founder &amp; CEO
              </footer>
            </blockquote>

            <p>
              As a serial entrepreneur with firsthand experience founding, capitalizing, and operating companies, Vivek looks at technical and marketing problems through an owner's lens. He understands payroll, predictable cash flow, and the importance of digital infrastructure that consistently turns visitors into clients.
            </p>

            <div class="pt-3 grid grid-cols-3 gap-4">
              <div class="p-4 rounded-[14px] bg-white border border-[#E2DED6]">
                <div class="text-xl sm:text-2xl font-heading font-extrabold text-[#202020]">2006</div>
                <div class="text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#666666] mt-0.5">Est. in Queens</div>
              </div>
              <div class="p-4 rounded-[14px] bg-white border border-[#E2DED6]">
                <div class="text-xl sm:text-2xl font-heading font-extrabold text-[#202020]">20+ Yrs</div>
                <div class="text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#666666] mt-0.5">Project Mgmt</div>
              </div>
              <div class="p-4 rounded-[14px] bg-white border border-[#E2DED6]">
                <div class="text-xl sm:text-2xl font-heading font-extrabold text-[#B9452A]">Direct</div>
                <div class="text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#666666] mt-0.5">Oversight</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Original Framework (#FAFAF8) -->
    <section id="methodology" class="section-editorial bg-[#FAFAF8] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="max-w-[700px] space-y-4 mb-12">
          <span class="eyebrow">Original Framework</span>
          <h2 class="section-title">The Three Pillars of Vivek's Methodology.</h2>
          <p class="text-[16.5px] text-[#666666] leading-[1.65]">
            Drawn from Vivek's philosophy on uniting business intuition, technical precision, and customer psychology.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <article class="card-editorial p-7 sm:p-8 flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <span class="font-heading font-extrabold text-[14px] text-[#B9452A]">01</span>
              <h3 class="font-heading font-extrabold text-[22px] text-[#202020]">Strategy</h3>
              <blockquote class="text-[14.5px] font-medium text-[#B9452A] pl-3.5 border-l-2 border-[#E65C3A]">
                “If you can't feel your product you cannot become your product.”
              </blockquote>
              <p class="text-[15px] text-[#666666] leading-[1.65]">
                Vivek works closely alongside business owners to deeply understand their unit economics, audience motivations, and competitive moats before writing a single line of code.
              </p>
            </div>
            <div class="pt-4 border-t border-[#E2DED6] text-[12px] font-heading font-bold uppercase tracking-wider text-[#666666]">
              Market Alignment &amp; Economics
            </div>
          </article>

          <article class="card-editorial p-7 sm:p-8 flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <span class="font-heading font-extrabold text-[14px] text-[#B9452A]">02</span>
              <h3 class="font-heading font-extrabold text-[22px] text-[#202020]">Development</h3>
              <blockquote class="text-[14.5px] font-medium text-[#B9452A] pl-3.5 border-l-2 border-[#E65C3A]">
                “If this then that.”
              </blockquote>
              <p class="text-[15px] text-[#666666] leading-[1.65]">
                Mapping out every single condition of a product or service. Applying strict conditional logic to software architecture and automating repetitive workflows creates scalable platforms.
              </p>
            </div>
            <div class="pt-4 border-t border-[#E2DED6] text-[12px] font-heading font-bold uppercase tracking-wider text-[#666666]">
              Logic Architecture &amp; Automation
            </div>
          </article>

          <article class="card-editorial p-7 sm:p-8 flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <span class="font-heading font-extrabold text-[14px] text-[#B9452A]">03</span>
              <h3 class="font-heading font-extrabold text-[22px] text-[#202020]">Marketing</h3>
              <blockquote class="text-[14.5px] font-medium text-[#B9452A] pl-3.5 border-l-2 border-[#E65C3A]">
                “The art of persuasion &amp; consumer behavior.”
              </blockquote>
              <p class="text-[15px] text-[#666666] leading-[1.65]">
                Understanding human psychology and friction points is the motive. Clear, high-intent user journeys and targeted search visibility turn visitors into long-term clients.
              </p>
            </div>
            <div class="pt-4 border-t border-[#E2DED6] text-[12px] font-heading font-bold uppercase tracking-wider text-[#666666]">
              Conversion &amp; Psychology
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Guiding Standards (#F3F1EC) -->
    <section id="values" class="section-editorial bg-[#F3F1EC] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-5 space-y-5">
            <span class="eyebrow">Guiding Standards</span>
            <h2 class="section-title">Values That Drive Every Engagement.</h2>
            <p class="text-[15.5px] text-[#666666] leading-[1.65]">
              The core operating principles that have anchored Mirch Media and Vivek's partnerships for twenty years in New York City.
            </p>
            <div class="pt-2">
              <router-link to="/contact" class="btn-primary">
                <span>Start a Project Discussion</span>
                <ArrowRight class="w-4 h-4 shrink-0" />
              </router-link>
            </div>
          </div>

          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div class="card-editorial p-6 space-y-2">
              <h3 class="text-[18px] font-heading font-extrabold text-[#202020]">Growth</h3>
              <p class="text-[14.5px] text-[#666666] leading-[1.65]">
                Every technical and strategic decision must move the needle for your business. If it doesn't support measurable progress, we don't build it.
              </p>
            </div>

            <div class="card-editorial p-6 space-y-2">
              <h3 class="text-[18px] font-heading font-extrabold text-[#202020]">Innovation</h3>
              <p class="text-[14.5px] text-[#666666] leading-[1.65]">
                The digital ecosystem shifts continuously. We engineer modern code so your platforms remain fast, secure, and adaptable for years.
              </p>
            </div>

            <div class="card-editorial p-6 space-y-2">
              <h3 class="text-[18px] font-heading font-extrabold text-[#202020]">Collaboration</h3>
              <p class="text-[14.5px] text-[#666666] leading-[1.65]">
                Your goals are our goals. We operate as a dedicated extension of your leadership team, offering direct transparency at every step.
              </p>
            </div>

            <div class="card-editorial p-6 space-y-2">
              <h3 class="text-[18px] font-heading font-extrabold text-[#202020]">Excellence</h3>
              <p class="text-[14.5px] text-[#666666] leading-[1.65]">
                We do not ship cut-corner work. Every line of code, design component, and marketing funnel is vetted to executive standards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Engagement Standard (#1B1A18 Dark Band) -->
    <section id="engagement" class="section-editorial bg-[#1B1A18] text-[#F4F1EC]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-7 space-y-5">
            <span class="eyebrow eyebrow-dark">Engagement Standard</span>
            <h2 class="section-title !text-[#F4F1EC]">
              Direct Founder Oversight. Zero Junior Agency Handoff.
            </h2>
            <p class="text-[16px] text-[#CFCAC2] leading-[1.7]">
              Unlike traditional agencies where senior executives pitch you and immediately delegate your project to junior coordinators or overseas subcontractors, Vivek Thapar personally directs every engagement.
            </p>
            <p class="text-[16px] text-[#B8B2A8] leading-[1.7]">
              Vivek architects your logic diagrams, reviews every milestone, and collaborates directly with his senior developers, designers, and copywriters at Mirch Media to ensure on-time delivery.
            </p>

            <div class="pt-3 flex flex-wrap items-center gap-3.5">
              <router-link to="/contact" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E65C3A] hover:bg-[#B9452A] text-white font-heading font-bold text-[15px] transition-colors">
                <span>Connect With Vivek</span>
                <ArrowRight class="w-4 h-4 shrink-0" />
              </router-link>
              <a href="tel:+17182074446" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:bg-white hover:text-[#202020] text-[#F4F1EC] font-heading font-bold text-[15px] transition-colors">
                Call (718) 207-4446
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="rounded-[18px] overflow-hidden border border-white/15 aspect-[4/3] bg-[#202020]">
              <img 
                src="/media/vivek-thapar-strategy.webp" 
                alt="Vivek Thapar Strategy Session"
                class="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowRight, Play } from 'lucide-vue-next'

const emit = defineEmits(['open-video'])
const aboutVideo = ref(null)
const isPlaying = ref(true)

const togglePreview = () => {
  if (!aboutVideo.value) return
  if (aboutVideo.value.paused) {
    aboutVideo.value.play()
    isPlaying.value = true
  } else {
    aboutVideo.value.pause()
    isPlaying.value = false
  }
}

const openTheatre = () => {
  if (aboutVideo.value) {
    aboutVideo.value.pause()
    isPlaying.value = false
  }
  emit('open-video')
}
</script>
