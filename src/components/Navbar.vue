<template>
  <header 
    class="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b"
    :class="[
      isScrolled 
        ? 'bg-sand/90 backdrop-blur-md border-sage-light py-3 shadow-sm' 
        : 'bg-sand/60 backdrop-blur-sm border-transparent py-5'
    ]"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between flex-wrap gap-y-2">
      <!-- Brand Logo — Calligraphic Title -->
      <a href="#inicio" class="flex items-center gap-2 group">
        <span class="font-script text-3xl md:text-4xl text-rosegold transition-transform duration-300 group-hover:scale-105 select-none leading-none">
          Noiva &amp; Noivo
        </span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8">
        <a href="#inicio" class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase transition-colors">Início</a>
        <a href="#historia" class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase transition-colors">Nossa História</a>
        <a href="#galeria" class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase transition-colors">Galeria</a>
        <a href="#detalhes" class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase transition-colors">Detalhes</a>
        <a href="#presentes" class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase transition-colors">Presentes</a>
        <a 
          href="#rsvp" 
          class="font-montserrat text-xs tracking-[2px] text-white bg-olive hover:bg-moss uppercase px-6 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg border border-olive"
        >
          RSVP
        </a>
      </nav>

      <!-- Mobile Hamburger Button -->
      <button 
        @click="isMobileMenuOpen = !isMobileMenuOpen"
        class="md:hidden p-2 text-moss hover:text-olive focus:outline-none"
        aria-label="Abrir menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path 
            v-if="!isMobileMenuOpen" 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="1.5" 
            d="M4 6h16M4 12h16M4 18h16" 
          />
          <path 
            v-else 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="1.5" 
            d="M6 18L18 6M6 6l12 12" 
          />
        </svg>
      </button>
    </div>

    <!-- Mobile Drawer Menu -->
    <div 
      v-if="isMobileMenuOpen" 
      class="md:hidden bg-sand border-b border-sage-light px-6 py-6 flex flex-col gap-4 shadow-lg rounded-b-2xl"
    >
      <a 
        href="#inicio" 
        @click="isMobileMenuOpen = false"
        class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase py-2 border-b border-sage-light/50"
      >
        Início
      </a>
      <a 
        href="#historia" 
        @click="isMobileMenuOpen = false"
        class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase py-2 border-b border-sage-light/50"
      >
        Nossa História
      </a>
      <a 
        href="#galeria" 
        @click="isMobileMenuOpen = false"
        class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase py-2 border-b border-sage-light/50"
      >
        Galeria de Fotos
      </a>
      <a 
        href="#detalhes" 
        @click="isMobileMenuOpen = false"
        class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase py-2 border-b border-sage-light/50"
      >
        Detalhes
      </a>
      <a 
        href="#presentes" 
        @click="isMobileMenuOpen = false"
        class="font-montserrat text-xs tracking-[2px] text-wood hover:text-moss uppercase py-2 border-b border-sage-light/50"
      >
        Presentes
      </a>
      <a 
        href="#rsvp" 
        @click="isMobileMenuOpen = false"
        class="font-montserrat text-xs tracking-[2px] text-white bg-olive hover:bg-moss uppercase px-5 py-3 text-center rounded-xl transition-colors border border-olive mt-2 shadow-md"
      >
        RSVP
      </a>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 40
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
