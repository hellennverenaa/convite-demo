<template>
  <section id="historia" class="py-24 md:py-36 bg-white relative overflow-hidden">
    <!-- Subtle dot-matrix background texture -->
    <div class="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#596C42_0.5px,transparent_0.5px)] [background-size:22px_22px] pointer-events-none"></div>

    <div class="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
      
      <!-- Section Header -->
      <div ref="sectionHeader" class="text-center max-w-2xl mx-auto mb-16 md:mb-20 opacity-0 translate-y-8">
        <span class="font-montserrat text-xs tracking-[4px] uppercase text-olive font-semibold block mb-3">Jornada de Amor &amp; Fé</span>
        <h2 class="font-serif text-4xl md:text-6xl font-light text-moss tracking-tight">Nossa História</h2>
        <div class="w-16 h-[2px] bg-gold mx-auto mt-4"></div>
      </div>

      <!-- Story Text Card -->
      <div ref="storyCard" class="max-w-3xl mx-auto bg-sand border border-sage-light/80 rounded-3xl p-8 md:p-14 mb-28 text-center shadow-lg relative opacity-0 translate-y-8">
        <div class="font-serif italic text-3xl text-gold mb-2">"</div>
        <p class="font-serif text-lg md:text-xl text-wood leading-relaxed font-light italic">
          Nossa história nasceu no tempo perfeito de Deus. O que começou com um simples olhar transformou-se em um amor fortalecido pela fé, pelo cuidado e pela certeza de que fomos feitos para caminhar lado a lado. O pedido de casamento não foi o início de um sonho, mas a confirmação de uma promessa que Deus já havia colocado em nossos corações. E agora, com imensa alegria, queremos compartilhar esse momento com vocês, celebrando o começo da nossa linda história juntos.
        </p>
        <div class="font-script text-4xl text-rosegold text-center mt-6 select-none">
          Noiva &amp; Noivo
        </div>
      </div>

      <!-- ─── LUXURY MASONRY GALLERY ─── -->
      <div id="galeria" class="pt-8">
        <div ref="galleryHeader" class="text-center max-w-xl mx-auto mb-16 opacity-0 translate-y-8">
          <span class="font-montserrat text-xs tracking-[4px] uppercase text-olive font-semibold block mb-2">Galeria dos Noivos</span>
          <h3 class="font-serif text-3xl md:text-5xl text-moss font-light">Retratos de Nossa Caminhada</h3>
          <p class="font-sans text-[10px] text-wood/60 mt-3 uppercase tracking-widest">Um olhar sobre a nossa história</p>
        </div>

        <!--
          Masonry Asymmetric Grid (7 Cards):
          Row 1: [col-7 ARCH — photo2] [col-5 tall card — photo3]
          Row 2: [col-5 tall card — photo4] [col-7 ARCH — photo5]
          Row 3: [col-7 ARCH — photo6] [col-5 tall card — photo7]
          Row 4: [col-12 WIDE ARCH — photo8]
          All images: object-cover object-[center_top] — face protection guaranteed
        -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
          
          <!-- ① Arch Frame — photo2 -->
          <div
            ref="card1"
            class="md:col-span-7 overflow-hidden rounded-t-[90px] md:rounded-t-[130px] rounded-b-3xl border border-[#A9B79B]/40 shadow-md opacity-0 translate-y-10"
          >
            <div class="aspect-[3/4] md:aspect-[4/5] overflow-hidden relative">
              <img
                src="/images/photo2.jpeg"
                alt="Noiva &amp; Noivo — Momento 1"
                class="w-full h-full object-cover object-[center_top] animate-kenburns-gallery"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-moss/15 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>

          <!-- ② Portrait card — photo3 (tall, offset down) -->
          <div 
            ref="card2"
            class="md:col-span-5 md:mt-20 overflow-hidden rounded-3xl border border-[#A9B79B]/40 shadow-md opacity-0 translate-y-10"
          >
            <div class="aspect-[3/4] overflow-hidden relative">
              <img 
                src="/images/photo3.jpeg" 
                alt="Noiva &amp; Noivo — Momento 2"
                class="w-full h-full object-cover object-[center_top] animate-kenburns-gallery-slow"
              />
            </div>
          </div>

          <!-- ③ Portrait card — photo4 (tall, offset down) -->
          <div 
            ref="card3"
            class="md:col-span-5 md:mt-8 overflow-hidden rounded-3xl border border-[#A9B79B]/40 shadow-md opacity-0 translate-y-10"
          >
            <div class="aspect-[3/4] overflow-hidden relative">
              <img 
                src="/images/photo4.jpeg" 
                alt="Noiva &amp; Noivo — Momento 3"
                class="w-full h-full object-cover object-[center_top] animate-kenburns-gallery"
              />
            </div>
          </div>

          <!-- ④ Arch Frame — photo5 -->
          <div
            ref="card4"
            class="md:col-span-7 overflow-hidden rounded-t-[90px] md:rounded-t-[130px] rounded-b-3xl border border-[#A9B79B]/40 shadow-md opacity-0 translate-y-10"
          >
            <div class="aspect-[3/4] md:aspect-[4/5] overflow-hidden relative">
              <img
                src="/images/photo5.jpeg"
                alt="Noiva &amp; Noivo — Momento 4"
                class="w-full h-full object-cover object-[center_top] animate-kenburns-gallery-slow"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-moss/15 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>

          <!-- ⑤ Arch Frame — photo6 (nova foto) -->
          <div
            ref="card5"
            class="md:col-span-7 overflow-hidden rounded-t-[90px] md:rounded-t-[130px] rounded-b-3xl border border-[#A9B79B]/40 shadow-md opacity-0 translate-y-10"
          >
            <div class="aspect-[3/4] md:aspect-[4/5] overflow-hidden relative">
              <img
                src="/images/photo6.jpeg"
                alt="Noiva &amp; Noivo — Momento 5"
                class="w-full h-full object-cover object-[center_top] animate-kenburns-gallery"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-moss/15 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>

          <!-- ⑥ Portrait card — photo7 (nova foto, offset down) -->
          <div 
            ref="card6"
            class="md:col-span-5 md:mt-16 overflow-hidden rounded-3xl border border-[#A9B79B]/40 shadow-md opacity-0 translate-y-10"
          >
            <div class="aspect-[3/4] overflow-hidden relative">
              <img 
                src="/images/photo7.jpeg" 
                alt="Noiva &amp; Noivo — Momento 6"
                class="w-full h-full object-cover object-[center_top] animate-kenburns-gallery-slow"
              />
            </div>
          </div>

          <!-- ⑦ Wide Arch Frame — photo8 (nova foto em destaque total) -->
          <div
            ref="card7"
            class="md:col-span-12 overflow-hidden rounded-t-[100px] md:rounded-t-[140px] rounded-b-3xl border border-[#A9B79B]/40 shadow-xl opacity-0 translate-y-10 mt-4"
          >
            <div class="aspect-[4/3] md:aspect-[16/9] overflow-hidden relative">
              <img
                src="/images/photo8.jpeg"
                alt="Noiva &amp; Noivo — Momento 7"
                class="w-full h-full object-cover object-[center_65%] animate-kenburns-gallery"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-moss/20 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>

        </div>
      </div>

    </div>

    <!-- Organic Wave Divider → Sand -->
    <div class="w-full overflow-hidden leading-none absolute bottom-0 left-0 right-0 pointer-events-none z-10">
      <svg class="relative block w-full h-12 sm:h-20 text-sand" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0 C300,90 600,-30 900,60 C1050,100 1150,40 1200,60 L1200,120 L0,120 Z" fill="currentColor"></path>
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
const storyCard     = ref(null)
const galleryHeader = ref(null)
const card1         = ref(null)
const card2         = ref(null)
const card3         = ref(null)
const card4         = ref(null)
const card5         = ref(null)
const card6         = ref(null)
const card7         = ref(null)

