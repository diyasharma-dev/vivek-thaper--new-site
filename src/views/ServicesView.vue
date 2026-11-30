<template>
  <div class="bg-[#FAFAF8]">
    
    <!-- Hero (#FAFAF8) -->
    <section class="pt-[116px] pb-16 sm:pb-20 bg-[#FAFAF8] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span class="eyebrow justify-center lg:justify-start">Core Capabilities &amp; Architecture · NYC</span>
            <h1 class="font-heading font-extrabold text-[clamp(36px,4.8vw,60px)] leading-[1.1] tracking-[-0.03em] text-[#202020]">
              Custom Web Engineering &amp; <span class="text-[#B9452A]">High-Performance Growth.</span>
            </h1>
            <p class="text-[16.5px] sm:text-[18px] leading-[1.65] text-[#666666] max-w-2xl mx-auto lg:mx-0">
              From custom reactive web applications and local Google Maps 3-Pack authority to targeted advertising and automated sales routing systems — directed with founder accountability.
            </p>
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Full Code Ownership</span>
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Local Maps 3-Pack</span>
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Targeted Ad Funnels</span>
              <span class="pill-chip text-[12.5px] py-1.5 px-3.5">Sales Flowcharting</span>
            </div>
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <router-link to="/contact" class="btn-primary">
                <span>Schedule Scope Consultation</span>
                <ArrowRight class="w-4 h-4 shrink-0" />
              </router-link>
              <a href="tel:+17182074446" class="btn-ghost">
                <Phone class="w-4 h-4 shrink-0" />
                <span>(718) 207-4446</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="card-editorial p-3 sm:p-4">
              <div class="rounded-[14px] overflow-hidden aspect-[4/3] bg-[#EAE6DF]">
                <img src="/media/web-design-studio.webp" alt="Modern Web Design & Development Studio - Mirch Media NYC" class="w-full h-full object-cover object-center" loading="eager" />
              </div>
              <div class="pt-3.5 px-1">
                <p class="font-heading font-extrabold text-[15px] text-[#202020]">Modern Web Design &amp; Systems Architecture</p>
                <p class="text-[12.5px] text-[#666666] mt-0.5">Forest Hills, Queens &amp; Greater New York City</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Detailed Breakdown (#F3F1EC) -->
    <section class="section-editorial bg-[#F3F1EC] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
          <article 
            v-for="service in serviceDetails" 
            :key="service.title"
            class="card-editorial p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span class="text-[12px] font-heading font-bold text-[#B9452A] uppercase tracking-[0.12em]">{{ service.track }}</span>
                <span class="px-3 py-1 rounded-full bg-[#F3F1EC] border border-[#E2DED6] text-[12px] font-heading font-bold text-[#202020]">
                  {{ service.badge }}
                </span>
              </div>

              <h2 class="text-[22px] sm:text-[25px] font-heading font-extrabold text-[#202020] mb-3 leading-snug">
                {{ service.title }}
              </h2>

              <p class="text-[15px] text-[#666666] leading-[1.65] mb-6">
                {{ service.description }}
              </p>

              <div class="space-y-2.5 border-t border-[#E2DED6] pt-5 mb-6">
                <h3 class="text-[12px] font-heading uppercase tracking-[0.12em] text-[#8A857D] font-bold mb-3">Core Deliverables</h3>
                <div 
                  v-for="d in service.deliverables" 
                  :key="d"
                  class="flex items-start gap-2.5 text-[14.5px] text-[#202020]"
                >
                  <CheckCircle2 class="w-4 h-4 text-[#E65C3A] shrink-0 mt-1" />
                  <span>{{ d }}</span>
                </div>
              </div>
            </div>

            <div class="pt-5 border-t border-[#E2DED6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span class="text-[11px] font-heading text-[#8A857D] uppercase font-bold block">Primary Focus</span>
                <span class="text-[14px] font-heading font-bold text-[#202020]">{{ service.focus }}</span>
              </div>

              <router-link to="/contact" class="btn-ghost text-[13.5px] py-2.5 px-5 w-full sm:w-auto">
                <span>Schedule Discussion</span>
                <ArrowRight class="w-3.5 h-3.5 shrink-0" />
              </router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 4-Stage Engagement Framework (#FAFAF8) -->
    <section class="section-editorial bg-[#FAFAF8] border-b border-[#E2DED6]">
      <div class="wrap-editorial">
        <div class="max-w-[680px] space-y-4 mb-12">
          <span class="eyebrow">Delivery Methodology</span>
          <h2 class="section-title">How Engagements Are Executed.</h2>
          <p class="text-[16px] text-[#666666] leading-[1.65]">
            A disciplined, milestone-based approach ensuring complete transparency and on-time completion.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="card-editorial p-7 space-y-3">
            <span class="font-heading font-extrabold text-[13px] text-[#B9452A] uppercase tracking-wider">Phase 01</span>
            <h3 class="text-[19px] font-heading font-extrabold text-[#202020]">Discovery &amp; Logic Mapping</h3>
            <p class="text-[14.5px] text-[#666666] leading-[1.65]">
              Vivek personally reviews your unit economics, user journeys, and competitive landscape to build an unambiguous architectural scope blueprint.
            </p>
          </div>

          <div class="card-editorial p-7 space-y-3">
            <span class="font-heading font-extrabold text-[13px] text-[#B9452A] uppercase tracking-wider">Phase 02</span>
            <h3 class="text-[19px] font-heading font-extrabold text-[#202020]">Rapid Architectural Sprints</h3>
            <p class="text-[14.5px] text-[#666666] leading-[1.65]">
              Dedicated senior engineers build custom reactive user interfaces, clean database schemas, and API webhooks without bloated plugins.
            </p>
          </div>

          <div class="card-editorial p-7 space-y-3">
            <span class="font-heading font-extrabold text-[13px] text-[#B9452A] uppercase tracking-wider">Phase 03</span>
            <h3 class="text-[19px] font-heading font-extrabold text-[#202020]">Founder QA &amp; Hardening</h3>
            <p class="text-[14.5px] text-[#666666] leading-[1.65]">
              Vivek personally tests every funnel trigger, edge condition, mobile breakpoint, and conversion flow before launch.
            </p>
          </div>

          <div class="card-editorial p-7 space-y-3">
            <span class="font-heading font-extrabold text-[13px] text-[#B9452A] uppercase tracking-wider">Phase 04</span>
            <h3 class="text-[19px] font-heading font-extrabold text-[#202020]">Launch &amp; Code Ownership</h3>
            <p class="text-[14.5px] text-[#666666] leading-[1.65]">
              Production rollout with zero vendor lock-in. 100% of the source code, design systems, and advertising assets belong entirely to you.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Founder Oversight Banner (#1B1A18) -->
    <section class="py-16 sm:py-20 bg-[#1B1A18] text-[#F4F1EC]">
      <div class="wrap-editorial flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="space-y-2.5 text-center md:text-left max-w-xl">
          <span class="eyebrow eyebrow-dark justify-center md:justify-start">Direct Founder Oversight</span>
          <h3 class="text-2xl sm:text-3xl font-heading font-extrabold text-[#F4F1EC]">
            Have nuanced project requirements or growth goals?
          </h3>
          <p class="text-[15.5px] text-[#B8B2A8]">
            Connect directly with Vivek Thapar to discuss logic planning, custom development, or digital search positioning.
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <router-link to="/contact" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E65C3A] hover:bg-[#B9452A] text-white font-heading font-bold text-[14.5px] transition-colors">
            <span>Schedule a Consultation</span>
            <ArrowRight class="w-4 h-4 shrink-0" />
          </router-link>
          <a href="tel:+17182074446" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:bg-white hover:text-[#202020] text-[#F4F1EC] font-heading font-bold text-[14.5px] transition-colors">
            (718) 207-4446
          </a>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { CheckCircle2, ArrowRight, Phone } from 'lucide-vue-next'

const serviceDetails = [
  {
    track: 'ENGINEERING & PLATFORMS',
    title: 'Custom Web & Application Development',
    badge: 'Vue · Node · Python',
    focus: 'Performance & Reactive Architecture',
    description: 'We engineer high-speed, bespoke web applications and platforms using modern reactive frameworks with clean database design and seamless API integrations.',
    deliverables: [
      'Reactive Single Page Applications (SPA) with instant client-side routing',
      'High-performance Node.js and Python backend endpoints & database schemas',
      'Custom Stripe, Plaid, Twilio, and QuickBooks financial integrations',
      'Multi-tenant administration portals and role-based permissions'
    ]
  },
  {
    track: 'SEARCH & LOCAL REACH',
    title: 'Local SEO Dominance & Google Maps 3-Pack',
    badge: 'Maps · Citations · Schema',
    focus: 'High-Intent Metro Search Reach',
    description: 'When potential clients search for high-value services in your metro area, your business must appear prominently on the Google Maps 3-Pack.',
    deliverables: [
      'Comprehensive Google Business Profile (GBP) optimization and audits',
      'Hyper-localized neighborhood landing pages and location schemas',
      'Authoritative tier-1 legal, medical, and commercial directory syndication',
      'Review acceleration workflows with automated customer SMS triggers'
    ]
  },
  {
    track: 'PAID MEDIA ACQUISITION',
    title: 'Targeted Performance Paid Advertising',
    badge: 'Google · Meta · YouTube',
    focus: 'Lower CPA & Qualified Inbound Pipeline',
    description: 'Precision customer acquisition campaigns that stop wasting ad dollars on irrelevant clicks. We sculpt negative keywords and build high-converting landing pages.',
    deliverables: [
      'High-intent search keyword sculpting & negative list pruning',
      'Dynamic multi-touch remarketing funnels across Meta & YouTube',
      'A/B tested headline, hook, and offer angle variations',
      'Live dashboard with verified Cost Per Acquisition tracking'
    ]
  },
  {
    track: 'AUTOMATION & LOGIC',
    title: 'Sales Automation & Workflow Logic Systems',
    badge: 'Funnels · Webhooks · CRM',
    focus: 'Rapid Lead Response & Operations',
    description: 'Turning visitors into customers automatically. If-this-then-that lead routing that sends automated notifications, books consultations, and syncs directly to your CRM.',
    deliverables: [
      'Automated SMS and email lead response workflows',
      'HubSpot, Salesforce, and custom CRM webhook pipelines',
      'Two-way calendar booking with automatic reminders',
      'Automated review request generation post-service'
    ]
  }
]
</script>
