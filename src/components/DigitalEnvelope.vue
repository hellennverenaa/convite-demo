<template>
  <!-- ═══════════════════════════════════════════════════════
       ENVELOPE DIGITAL — Correção Cirúrgica v3
       Z-index estrito · Perspectiva 3D correta · GSAP luxuoso
  ════════════════════════════════════════════════════════════ -->
  <div
    ref="overlayRef"
    class="fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden"
    style="background: radial-gradient(ellipse at center, #3D262C 0%, #1A0D10 100%);"
  >

    <!-- ── Partículas douradas de fundo ── -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        v-for="n in 16" :key="n"
        class="absolute rounded-full animate-pulse"
        :style="{
          width: `${3 + (n % 4) * 3}px`,
          height: `${3 + (n % 4) * 3}px`,
          background: '#B76E79',
          opacity: 0.15,
          top: `${(n * 19 + 9) % 100}%`,
          left: `${(n * 27 + 5) % 100}%`,
          animationDelay: `${n * 0.35}s`,
          animationDuration: `${3 + (n % 3)}s`
        }"
      ></div>
    </div>

    <!-- ── Legenda superior ── -->
    <div ref="headerRef" class="absolute top-8 left-0 w-full flex flex-col items-center text-center px-4 pointer-events-none">
      <p class="font-montserrat text-[10px] tracking-[6px] uppercase" style="color: #E8A7A1; opacity: 0.8;">
        Um convite especial para você
      </p>
    </div>

    <!-- ════════════════════════════════════════════════════════
         ENVELOPE CONTAINER
         perspective: 1000px está AQUI — pai direto da flapRef
         Isso garante que o rotateX do filho seja percebido em 3D
    ═════════════════════════════════════════════════════════════ -->
    <div
      ref="envelopeRef"
      class="relative"
      style="
        width: min(380px, 88vw);
        height: min(260px, 50vw);
        perspective: 1000px;
        perspective-origin: 50% 0%;
      "
    >

      <!-- ─────────────────────────────────────────────────────────
           CAMADA 1 — PAPEL INTERNO (z: 10)
           Fica ATRÁS das dobras do envelope na tela inicial.
           O GSAP sobe para z: 50 via onStart quando animado.
      ────────────────────────────────────────────────────────────── -->
      <div
        ref="paperRef"
        class="absolute flex flex-col items-center justify-center text-center"
        style="
          top: 10px;
          left: 7%;
          width: 86%;
          height: calc(100% - 20px);
          background: #FFFFFF;
          border: 1px solid #E8ECE1;
          box-shadow: 0 2px 16px rgba(0,0,0,0.10);
          z-index: 10;
          padding: 20px;
          gap: 6px;
        "
      >
        <span
          class="font-montserrat uppercase font-semibold"
          style="font-size: 9px; letter-spacing: 4px; color: #B76E79;"
        >Convite de Casamento</span>

        <span class="font-script text-2xl text-rosegold select-none my-0.5">Noiva &amp; Noivo</span>

        <div style="width: 36px; height: 1px; background: #B76E79; margin: 2px 0;"></div>

        <p
          class="font-serif font-medium uppercase"
          style="font-size: 11px; letter-spacing: 2px; color: #4A353B;"
        >10 • 10 • 2026</p>

        <p
          class="font-sans"
          style="font-size: 9px; letter-spacing: 3px; color: #6E545B; opacity: 0.7;"
        >Espaço Demonstração • Cidade / UF</p>
      </div>

      <!-- ─────────────────────────────────────────────────────────
           CAMADA 2 — CORPO DO ENVELOPE: dobras laterais + inferior (z: 30)
           Estas dobras ficam NA FRENTE do papel, lacando o envelope.
      ────────────────────────────────────────────────────────────── -->

      <!-- Fundo base do envelope -->
      <div
        class="absolute inset-0"
        style="
          background: #F7F5F0;
          border: 1px solid #E8ECE1;
          z-index: 30;
        "
      ></div>

      <!-- Dobra lateral esquerda -->
      <div
        class="absolute inset-0"
        style="
          background: #EAE6DD;
          clip-path: polygon(0 0, 0 100%, 47% 50%);
          border-right: 1px solid #D8D2C6;
          z-index: 30;
        "
      ></div>

      <!-- Dobra lateral direita -->
      <div
        class="absolute inset-0"
        style="
          background: #EAE6DD;
          clip-path: polygon(100% 0, 53% 50%, 100% 100%);
          border-left: 1px solid #D8D2C6;
          z-index: 30;
        "
      ></div>

      <!-- Dobra inferior -->
      <div
        class="absolute inset-0"
        style="
          background: #E4E0D6;
          clip-path: polygon(0 100%, 50% 42%, 100% 100%);
          border-top: 1px solid #D0CABD;
          z-index: 30;
        "
      ></div>

      <!-- Assinatura caligráfica como estampa central (sobre as dobras, z: 31) -->
      <div
        class="absolute inset-0 flex items-center justify-center pointer-events-none"
        style="z-index: 31;"
      >
        <span class="font-script text-3xl text-rosegold/40 select-none">Noiva &amp; Noivo</span>
      </div>

      <!-- ─────────────────────────────────────────────────────────
           CAMADA 3 — ABA SUPERIOR / FLAP (z: 20)
           OBRIGATÓRIO: position absolute, top: 0, left: 0, width: 100%
           transform-origin: top center — dobradiça no TOPO
           z: 20 (entre o papel z:10 e as dobras frontais z:30)
           — no estado inicial fica ACIMA do papel mas ABAIXO das dobras
           — após rotateX(180) ela vira para "dentro" e o papel sobe (z:50)
      ────────────────────────────────────────────────────────────── -->
      <div
        ref="flapRef"
        style="
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 60%;
          transform-origin: top center;
          z-index: 20;
        "
      >
        <!-- Face frontal da aba (visível antes de abrir) -->
        <div
          class="absolute inset-0"
          style="
            background: #EFEAE1;
            clip-path: polygon(0 0, 100% 0, 50% 68%);
            backface-visibility: hidden;
          "
        >
          <!-- Micro-textura da aba -->
          <div
            class="absolute inset-0 opacity-20"
            style="
              background-image: radial-gradient(circle, #8C6D53 0.4px, transparent 0.4px);
              background-size: 10px 10px;
              clip-path: polygon(0 0, 100% 0, 50% 68%);
            "
          ></div>
        </div>

        <!-- Face traseira da aba (visível após rotateX 180deg) -->
        <div
          class="absolute inset-0"
          style="
            background: #E0DAD0;
            clip-path: polygon(0 0, 100% 0, 50% 68%);
            backface-visibility: hidden;
            transform: rotateX(180deg);
          "
        ></div>
      </div>

      <!-- ─────────────────────────────────────────────────────────
           CAMADA 4 — LACRE DE CERA (z: 40) — Imagem PNG Realista
           ref="waxSealRef" mantido para que o GSAP anime a imagem
      ────────────────────────────────────────────────────────────── -->
      <img
        ref="waxSealRef"
        src="/images/selo-cera.png"
        alt="Selo de Cera"
        @click="handleOpen"
        class="absolute cursor-pointer object-contain drop-shadow-xl"
        style="
          width: min(88px, 22vw);
          height: auto;
          left: 50%;
          top: 58%;
          transform: translate(-50%, -50%);
          z-index: 40;
          transition: transform 0.3s ease;
        "
        aria-label="Abrir convite"
        title="Clique para abrir"
      />

    </div>
    <!-- fim do envelope container -->

    <!-- ── Botão "Clique para abrir" ── -->
    <button
      ref="buttonRef"
      @click="handleOpen"
      class="relative group cursor-pointer mt-8"
      style="
        padding: 14px 44px;
        background: transparent;
        border: 1px solid rgba(183,110,121,0.6);
        color: #B76E79;
        font-family: 'Montserrat', sans-serif;
        font-size: 10px;
        letter-spacing: 4px;
        text-transform: uppercase;
        font-weight: 600;
        transition: border-color 0.3s, background 0.3s;
      "
      @mouseover="$event.currentTarget.style.borderColor = '#B76E79'; $event.currentTarget.style.background = 'rgba(183,110,121,0.06)'"
      @mouseleave="$event.currentTarget.style.borderColor = 'rgba(183,110,121,0.6)'; $event.currentTarget.style.background = 'transparent'"
    >
      <span style="font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 14px; font-weight: 400; text-transform: lowercase; margin-right: 8px; letter-spacing: 1px;">Clique para abrir</span>
      <svg style="display:inline; width:13px; height:13px; vertical-align:middle;" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <!-- ── Data e frase — centralizados absolutamente no rodapé ── -->
    <div
      ref="footerRef"
      class="absolute bottom-8 left-0 w-full flex flex-col items-center text-center px-4"
    >
      <p
        class="font-montserrat uppercase"
        style="font-size: 9px; letter-spacing: 4px; color: #E8A7A1; opacity: 0.65;"
      >
        10 de Outubro de 2026 · Espaço Demonstração
      </p>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'

const emit = defineEmits(['open'])

const overlayRef  = ref(null)
const envelopeRef = ref(null)
const flapRef     = ref(null)
const paperRef    = ref(null)
const waxSealRef  = ref(null)
const buttonRef   = ref(null)
const headerRef   = ref(null)
const footerRef   = ref(null)
const isOpened    = ref(false)

onMounted(() => {
  // Bloquear scroll enquanto o envelope está na tela
  document.body.style.overflowY = 'hidden'

  // Entrada suave dos elementos
  gsap.fromTo(
    [headerRef.value, envelopeRef.value, buttonRef.value, footerRef.value],
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 1.1, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
  )
})

const handleOpen = () => {
  if (isOpened.value) return
  isOpened.value = true

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.style.overflowY = 'auto'
      if (overlayRef.value) overlayRef.value.style.display = 'none'
      emit('open')
    }
  })

  // ① Fade-out do botão, cabeçalho e rodapé
  tl.to([buttonRef.value, headerRef.value, footerRef.value], {
    opacity: 0,
    y: 8,
    duration: 0.45,
    ease: 'power2.out',
    force3D: true
  })

  // ② Quebra do lacre de cera (escala + rotação + fade)
  tl.to(waxSealRef.value, {
    scale: 0.4,
    opacity: 0,
    rotation: 20,
    duration: 0.55,
    ease: 'back.in(2)',
    force3D: true
  }, '-=0.1')

  // ③ Aba abre em 3D — rotateX(180deg)
  //    1.8s para efeito luxuoso e cinematográfico
  //    ease: power2.inOut — começa sutil, acelera no meio, termina delicado
  //    transform-origin: top center definido no elemento HTML
  tl.to(flapRef.value, {
    rotateX: 180,
    duration: 1.8,
    ease: 'power2.inOut',
    force3D: true
  }, '+=0.05')

  // ④ Carta interna sobe para z: 50 (onStart) e desliza para cima (y: -200)
  //    2.2s — sobe decidida e vai freando devagar até parar na tela
  //    ease: power3.out — desaceleração suave e premium no final
  tl.to(paperRef.value, {
    y: -200,
    duration: 2.2,
    ease: 'power3.out',
    force3D: true,
    onStart: () => {
      // CRÍTICO: eleva o papel acima das dobras do envelope (z: 30) antes de sair
      if (paperRef.value) paperRef.value.style.zIndex = '50'
    }
  }, '-=0.5')

  // ⑤ Fade-out do overlay completo → revela HeroSection
  tl.to(overlayRef.value, {
    opacity: 0,
    scale: 1.02,
    duration: 0.85,
    ease: 'power3.inOut',
    force3D: true
  }, '+=0.3')
}
</script>