const fadeUp = (el, delay = 0) => {
  if (!el) return
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.9,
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
  fadeUp(storyCard.value, 0.1)
  fadeUp(galleryHeader.value, 0)
  // Gallery cards staggered
  fadeUp(card1.value, 0)
  fadeUp(card2.value, 0.12)
  fadeUp(card3.value, 0.12)
  fadeUp(card4.value, 0.24)
  fadeUp(card5.value, 0.12)
  fadeUp(card6.value, 0.24)
  fadeUp(card7.value, 0.15)
})
</script>

<style scoped>
/* Ken Burns — continuous slow scale, works without touch/hover */
@keyframes kenburns-gallery {
  0%   { transform: scale(1)    translateX(0px); }
  50%  { transform: scale(1.06) translateX(-8px); }
  100% { transform: scale(1)    translateX(0px); }
}

@keyframes kenburns-gallery-slow {
  0%   { transform: scale(1)    translateX(0px); }
  50%  { transform: scale(1.05) translateX(8px); }
  100% { transform: scale(1)    translateX(0px); }
}

.animate-kenburns-gallery {
  animation: kenburns-gallery 18s ease-in-out infinite;
  transform-origin: center top;
}

.animate-kenburns-gallery-slow {
  animation: kenburns-gallery-slow 22s ease-in-out infinite;
  transform-origin: center top;
}
</style>
