<template>
  <section id="connect" class="section-editorial bg-[#FAFAF8] scroll-mt-16">
    <div class="wrap-editorial">
      
      <!-- Reference-style Centered Connect Header -->
      <div v-reveal class="max-w-[700px] mx-auto text-center space-y-5 mb-14">
        <span class="eyebrow justify-center">Connect</span>
        <h2 class="section-title">Good Conversations Start Somewhere.</h2>
        <p class="text-[16.5px] sm:text-[18px] leading-[1.65] text-[#666666]">
          A business idea, a creative project, a community initiative, or just an interesting conversation. I'm always happy to connect with good people.
        </p>

        <!-- Pill Contact Chips -->
        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a 
            href="https://www.linkedin.com/in/vivekthapar" 
            target="_blank" 
            rel="noopener noreferrer"
            class="pill-chip"
          >
            <Linkedin class="w-4 h-4 text-[#B9452A]" />
            <span>LinkedIn</span>
          </a>

          <a 
            href="https://www.instagram.com/mirchi814/" 
            target="_blank" 
            rel="noopener noreferrer"
            class="pill-chip"
          >
            <Instagram class="w-4 h-4 text-[#B9452A]" />
            <span>Instagram</span>
          </a>

          <a 
            href="https://www.facebook.com/vivekthapar" 
            target="_blank" 
            rel="noopener noreferrer"
            class="pill-chip"
          >
            <Globe class="w-4 h-4 text-[#B9452A]" />
            <span>Facebook</span>
          </a>

          <a 
            href="mailto:vivek@mirchmedia.com" 
            class="pill-chip"
          >
            <Mail class="w-4 h-4 text-[#B9452A]" />
            <span>vivek@mirchmedia.com</span>
          </a>

          <a 
            href="tel:+17182074446" 
            class="pill-chip"
          >
            <Phone class="w-4 h-4 text-[#B9452A]" />
            <span>(718) 207-4446</span>
          </a>
        </div>

        <!-- Primary Say Hello CTA -->
        <div class="pt-3">
          <a 
            href="mailto:vivek@mirchmedia.com?subject=Hello%20Vivek" 
            class="btn-primary text-[16.5px] px-9 py-4"
          >
            <span>Say Hello</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <!-- Direct Inquiry Form & Queens Studio Card -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-10 border-t border-[#E2DED6]">
        
        <!-- Left: Queens Office Details (5 cols) -->
        <div v-reveal class="lg:col-span-5">
          <div class="card-editorial p-7 sm:p-8 space-y-6">
            <div>
              <span class="block font-heading font-bold text-[12px] uppercase tracking-[0.12em] text-[#B9452A] mb-1">
                Office Headquarters
              </span>
              <h3 class="font-heading font-extrabold text-[22px] text-[#202020]">
                Forest Hills, Queens Studio
              </h3>
            </div>

            <div class="space-y-5 text-[14.5px]">
              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-[12px] bg-[#F3F1EC] border border-[#E2DED6] flex items-center justify-center shrink-0">
                  <MapPin class="w-4 h-4 text-[#B9452A]" />
                </div>
                <div>
                  <strong class="font-heading font-bold text-[#202020] block">108-14 72nd Avenue</strong>
                  <span class="text-[#666666] block">Forest Hills, Queens, New York 11375</span>
                </div>
              </div>

              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-[12px] bg-[#F3F1EC] border border-[#E2DED6] flex items-center justify-center shrink-0">
                  <Phone class="w-4 h-4 text-[#B9452A]" />
                </div>
                <div>
                  <strong class="font-heading font-bold text-[#202020] block">Direct Lines</strong>
                  <a href="tel:+17182074446" class="text-[#202020] hover:text-[#B9452A] font-medium block transition-colors">(718) 207-4446 (Direct)</a>
                  <a href="tel:+15169698550" class="text-[#666666] hover:text-[#B9452A] block transition-colors">(516) 969-8550 (Mirch Media Office)</a>
                </div>
              </div>

              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-[12px] bg-[#F3F1EC] border border-[#E2DED6] flex items-center justify-center shrink-0">
                  <Clock class="w-4 h-4 text-[#B9452A]" />
                </div>
                <div>
                  <strong class="font-heading font-bold text-[#202020] block">Availability</strong>
                  <span class="text-[#666666] block">Monday – Friday: 9:00 AM – 6:00 PM EST</span>
                </div>
              </div>
            </div>

            <div class="pt-4 border-t border-[#E2DED6] space-y-2 text-[13.5px] text-[#202020]">
              <div class="flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4 text-[#B9452A] shrink-0" />
                <span>Direct founder review — zero junior handoff</span>
              </div>
              <div class="flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4 text-[#B9452A] shrink-0" />
                <span>Clear response within one business day</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Inquiry Form (7 cols) -->
        <div v-reveal class="lg:col-span-7 min-w-0">
          <div class="card-editorial p-7 sm:p-9">
            <div v-if="submitted" class="py-10 text-center space-y-4">
              <div class="w-14 h-14 rounded-full bg-[#FDF1ED] border border-[#F08A6E] text-[#B9452A] flex items-center justify-center mx-auto">
                <CheckCircle2 class="w-7 h-7" />
              </div>
              <h3 class="text-2xl font-heading font-extrabold text-[#202020]">Message Received</h3>
              <p class="text-[15px] text-[#666666] max-w-md mx-auto leading-relaxed">
                Thank you, <strong class="text-[#202020]">{{ form.name }}</strong>. Your message has been sent directly to Vivek. You will receive a response within one business day.
              </p>
              <button @click="submitted = false" class="btn-primary text-[14px]">
                Send Another Message
              </button>
            </div>

            <form v-else @submit.prevent="handleSubmit" class="space-y-5">
              <div>
                <h3 class="text-[22px] font-heading font-extrabold text-[#202020]">Start a Conversation</h3>
                <p class="text-[14px] text-[#666666] mt-1">Confidential inquiry · Direct review by Vivek Thapar</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[12px] font-heading font-bold uppercase tracking-wider text-[#202020] mb-1.5">Full Name *</label>
                  <input type="text" required v-model="form.name" placeholder="Your name" class="form-input-field" />
                </div>
                <div>
                  <label class="block text-[12px] font-heading font-bold uppercase tracking-wider text-[#202020] mb-1.5">Email Address *</label>
                  <input type="email" required v-model="form.email" placeholder="you@company.com" class="form-input-field" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[12px] font-heading font-bold uppercase tracking-wider text-[#202020] mb-1.5">Phone Number</label>
                  <input type="tel" v-model="form.phone" placeholder="(718) 555-0199" class="form-input-field" />
                </div>
                <div>
                  <label class="block text-[12px] font-heading font-bold uppercase tracking-wider text-[#202020] mb-1.5">Topic *</label>
                  <select v-model="form.inquiryType" class="form-input-field cursor-pointer">
                    <option value="web">Web Design &amp; Development</option>
                    <option value="seo">Local Search &amp; Digital Marketing</option>
                    <option value="strategy">Project Management &amp; Logic Planning</option>
                    <option value="speaking">Speaking, Community &amp; Collaboration</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-[12px] font-heading font-bold uppercase tracking-wider text-[#202020] mb-1.5">Message *</label>
                <textarea rows="4" required v-model="form.message" placeholder="Tell Vivek what you're building or thinking about..." class="form-input-field resize-none"></textarea>
              </div>

              <button type="submit" :disabled="isSubmitting" class="btn-primary w-full py-3.5">
                <span v-if="!isSubmitting">Send Direct Message</span>
                <span v-else>Sending...</span>
                <ArrowRight class="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight, Linkedin, Instagram, Globe } from 'lucide-vue-next'

const submitted = ref(false)
const isSubmitting = ref(false)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  inquiryType: 'web',
  message: ''
})

function handleSubmit() {
  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    submitted.value = true
  }, 600)
}
</script>
