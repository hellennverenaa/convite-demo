<template>
  <section id="cronometro" ref="sectionEl" class="py-16 md:py-24 bg-sand border-b border-sage-light/60 relative overflow-hidden opacity-0 translate-y-8">
    <div class="max-w-5xl mx-auto px-4 text-center">
      
      <span class="font-montserrat text-xs tracking-[4px] uppercase text-olive font-semibold block mb-2">
        Faltam Apenas
      </span>
      <h2 class="font-serif text-3xl sm:text-4xl font-light text-moss mb-10">
        Contagem Regressiva para o Sim
      </h2>

      <!-- SINGLE STRAIGHT HORIZONTAL ROW COUNTDOWN (flex-row with Gold Dots •) -->
      <div class="flex flex-row flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-10 max-w-4xl mx-auto py-6 border-y border-gold/40 bg-white/60 backdrop-blur-sm rounded-full shadow-sm px-6">
        
        <!-- Days -->
        <div class="flex flex-col items-center">
          <span class="font-serif text-4xl sm:text-6xl font-light text-moss leading-none drop-shadow-sm mb-1">
            {{ days }}
          </span>
          <span class="font-montserrat text-[10px] sm:text-[11px] tracking-[3px] uppercase text-wood font-medium">
            Dias
          </span>
        </div>

        <!-- Gold Divider Dot -->
        <span class="text-gold text-xl sm:text-2xl font-serif select-none">•</span>

        <!-- Hours -->
        <div class="flex flex-col items-center">
          <span class="font-serif text-4xl sm:text-6xl font-light text-moss leading-none drop-shadow-sm mb-1">
            {{ hours }}
          </span>
          <span class="font-montserrat text-[10px] sm:text-[11px] tracking-[3px] uppercase text-wood font-medium">
            Horas
          </span>
        </div>

        <!-- Gold Divider Dot -->
        <span class="text-gold text-xl sm:text-2xl font-serif select-none">•</span>

        <!-- Minutes -->
        <div class="flex flex-col items-center">
          <span class="font-serif text-4xl sm:text-6xl font-light text-moss leading-none drop-shadow-sm mb-1">
            {{ minutes }}
          </span>
          <span class="font-montserrat text-[10px] sm:text-[11px] tracking-[3px] uppercase text-wood font-medium">
            Minutos
          </span>
        </div>

        <!-- Gold Divider Dot -->
        <span class="text-gold text-xl sm:text-2xl font-serif select-none">•</span>

        <!-- Seconds -->
        <div class="flex flex-col items-center">
          <span class="font-serif text-4xl sm:text-6xl font-light text-moss leading-none drop-shadow-sm mb-1">
            {{ seconds }}
          </span>
          <span class="font-montserrat text-[10px] sm:text-[11px] tracking-[3px] uppercase text-wood font-medium">
            Segundos
          </span>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const sectionEl = ref(null)

const weddingDate = new Date('2026-10-10T16:00:00').getTime()

const days = ref('00')
const hours = ref('00')
const minutes = ref('00')
const seconds = ref('00')

let timerInterval = null

const updateTimer = () => {
  const now = new Date().getTime()
  const diff = weddingDate - now

  if (diff <= 0) {
    days.value = '00'
    hours.value = '00'
    minutes.value = '00'
    seconds.value = '00'
    return
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24))
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const s = Math.floor((diff % (1000 * 60)) / 1000)

  days.value = String(d).padStart(2, '0')
  hours.value = String(h).padStart(2, '0')
  minutes.value = String(m).padStart(2, '0')
  seconds.value = String(s).padStart(2, '0')
}

onMounted(() => {
  updateTimer()
  timerInterval = setInterval(updateTimer, 1000)

  // ScrollTrigger fade-up entrance
  if (sectionEl.value) {
    gsap.to(sectionEl.value, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionEl.value,
        start: 'top 88%',
        once: true,
      }
    })
  }
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})
</script>
