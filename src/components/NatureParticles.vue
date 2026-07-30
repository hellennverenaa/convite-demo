<template>
  <div class="fixed inset-0 pointer-events-none z-[5] overflow-hidden" aria-hidden="true">

    <!-- Romantic Petal Particles -->
    <div
      v-for="petal in petals"
      :key="petal.id"
      :ref="el => { if (el) petalEls[petal.id] = el }"
      class="absolute"
      :style="petal.initStyle"
    >
      <svg
        :width="petal.size"
        :height="Math.round(petal.size * 2.5)"
        viewBox="0 0 20 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- Soft Romantic Rose / Flower Petal Shape -->
        <path
          d="M 10 3 C 17 8 20 20 18 34 C 16 46 12 48 10 49 C 8 48 4 46 2 34 C 0 20 3 8 10 3 Z"
          :fill="petal.color"
        />
        <!-- Delicate central petal vein -->
        <line
          x1="10" y1="5"
          x2="10" y2="47"
          stroke="rgba(183,110,121,0.25)"
          stroke-width="0.5"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <!-- Rose gold sparkling motes (CSS-only, no JS) -->
    <div
      v-for="mote in motes"
      :key="'mote-' + mote.id"
      class="absolute rounded-full"
      :style="mote.style"
    />

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

// ─── Petal data (Romantic Pastel Palette: Rose gold, rosa chá, lavanda, pêssego) ───

const petalColors = [
  '#B76E79',  // Rose gold
  '#E8A7A1',  // Rosa chá
  '#F4B9A7',  // Pêssego
  '#B8A1C9',  // Lavanda
  '#E8B4B8',  // Soft rose pink
]

const PETAL_COUNT = 15

const petals = ref(
  Array.from({ length: PETAL_COUNT }, (_, i) => ({
    id: i,
    size:    11 + (i % 6) * 3,                         // 11–26px
    color:   petalColors[i % petalColors.length],
    opacity: 0.12 + (i % 5) * 0.03,                   // 0.12–0.24
    startX:  Math.round((i * 6.66) % 100),             // spread across vw
    initStyle: {
      left: `${Math.round((i * 6.66) % 100)}%`,
      top: '-60px',
      opacity: 0,
      willChange: 'transform, opacity',
    }
  }))
)

// ─── Sparkling motes (CSS animation only) ──────────────────────────────────

const motes = ref(
  Array.from({ length: 11 }, (_, i) => ({
    id: i,
    style: {
      width:    `${2 + (i % 3)}px`,
      height:   `${2 + (i % 3)}px`,
      left:     `${(i * 11 + 5) % 100}%`,
      top:      `${(i * 13 + 8) % 85}%`,
      background: 'rgba(183,110,121,0.22)',
      animationName:     'moteFloat',
      animationDuration: `${6 + i * 1.1}s`,
      animationDelay:    `${i * 0.7}s`,
      animationTimingFunction: 'ease-in-out',
      animationIterationCount: 'infinite',
    }
  }))
)

// ─── GSAP petal animations ───────────────────────────────────────────────────

const petalEls = ref({})
let timelines = []

const animatePetal = (el, petal) => {
  const fallDuration = 22 + Math.random() * 18      // 22–40 s per cycle
  const xDrift       = -60 + Math.random() * 120    // lateral wind: -60 to +60 px
  const rotStart     = -40 + Math.random() * 80
  const rotEnd       = rotStart + (-180 + Math.random() * 360)
  const startDelay   = petal.id * 2.8 + Math.random() * 3.5

  gsap.set(el, { opacity: 0, y: 0, x: 0, rotation: rotStart })

  const tl = gsap.timeline({ repeat: -1, delay: startDelay })

  tl
    // Fade in gently at the top
    .to(el, {
      opacity: petal.opacity,
      duration: 1.8,
      ease: 'power1.in'
    })
    // Fall down with x drift and rotation (overlaps with fade-in)
    .to(el, {
      y: '108vh',
      x: xDrift,
      rotation: rotEnd,
      duration: fallDuration,
      ease: 'none',
    }, '<')
    // Fade out near the bottom
    .to(el, {
      opacity: 0,
      duration: 2.5,
      ease: 'power1.out',
    }, `-=2.5`)
    // Teleport back to top (invisible, so seamless)
    .set(el, {
      y: 0,
      x: (Math.random() - 0.5) * 20,
      rotation: -40 + Math.random() * 80,
      opacity: 0,
    })

  timelines.push(tl)
}

onMounted(() => {
  // Small tick to let v-for refs populate
  setTimeout(() => {
    petals.value.forEach(petal => {
      const el = petalEls.value[petal.id]
      if (el) animatePetal(el, petal)
    })
  }, 80)
})

onUnmounted(() => {
  timelines.forEach(tl => tl.kill())
  timelines = []
})
</script>

<style scoped>
@keyframes moteFloat {
  0%, 100% { transform: translateY(0)    translateX(0);    opacity: 0.12; }
  33%       { transform: translateY(-14px) translateX(7px);  opacity: 0.22; }
  66%       { transform: translateY(-7px)  translateX(-9px); opacity: 0.16; }
}
</style>
