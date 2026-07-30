<template>
  <div class="min-h-screen bg-sand text-moss font-sans selection:bg-sage selection:text-moss-dark relative">
    <!-- Ambient Nature Particles (Sparkles & Falling Leaves) -->
    <NatureParticles />

    <!-- Digital Envelope Cover Screen -->
    <DigitalEnvelope @open="onEnvelopeOpen" />

    <!-- Main Site Content -->
    <div :class="{ 'opacity-0 pointer-events-none': !isEnvelopeOpened }" class="transition-opacity duration-1000">
      <Navbar />

      <main>
        <!-- 100vh Fullscreen Hero Cover Section (Clean Photo Background) -->
        <HeroSection />

        <!-- Single Row Clean Countdown Timer -->
        <CountdownTimer />

        <!-- Story & Staggered Photo Gallery -->
        <StorySection />

        <!-- Event Details & Map -->
        <DetailsSection />

        <!-- Gift Registry & PIX Modal -->
        <GiftRegistry />

        <!-- RSVP Form Section -->
        <RsvpSection />
      </main>

      <FooterSection />
      <DesignerCredit />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NatureParticles from './components/NatureParticles.vue'
import DigitalEnvelope from './components/DigitalEnvelope.vue'
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import CountdownTimer from './components/CountdownTimer.vue'
import StorySection from './components/StorySection.vue'
import DetailsSection from './components/DetailsSection.vue'
import GiftRegistry from './components/GiftRegistry.vue'
import RsvpSection from './components/RsvpSection.vue'
import FooterSection from './components/FooterSection.vue'
import DesignerCredit from './components/DesignerCredit.vue'

const isEnvelopeOpened = ref(false)

const onEnvelopeOpen = () => {
  isEnvelopeOpened.value = true
}
</script>
