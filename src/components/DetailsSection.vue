<template>
  <section id="detalhes" class="py-24 md:py-36 bg-sand relative overflow-hidden">
    <div class="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
      
      <!-- Section Header -->
      <div ref="sectionHeader" class="text-center max-w-2xl mx-auto mb-16 md:mb-20 opacity-0 translate-y-8">
        <span class="font-montserrat text-xs tracking-[4px] uppercase text-olive font-semibold block mb-3">Informações Importantes</span>
        <h2 class="font-serif text-4xl md:text-6xl font-light text-moss tracking-tight">O Grande Dia</h2>
        <div class="w-16 h-[2px] bg-gold mx-auto mt-4"></div>
      </div>

      <!-- Details Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
        
        <!-- Cerimônia & Celebração Card -->
        <div ref="card1" class="bg-white/90 backdrop-blur-sm border border-sage-light/80 rounded-3xl p-8 md:p-12 flex flex-col items-center text-center shadow-lg hover:border-gold transition-all duration-300 opacity-0 translate-y-8">
          <div class="w-14 h-14 rounded-2xl bg-sand border border-sage-light flex items-center justify-center mb-6 text-olive shadow-sm">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
          </div>
          
          <h3 class="font-serif text-2xl font-normal text-moss mb-2">Cerimônia &amp; Recepção</h3>
          <p class="font-montserrat text-xs tracking-[2px] text-olive font-semibold mb-4 uppercase">10 de Outubro de 2026 • 16:00h</p>
          
          <p class="font-sans text-sm text-wood leading-relaxed max-w-xs mb-8">
            Espaço Elegance Eventos — Cidade Exemplo, Estado.<br>Convidamos você a celebrar conosco em um ambiente bucólico e acolhedor integrado à natureza.
          </p>

          <a 
            href="https://maps.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            class="w-full py-3.5 px-6 bg-transparent hover:bg-olive text-moss hover:text-white font-montserrat text-xs tracking-[2px] uppercase font-semibold rounded-full border border-moss transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Ver no Google Maps</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        <!-- Confirmar Presença Deadline Card -->
        <div ref="card2" class="bg-white/90 backdrop-blur-sm border border-sage-light/80 rounded-3xl p-8 md:p-12 flex flex-col items-center text-center shadow-lg hover:border-gold transition-all duration-300 opacity-0 translate-y-8">
          <div class="w-14 h-14 rounded-2xl bg-sand border border-sage-light flex items-center justify-center mb-6 text-olive shadow-sm">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <h3 class="font-serif text-2xl font-normal text-moss mb-2">Prazo de Confirmação</h3>
          <p class="font-montserrat text-xs tracking-[2px] text-olive font-semibold mb-4 uppercase">Até 10 de Setembro de 2026 (10/09)</p>

          <p class="font-sans text-sm text-wood leading-relaxed max-w-xs mb-8">
            Para que possamos preparar todos os detalhes da festa com muito amor, pedimos a gentileza de responder até a data limite.
          </p>

          <a 
            href="#rsvp" 
            class="w-full py-3.5 px-6 bg-olive hover:bg-moss text-white font-montserrat text-xs tracking-[2px] uppercase font-semibold rounded-full border border-olive transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            <span>Confirmar Presença</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

      </div>

    </div>

    <!-- Fluid SVG Organic Wave Divider Transition to White (#FAF7F2 -> #FFFFFF) -->
    <div class="w-full overflow-hidden leading-none absolute bottom-0 left-0 right-0 pointer-events-none z-10">
      <svg class="relative block w-full h-12 sm:h-20 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0 C150,90 350,-40 500,50 C650,140 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
      </svg>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const sectionHeader = ref(null)
const card1 = ref(null)
const card2 = ref(null)

const fadeUp = (el, delay = 0) => {
  if (!el) return
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.85,
    delay,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      once: true,
    }
  })
}

onMounted(() => {
  fadeUp(sectionHeader.value, 0)
  fadeUp(card1.value, 0.1)
  fadeUp(card2.value, 0.22)
})
</script>
