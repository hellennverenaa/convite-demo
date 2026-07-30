<template>
  <div 
    v-if="isOpen" 
    class="fixed inset-0 z-[200] bg-moss-dark/75 backdrop-blur-md flex items-center justify-center p-4"
    @click.self="close"
  >
    <div class="bg-white border border-sage-light max-w-md w-full p-6 md:p-10 relative rounded-3xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
      
      <!-- Close Button -->
      <button 
        @click="close"
        class="absolute top-5 right-5 text-wood/60 hover:text-moss p-2 focus:outline-none transition-colors"
        aria-label="Fechar"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Modal Content -->
      <div class="text-center">
        <span class="font-montserrat text-[11px] tracking-[3px] uppercase text-olive font-semibold block mb-2">Contribuição via PIX</span>
        
        <h3 class="font-serif text-3xl font-light text-moss mb-1">
          {{ selectedItem ? selectedItem.name : 'Presente de Casamento' }}
        </h3>

        <p v-if="selectedItem" class="font-montserrat text-sm text-olive font-semibold mb-6">
          R$ {{ selectedItem.price.toFixed(2).replace('.', ',') }}
        </p>
        <div v-else class="mb-6"></div>

        <!-- PIX QR Code Container -->
        <div class="bg-sand p-5 rounded-2xl border border-sage-light inline-block mb-6 shadow-inner">
          <svg class="w-40 h-40 mx-auto" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="16" fill="#FAF7F2"/>
            <rect x="8" y="8" width="28" height="28" rx="6" fill="#2C3525"/>
            <rect x="12" y="12" width="20" height="20" rx="4" fill="#FAF7F2"/>
            <rect x="16" y="16" width="12" height="12" rx="2" fill="#596C42"/>
            
            <rect x="64" y="8" width="28" height="28" rx="6" fill="#2C3525"/>
            <rect x="68" y="12" width="20" height="20" rx="4" fill="#FAF7F2"/>
            <rect x="72" y="16" width="12" height="12" rx="2" fill="#596C42"/>
            
            <rect x="8" y="64" width="28" height="28" rx="6" fill="#2C3525"/>
            <rect x="12" y="68" width="20" height="20" rx="4" fill="#FAF7F2"/>
            <rect x="16" y="72" width="12" height="12" rx="2" fill="#596C42"/>

            <rect x="42" y="12" width="10" height="10" rx="2" fill="#D4AF37"/>
            <rect x="42" y="28" width="16" height="8" rx="2" fill="#596C42"/>
            <rect x="12" y="42" width="12" height="10" rx="2" fill="#2C3525"/>
            <rect x="28" y="42" width="16" height="16" rx="4" fill="#A9B79B"/>
            <rect x="48" y="48" width="24" height="8" rx="2" fill="#2C3525"/>
            <rect x="78" y="42" width="10" height="16" rx="2" fill="#D4AF37"/>
            <rect x="42" y="68" width="16" height="16" rx="4" fill="#2C3525"/>
            <rect x="64" y="78" width="24" height="8" rx="2" fill="#596C42"/>
          </svg>
        </div>

        <!-- Account Info -->
        <div class="bg-sand p-4 rounded-xl border border-sage-light text-left mb-6 text-xs space-y-2">
          <div class="flex justify-between items-center">
            <span class="text-wood font-medium">Chave PIX:</span>
            <span class="font-mono text-moss font-semibold select-all text-sm">{{ pixKey }}</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-wood font-medium">Titular:</span>
            <span class="text-moss font-semibold">{{ pixHolder }}</span>
          </div>
        </div>

        <!-- Copy Button -->
        <button 
          @click="copyPixKey"
          class="w-full py-3.5 px-6 bg-olive hover:bg-moss text-white font-montserrat text-xs tracking-[2px] uppercase font-semibold rounded-full border border-olive transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
        >
          <svg v-if="!isCopied" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="9" y="9" width="13" height="13" rx="2" stroke-linecap="round" stroke-width="1.5"/>
            <path stroke-linecap="round" stroke-width="1.5" d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1" />
          </svg>
          <svg v-else class="w-4 h-4 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <span>{{ isCopied ? 'Chave PIX Copiada!' : 'Copiar Chave PIX' }}</span>
        </button>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  selectedItem: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])

const pixKey = '123.456.789-00'
const pixHolder = 'Noiva Demonstração'
const isCopied = ref(false)

const close = () => {
  isCopied.value = false
  emit('close')
}

const copyPixKey = () => {
  navigator.clipboard.writeText(pixKey).then(() => {
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2500)
  }).catch(() => {
    // Fallback
    const el = document.createElement('textarea')
    el.value = pixKey
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2500)
  })
}
</script>
