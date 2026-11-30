<template>
  <div>
    <!-- Hero Section (#FAFAF8) -->
    <HeroSection @open-video="$emit('open-video')" />

    <!-- Client Verification Strip (#FAFAF8) -->
    <ClientsLogoWall />

    <!-- My Journey Timeline (#F3F1EC) -->
    <TimelineSection />

    <!-- What I Do (#FAFAF8) -->
    <DomainsSection />

    <!-- Featured Video — Life in Motion (#1B1A18 Dark Band) -->
    <VideoShowcase @open-video="$emit('open-video')" />

    <!-- Beyond Business 2x2 Grid + Interactive Modals (#FAFAF8) -->
    <CommunitySection />

    <!-- Projects & Selected Commercial Deployments (#F3F1EC) -->
    <CaseStudiesSection />

    <!-- Photo Journal Bento Gallery & Lightbox (#FAFAF8) -->
    <PhotoJournalSection />

    <!-- Verified Client Endorsements (#F3F1EC) -->
    <TestimonialsSection />

    <!-- Direct Connect & Consultation (#FAFAF8) -->
    <ContactConsultation />

    <!-- From Instagram · @yomirchi & @keepitmirchi (#FAFAF8) -->
    <InstagramStripSection />
  </div>
</template>

<script setup>
import HeroSection from '@/components/HeroSection.vue'
import ClientsLogoWall from '@/components/ClientsLogoWall.vue'
import TimelineSection from '@/components/TimelineSection.vue'
import DomainsSection from '@/components/DomainsSection.vue'
import VideoShowcase from '@/components/VideoShowcase.vue'
import CommunitySection from '@/components/CommunitySection.vue'
import CaseStudiesSection from '@/components/CaseStudiesSection.vue'
import PhotoJournalSection from '@/components/PhotoJournalSection.vue'
import TestimonialsSection from '@/components/TestimonialsSection.vue'
import ContactConsultation from '@/components/ContactConsultation.vue'
import InstagramStripSection from '@/components/InstagramStripSection.vue'

defineEmits(['open-video'])
</script>
