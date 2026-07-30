<template>
  <section id="presentes" class="py-24 md:py-36 bg-white relative overflow-hidden">
    <div class="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="font-montserrat text-xs tracking-[4px] uppercase text-olive font-semibold block mb-3">Lista Virtual de Presentes</span>
        <h2 class="font-serif text-4xl md:text-6xl font-light text-moss tracking-tight">Hub de Presentes</h2>
        <div class="w-16 h-[2px] bg-gold mx-auto mt-4 mb-8"></div>
        <p class="font-serif italic text-base md:text-lg text-wood leading-relaxed font-light">
          "Nosso maior presente é a sua presença, mas se desejar nos abençoar, escolha um item da nossa lista ou faça uma contribuição de qualquer valor."
        </p>
      </div>

      <!-- Category Filter Tabs -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-12">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="onCategoryChange(cat.id)"
          class="px-5 py-2.5 rounded-full font-montserrat text-xs tracking-[2px] uppercase font-medium transition-all duration-300 border cursor-pointer shadow-sm"
          :class="[
            activeCategory === cat.id
              ? 'bg-moss text-white border-moss shadow-md'
              : 'bg-sand text-wood border-sage-light hover:border-moss'
          ]"
        >
          {{ cat.name }}
        </button>
      </div>

      <!-- Gift Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="item in visibleItems"
          :key="item.id"
          class="bg-sand/70 backdrop-blur-sm border border-sage-light rounded-2xl p-6 flex flex-col justify-between hover:border-gold hover:shadow-xl transition-all duration-300 group"
        >
          <div>
            <div class="flex items-start justify-between gap-4 mb-3">
              <span class="font-montserrat text-[10px] tracking-[2px] uppercase text-sage font-bold">
                {{ item.categoryName }}
              </span>
              <span class="font-montserrat text-xs font-bold text-olive bg-white px-3 py-1 rounded-full border border-sage-light shadow-sm whitespace-nowrap">
                R$ {{ item.price.toFixed(2).replace('.', ',') }}
              </span>
            </div>
            <h3 class="font-serif text-2xl font-normal text-moss group-hover:text-olive transition-colors mb-6">
              {{ item.name }}
            </h3>
          </div>

          <button
            @click="openPix(item)"
            class="w-full py-3 px-4 bg-white hover:bg-olive text-moss hover:text-white font-montserrat text-xs tracking-[2px] uppercase font-semibold rounded-xl border border-sage-light hover:border-olive transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-4 shadow-sm"
          >
            <span>Presentear com PIX</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Expand / Collapse button (only shown on "Todos") -->
      <div
        v-if="activeCategory === 'todos' && filteredItems.length > INITIAL_COUNT"
        class="mt-12 flex flex-col items-center gap-3"
      >
        <p class="font-montserrat text-[10px] tracking-[3px] uppercase text-wood/50">
          {{ showAll ? filteredItems.length : Math.min(INITIAL_COUNT, filteredItems.length) }}
          de {{ filteredItems.length }} itens
        </p>

        <button
          @click="showAll = !showAll"
          class="group inline-flex items-center gap-3 py-3.5 px-10 rounded-full border border-[#A9B79B]/60 bg-sand hover:bg-moss hover:border-moss text-wood hover:text-white font-montserrat text-xs tracking-[3px] uppercase font-semibold transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
        >
          <span>{{ showAll ? 'Recolher lista' : 'Ver lista completa' }}</span>
          <svg
            class="w-4 h-4 transition-transform duration-300"
            :class="showAll ? 'rotate-180' : 'rotate-0'"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      <!-- Global PIX Contribution Banner -->
      <div class="mt-16 bg-sand border border-sage-light rounded-3xl p-8 md:p-12 text-center max-w-3xl mx-auto shadow-md">
        <h3 class="font-serif text-2xl font-normal text-moss mb-2">Contribuição Livre em Dinheiro</h3>
        <p class="font-sans text-sm text-wood mb-6 max-w-md mx-auto">
          Prefere contribuir com um valor de sua preferência? Utilize a chave PIX direta dos noivos.
        </p>
        <button
          @click="openPix(null)"
          class="py-3.5 px-8 bg-olive hover:bg-moss text-white font-montserrat text-xs tracking-[2px] uppercase font-semibold rounded-full border border-olive transition-all duration-300 inline-flex items-center gap-3 cursor-pointer shadow-md"
        >
          <span>Fazer Contribuição via PIX</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

    </div>

    <!-- Fluid SVG Wave Divider -->
    <div class="w-full overflow-hidden leading-none absolute bottom-0 left-0 right-0 pointer-events-none z-10">
      <svg class="relative block w-full h-12 sm:h-20 text-sand" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0 C300,90 600,-30 900,60 C1050,100 1150,40 1200,60 L1200,120 L0,120 Z" fill="currentColor"></path>
      </svg>
    </div>

    <!-- PIX Modal -->
    <PixModal
      :is-open="isPixModalOpen"
      :selected-item="selectedGift"
      @close="isPixModalOpen = false"
    />
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import PixModal from './PixModal.vue'

