<template>
  <!-- ─────────────────────────────────────────────────────────────────
       HERO SECTION
       Mobile:  full-screen photo background, dark overlay + high contrast typography
       Desktop (lg): TRUE 50/50 Split-Screen
         Left  → photo (h-screen, object-cover, object-top, Ken Burns)
         Right → sand bg #F7F5F0, full typography block
  ───────────────────────────────────────────────────────────────── -->
  <section id="inicio" class="relative w-full min-h-screen flex flex-col lg:flex-row overflow-hidden">

    <!-- ══════════════════════════════
         LEFT HALF — Photo (both mobile bg + desktop left panel)
    ══════════════════════════════ -->
    <div class="
      absolute inset-0 z-0
      lg:relative lg:inset-auto lg:z-auto
      lg:w-1/2 lg:h-screen lg:flex-shrink-0
      overflow-hidden
    ">
      <img
        src="/images/photo1.jpeg"
        alt="Noiva & Noivo"
        class="w-full h-full object-cover object-top animate-kenburns"
      />

      <!-- Design System Image Overlay (Mobile) for contrast protection -->
      <div class="absolute inset-0 bg-[#1A1A1A]/40 pointer-events-none lg:hidden"></div>

      <!-- Mobile-only: gradient overlays for text readability -->
      <div class="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/55 to-transparent pointer-events-none lg:hidden"></div>
      <div class="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none lg:hidden"></div>

      <!-- Desktop-only: right-edge soft vignette to blend into sand panel -->
      <div class="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F7F5F0] to-transparent pointer-events-none"></div>
    </div>

    <!-- ══════════════════════════════
         RIGHT HALF — Typography
         Mobile: absolute overlay centered over photo
         Desktop: true right panel, sand background
    ══════════════════════════════ -->
    <div class="
      relative z-10
      flex flex-col justify-between items-center text-center
      w-full min-h-screen px-6 py-10
      lg:w-1/2 lg:h-screen lg:bg-[#F7F5F0] lg:flex-shrink-0
      lg:items-start lg:text-left lg:px-16 lg:py-0 lg:justify-center
    ">

      <!-- Top spacer (for Navbar clearance) -->
      <div class="h-20 lg:hidden flex-shrink-0"></div>

      <!-- ── Main text block ── -->
      <div ref="heroText" class="flex flex-col items-center lg:items-start my-auto opacity-0">

        <!-- Eyebrow -->
        <span class="
          font-montserrat text-[10px] tracking-[5px] uppercase font-medium mb-3
          text-white drop-shadow-md tracking-wide
          lg:text-rosegold lg:[text-shadow:none]
        ">
          Com a bênção de Deus e de nossos pais
        </span>

        <!-- ✨ NOMES — Fonte Caligráfica em Destaque Rose Gold -->
        <h1 class="w-full my-1 font-script text-6xl sm:text-7xl lg:text-8xl text-rosegold drop-shadow-md text-center lg:text-left leading-tight py-1 font-normal select-none">
          Noiva &amp; Noivo
        </h1>

        <!-- Gold divider -->
        <div class="flex items-center gap-3 my-4 lg:self-start">
          <div class="w-14 h-[1px] bg-rosegold/60 lg:bg-[#B76E79]/50"></div>
          <div class="w-1.5 h-1.5 rounded-full bg-rosegold/70 lg:bg-[#B76E79]/60"></div>
          <div class="w-14 h-[1px] bg-rosegold/60 lg:bg-[#B76E79]/50"></div>
        </div>

        <!-- Data -->
        <p class="
          font-montserrat tracking-[3px] uppercase font-medium mb-2
          text-sm text-white drop-shadow-md tracking-wide
          lg:text-wood lg:[text-shadow:none] lg:font-light lg:text-sm
        ">
          10 de Outubro de 2026
        </p>
        <p class="
          font-montserrat tracking-[2px] uppercase font-medium mb-6
          text-[11px] text-white/90 drop-shadow-md tracking-wide
          lg:text-rosegold lg:[text-shadow:none] lg:font-light lg:text-[11px]
        ">
          Espaço de Eventos Demonstração · Cidade / UF
        </p>

        <!-- Tagline -->
        <p class="
          font-serif italic font-medium max-w-sm
          text-base text-white drop-shadow-md tracking-wide
          lg:text-[#4A3B2C] lg:[text-shadow:none] lg:font-light lg:text-lg lg:max-w-[360px]
        ">
          "Nossa história nasceu no tempo perfeito de Deus."
        </p>

      </div>

      <!-- ── Scroll indicator (bottom of right panel) ── -->
      <a
        href="#cronometro"
        class="
          flex flex-col items-center gap-2 group cursor-pointer mb-4
          text-white/80 hover:text-white
          lg:text-[#A9B79B] lg:hover:text-[#596C42]
          transition-colors duration-300
          lg:self-center
        "
        aria-label="Role para ver mais"
      >
        <span class="
          font-montserrat text-[9px] tracking-[4px] uppercase font-medium
          drop-shadow-md
          lg:[text-shadow:none]
        ">Role para ver mais</span>
        <div class="
          w-7 h-7 rounded-full border flex items-center justify-center backdrop-blur-sm animate-bounce transition-colors
          border-white/50 bg-black/20
          lg:border-[#A9B79B]/60 lg:bg-transparent group-hover:lg:border-[#596C42]
        ">
          <svg class="w-3 h-3 group-hover:text-gold lg:group-hover:text-[#596C42] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </a>

    </div>

  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'

const heroText = ref(null)

onMounted(() => {
  if (!heroText.value) return

  gsap.fromTo(
    heroText.value,
    { opacity: 0, y: 32 },
    { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out', delay: 0.4 }
  )
})
</script>

<style scoped>
/* Ken Burns — subtle continuous scale, works without hover/touch */
@keyframes kenburns {
  0%   { transform: scale(1)    translateX(0px); }
  50%  { transform: scale(1.07) translateX(-10px); }
  100% { transform: scale(1)    translateX(0px); }
}

.animate-kenburns {
  animation: kenburns 22s ease-in-out infinite;
  transform-origin: center top;
}
</style>
