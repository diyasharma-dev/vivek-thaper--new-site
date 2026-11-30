<template>
  <div class="bg-[#FAFAF8]">
    
    <!-- Hero (#FAFAF8) -->
    <section class="pt-[116px] pb-16 sm:pb-20 bg-[#FAFAF8] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span class="eyebrow justify-center lg:justify-start">Keynotes, Firesides &amp; Masterclasses</span>
            <h1 class="font-heading font-extrabold text-[clamp(36px,4.8vw,60px)] leading-[1.1] tracking-[-0.03em] text-[#202020]">
              Keynote Addresses, Fireside Chats &amp; <span class="text-[#B9452A]">Masterclasses.</span>
            </h1>
            <p class="text-[16.5px] sm:text-[18px] leading-[1.65] text-[#666666] max-w-2xl mx-auto lg:mx-0">
              Actionable perspectives on project management, digital marketing, building an enduring NYC agency, and civic leadership delivered to corporate conventions and collegiate audiences.
            </p>
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Keynote Speaker</span>
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Digital Strategy</span>
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Collegiate Mentorship</span>
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Available Nationwide</span>
            </div>
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <router-link to="/contact" class="btn-primary">
                <span>Inquire for Speaking Dates</span>
                <ArrowRight class="w-4 h-4 shrink-0" />
              </router-link>
              <a href="#keynotes" class="btn-ghost">
                <span>View Keynote Topics</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="card-editorial p-3 sm:p-4">
              <div class="rounded-[14px] overflow-hidden aspect-[4/5] bg-[#EAE6DF]">
                <img src="/media/vivek-thapar-keynote.webp" alt="Vivek Thapar Keynote Speaker on Stage" class="w-full h-full object-cover object-top" loading="eager" />
              </div>
              <div class="pt-3.5 px-1">
                <p class="font-heading font-extrabold text-[15px] text-[#202020]">Vivek Thapar</p>
                <p class="text-[12.5px] text-[#666666] mt-0.5">Keynote Speaker · Agency CEO · Mentor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Speaker Philosophy (#F3F1EC) -->
    <section class="section-editorial bg-[#F3F1EC] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-5">
            <div class="card-editorial p-3 sm:p-4">
              <div class="rounded-[14px] overflow-hidden aspect-[4/5] bg-[#EAE6DF]">
                <img src="/media/vivek-thapar-awards.webp" alt="Vivek Thapar presenting on stage" class="w-full h-full object-cover object-top" loading="lazy" />
              </div>
              <div class="pt-3.5 px-1 flex items-center justify-between text-[12.5px] text-[#666666]">
                <span class="font-heading font-bold text-[#202020]">Live Stage Keynote</span>
                <span>Available Worldwide</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <span class="eyebrow">Speaker Philosophy</span>
              <h2 class="section-title">Why Event Organizers Partner with Vivek.</h2>
            </div>

            <p class="text-[16px] text-[#666666] leading-[1.7]">
              Vivek doesn't deliver generic motivational clichés. Having spent 20+ years building real digital infrastructure, scaling client revenue, and weathering economic cycles in New York City, his sessions are grounded in clarity, actionable frameworks, and unfiltered entrepreneurial candor.
            </p>

            <div class="space-y-4">
              <div class="card-editorial p-5 flex items-start gap-3.5">
                <CheckCircle2 class="w-5 h-5 text-[#B9452A] shrink-0 mt-0.5" />
                <div>
                  <h3 class="text-[16px] font-heading font-extrabold text-[#202020]">Pragmatic Blueprints, Not Theory</h3>
                  <p class="text-[14px] text-[#666666] mt-1 leading-relaxed">Every attendee leaves with concrete architectural and acquisition blueprints they can execute immediately.</p>
                </div>
              </div>

              <div class="card-editorial p-5 flex items-start gap-3.5">
                <CheckCircle2 class="w-5 h-5 text-[#B9452A] shrink-0 mt-0.5" />
                <div>
                  <h3 class="text-[16px] font-heading font-extrabold text-[#202020]">Interactive Q&amp;A &amp; Live Site Audits</h3>
                  <p class="text-[14px] text-[#666666] mt-1 leading-relaxed">Vivek frequently audits audience businesses live on screen, diagnosing conversion leaks and search bottlenecks in real time.</p>
                </div>
              </div>

              <div class="card-editorial p-5 flex items-start gap-3.5">
                <CheckCircle2 class="w-5 h-5 text-[#B9452A] shrink-0 mt-0.5" />
                <div>
                  <h3 class="text-[16px] font-heading font-extrabold text-[#202020]">Diverse Engagement Formats</h3>
                  <p class="text-[14px] text-[#666666] mt-1 leading-relaxed">Keynotes (45–60 min), Executive Fireside Chats, Half-Day Workshops, and High-Impact Panel Moderation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Presentation Topics (#FAFAF8) -->
    <section id="keynotes" class="section-editorial bg-[#FAFAF8]">
      <div class="wrap-editorial">
        <div class="max-w-[680px] space-y-4 mb-12">
          <span class="eyebrow">Signature Keynotes</span>
          <h2 class="section-title">Presentation Topics.</h2>
          <p class="text-[16px] text-[#666666]">
            Real-world topics grounded in 20+ years of digital marketing, project management, and agency growth in NYC.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
          <article v-for="t in keynoteTopics" :key="t.title" class="card-editorial p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div class="space-y-3">
              <span class="text-[12px] font-heading font-bold text-[#B9452A] uppercase tracking-[0.12em]">{{ t.track }}</span>
              <h3 class="text-[21px] font-heading font-extrabold text-[#202020] leading-snug">{{ t.title }}</h3>
              <p class="text-[15px] text-[#666666] leading-[1.65]">{{ t.synopsis }}</p>
            </div>

            <div class="pt-5 border-t border-[#E2DED6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span class="text-[11px] font-heading uppercase tracking-wider text-[#8A857D] font-bold block">Target Audience</span>
                <span class="text-[13.5px] text-[#202020] font-semibold">{{ t.audience }}</span>
              </div>
              <router-link to="/contact" class="btn-primary text-[13px] py-2.5 px-5 w-full sm:w-auto">
                <span>Book Topic</span>
                <ArrowRight class="w-3.5 h-3.5 shrink-0" />
              </router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { CheckCircle2, ArrowRight } from 'lucide-vue-next'

const keynoteTopics = [
  {
    track: 'KEYNOTE · DIGITAL ACQUISITION',
    title: 'Digital Marketing Strategy & Local Search Supremacy',
    synopsis: 'How NYC businesses capture market share through high-intent Google Maps rankings, consumer behavior psychology, and conversion funnels.',
    audience: 'Business Owners, CMOs, Agency Leaders'
  },
  {
    track: 'KEYNOTE · PROJECT MANAGEMENT',
    title: 'Picking The Perfect Project Manager: Execution Over Theory',
    synopsis: 'Why great ideas fail without relentless logic planning, if-this-then-that dependency flowcharting, and an obsessive commitment to delivery.',
    audience: 'Product Directors, Project Managers, Startup Teams'
  },
  {
    track: 'KEYNOTE · AGENCY ENTREPRENEURSHIP',
    title: '20 Years of Mirch Media: Building an Enduring Agency',
    synopsis: 'Starting with a laptop in Forest Hills, Queens, to building an enduring digital agency. Lessons on direct accountability and client retention.',
    audience: 'Entrepreneurs, Agency Owners, Business Students'
  },
  {
    track: 'KEYNOTE · CIVIC LEADERSHIP',
    title: 'Civic Leadership & Heritage: Making a Life by What You Give',
    synopsis: '“You make a living by what you get. You make a life by what you give.” How business leaders can champion urban parks, neighborhoods, and mentorship.',
    audience: 'Civic Leaders, University Summits, Cultural Groups'
  }
]
</script>