// ── State ────────────────────────────────────────────────────────────────────
const isPixModalOpen  = ref(false)
const selectedGift    = ref(null)
const activeCategory  = ref('todos')
const showAll         = ref(false)
const INITIAL_COUNT   = 8

// ── Categories ───────────────────────────────────────────────────────────────
const categories = [
  { id: 'todos',      name: 'Todos os Itens (36)' },
  { id: 'cozinha',    name: 'Cozinha' },
  { id: 'mesa',       name: 'Mesa & Servir' },
  { id: 'eletro',     name: 'Eletrodomésticos' },
  { id: 'cama-banho', name: 'Cama & Banho' },
  { id: 'casa',       name: 'Casa & Outros' },
]

// ── 36 Items — exact data from briefing ──────────────────────────────────────
const gifts = [
  // Mesa & Servir
  { id:  1, name: 'Pratos',             price: 129.00, category: 'mesa',      categoryName: 'Mesa & Servir' },
  { id:  2, name: 'Copos',              price:  79.00, category: 'mesa',      categoryName: 'Mesa & Servir' },
  { id:  3, name: 'Aparelho de jantar', price: 599.00, category: 'mesa',      categoryName: 'Mesa & Servir' },
  { id:  7, name: 'Travessa de vidro',  price:  69.00, category: 'mesa',      categoryName: 'Mesa & Servir' },
  { id: 19, name: 'Jogo de sobremesa',  price:  89.00, category: 'mesa',      categoryName: 'Mesa & Servir' },
  { id: 22, name: 'Jarra',              price:  69.00, category: 'mesa',      categoryName: 'Mesa & Servir' },
  { id: 23, name: 'Suqueira de vidro',  price: 199.00, category: 'mesa',      categoryName: 'Mesa & Servir' },
  { id: 27, name: 'Fruteira',           price: 169.00, category: 'mesa',      categoryName: 'Mesa & Servir' },
  // Cozinha
  { id:  5, name: 'Jogo de Panelas',          price: 499.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id:  6, name: 'Panela de Pressão',         price: 249.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id:  8, name: 'Utensílios de silicone',    price:  89.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id:  9, name: 'Lixeira inox',              price: 149.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id: 11, name: 'Tábua de corte',            price:  69.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id: 12, name: 'Jogo de Facas',             price: 199.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id: 13, name: 'Assadeiras',                price: 149.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id: 15, name: 'Tapete de cozinha',         price:  79.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id: 16, name: 'Escorredor de louça inox',  price: 149.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id: 18, name: 'Escorredor de massa inox',  price:  99.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id: 21, name: 'Formas de bolo',            price:  89.00, category: 'cozinha', categoryName: 'Cozinha' },
  { id: 36, name: 'Jogo de Marinex',           price: 149.00, category: 'cozinha', categoryName: 'Cozinha' },
  // Eletrodomésticos
  { id:  4, name: 'Cafeteira',     price: 199.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 10, name: 'Pipoqueira',    price: 129.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 20, name: 'Batedeira',     price: 249.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 25, name: 'Vaporizador',   price: 199.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 28, name: 'Micro-ondas',   price: 799.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 29, name: 'Airfryer',      price: 399.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 30, name: 'Cooktop',       price: 499.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 32, name: 'Sanduicheira',  price: 199.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 33, name: 'Mixer',         price: 149.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  { id: 34, name: 'Ventilador',    price: 249.00, category: 'eletro', categoryName: 'Eletrodomésticos' },
  // Cama & Banho
  { id: 14, name: 'Toalhas de banho',   price: 199.00, category: 'cama-banho', categoryName: 'Cama & Banho' },
  { id: 17, name: 'Tapete de banheiro', price:  99.00, category: 'cama-banho', categoryName: 'Cama & Banho' },
  { id: 24, name: 'Cabides',            price:  99.00, category: 'cama-banho', categoryName: 'Cama & Banho' },
  { id: 26, name: 'Jogo de cama',       price: 249.00, category: 'cama-banho', categoryName: 'Cama & Banho' },
  // Casa & Outros
  { id: 31, name: 'Kit Jogo Americano', price: 199.00, category: 'casa', categoryName: 'Casa & Outros' },
  { id: 35, name: 'Garrafa térmica',    price: 149.00, category: 'casa', categoryName: 'Casa & Outros' },
]

// ── Computed ─────────────────────────────────────────────────────────────────

const filteredItems = computed(() => {
  if (activeCategory.value === 'todos') return gifts
  return gifts.filter(g => g.category === activeCategory.value)
})

const visibleItems = computed(() => {
  if (activeCategory.value !== 'todos') return filteredItems.value
  return showAll.value
    ? filteredItems.value
    : filteredItems.value.slice(0, INITIAL_COUNT)
})

// ── Methods ──────────────────────────────────────────────────────────────────

const onCategoryChange = (id) => {
  activeCategory.value = id
  showAll.value = false
}

const openPix = (item) => {
  selectedGift.value = item
  isPixModalOpen.value = true
}
</script>
