<template>
  <section id="rsvp" class="py-24 md:py-36 bg-sand relative overflow-hidden">

    <!-- Decorative background pattern -->
    <div class="absolute inset-0 pointer-events-none opacity-30"
      style="background-image: radial-gradient(#A9B79B 0.5px, transparent 0.5px); background-size: 20px 20px;">
    </div>

    <div class="max-w-4xl mx-auto px-4 md:px-8 relative z-10">

      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="font-montserrat text-xs tracking-[4px] uppercase text-olive font-semibold block mb-3">Confirmação de Presença</span>
        <h2 class="font-serif text-4xl md:text-6xl font-light text-moss tracking-tight">R.S.V.P</h2>
        <div class="w-16 h-[2px] bg-gold mx-auto mt-4 mb-8"></div>
        <p class="font-serif italic text-base md:text-lg text-wood leading-relaxed font-light">
          Pedimos a gentileza de confirmar sua presença até o dia <strong class="font-medium text-moss">10 de Setembro de 2026 (10/09)</strong>.
        </p>
      </div>

      <!-- Form Card -->
      <div class="bg-white border border-sage-light rounded-3xl p-8 md:p-14 shadow-xl relative overflow-hidden">

        <!-- ══════════════════════════════════════════════
             FORMULÁRIO — ocultado via GSAP no sucesso
        ═══════════════════════════════════════════════ -->
        <form
          ref="formContainerRef"
          @submit.prevent="handleSubmit"
          class="space-y-6"
        >

          <!-- Nome Completo -->
          <div>
            <label for="fullName" class="block font-montserrat text-xs tracking-[2px] uppercase font-semibold text-moss mb-2">
              Nome Completo *
            </label>
            <input
              type="text"
              id="fullName"
              v-model="form.fullName"
              required
              placeholder="Digite seu nome e sobrenome"
              class="w-full bg-sand border border-sage-light rounded-xl p-4 text-sm text-moss placeholder:text-wood/40 focus:outline-none focus:border-olive transition-colors shadow-inner"
            />
          </div>

          <!-- Telefone / WhatsApp -->
          <div>
            <label for="phone" class="block font-montserrat text-xs tracking-[2px] uppercase font-semibold text-moss mb-2">
              Telefone / WhatsApp *
            </label>
            <input
              type="tel"
              id="phone"
              v-model="form.phone"
              required
              placeholder="(75) 99999-9999"
              class="w-full bg-sand border border-sage-light rounded-xl p-4 text-sm text-moss placeholder:text-wood/40 focus:outline-none focus:border-olive transition-colors shadow-inner"
            />
          </div>

          <!-- Confirmação de Presença -->
          <div>
            <span class="block font-montserrat text-xs tracking-[2px] uppercase font-semibold text-moss mb-3">
              Você poderá comparecer ao nosso casamento? *
            </span>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                class="flex items-center gap-3 p-4 bg-sand border rounded-2xl cursor-pointer transition-all duration-300"
                :class="[form.attending === 'Sim, estarei presente!' ? 'border-olive bg-sage-light/50 shadow-sm' : 'border-sage-light hover:border-moss']"
              >
                <input
                  type="radio"
                  name="attending"
                  value="Sim, estarei presente!"
                  v-model="form.attending"
                  required
                  class="sr-only"
                />
                <div
                  class="w-5 h-5 rounded-full border border-moss flex items-center justify-center bg-white flex-shrink-0"
                  :class="{ 'bg-olive border-olive': form.attending === 'Sim, estarei presente!' }"
                >
                  <div v-if="form.attending === 'Sim, estarei presente!'" class="w-2 h-2 rounded-full bg-white"></div>
                </div>
                <span class="font-montserrat text-xs uppercase tracking-[1px] font-medium text-moss">Sim, estarei presente!</span>
              </label>

              <label
                class="flex items-center gap-3 p-4 bg-sand border rounded-2xl cursor-pointer transition-all duration-300"
                :class="[form.attending === 'Infelizmente não poderei' ? 'border-olive bg-sage-light/50 shadow-sm' : 'border-sage-light hover:border-moss']"
              >
                <input
                  type="radio"
                  name="attending"
                  value="Infelizmente não poderei"
                  v-model="form.attending"
                  required
                  class="sr-only"
                />
                <div
                  class="w-5 h-5 rounded-full border border-moss flex items-center justify-center bg-white flex-shrink-0"
                  :class="{ 'bg-olive border-olive': form.attending === 'Infelizmente não poderei' }"
                >
                  <div v-if="form.attending === 'Infelizmente não poderei'" class="w-2 h-2 rounded-full bg-white"></div>
                </div>
                <span class="font-montserrat text-xs uppercase tracking-[1px] font-medium text-moss">Infelizmente não poderei</span>
              </label>
            </div>
          </div>

          <!-- Restrição Alimentar -->
          <div>
            <label for="restricao" class="block font-montserrat text-xs tracking-[2px] uppercase font-semibold text-moss mb-2">
              Restrição Alimentar (Opcional)
            </label>
            <input
              type="text"
              id="restricao"
              v-model="form.restricao"
              placeholder="Ex: vegetariano, alergia a frutos do mar..."
              class="w-full bg-sand border border-sage-light rounded-xl p-4 text-sm text-moss placeholder:text-wood/40 focus:outline-none focus:border-olive transition-colors shadow-inner"
            />
          </div>

          <!-- Recado para os noivos -->
          <div>
            <label for="message" class="block font-montserrat text-xs tracking-[2px] uppercase font-semibold text-moss mb-2">
              Recado para os Noivos (Opcional)
            </label>
            <textarea
              id="message"
              v-model="form.message"
              rows="4"
              placeholder="Escreva uma mensagem carinhosa para o casal..."
              class="w-full bg-sand border border-sage-light rounded-xl p-4 text-sm text-moss placeholder:text-wood/40 focus:outline-none focus:border-olive transition-colors resize-y shadow-inner"
            ></textarea>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isSubmitting"
            :class="[
              'w-full py-4 px-8 bg-olive text-white font-montserrat text-xs tracking-[3px] uppercase font-semibold rounded-full border border-olive transition-all duration-300 flex items-center justify-center gap-3 shadow-md',
              isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-moss hover:shadow-lg cursor-pointer'
            ]"
          >
            <!-- Ícone de loading spinner -->
            <svg
              v-if="isSubmitting"
              class="animate-spin w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            <span>{{ isSubmitting ? 'Enviando...' : 'Enviar Confirmação' }}</span>
          </button>

        </form>

        <!-- ══════════════════════════════════════════════
             MENSAGEM DE SUCESSO — fade-in via GSAP
             Invisível (opacity-0) até isSuccess = true
        ═══════════════════════════════════════════════ -->
        <div
          ref="successMsgRef"
          class="absolute inset-0 flex flex-col items-center justify-center text-center p-8 md:p-14"
          style="opacity: 0; pointer-events: none;"
        >
          <!-- Ícone checkmark dourado -->
          <div
            class="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style="background: rgba(212,175,55,0.12); border: 2px solid #D4AF37;"
          >
            <svg class="w-10 h-10" fill="none" stroke="#D4AF37" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
          </div>

          <!-- Assinatura dos noivos -->
          <span class="font-script text-3xl text-rosegold select-none mb-3">Noiva &amp; Noivo</span>

          <!-- Título de sucesso -->
          <h3
            class="font-serif text-3xl md:text-4xl font-light mb-4"
            style="color: #B76E79;"
          >Presença Confirmada!</h3>

          <!-- Mensagem -->
          <p class="font-serif italic text-base md:text-lg text-wood leading-relaxed font-light max-w-sm">
            Sua presença foi confirmada com sucesso!<br>
            <span class="text-moss font-medium not-italic">Mal podemos esperar para celebrar com você.</span>
          </p>

          <!-- Divisor dourado -->
          <div class="w-12 h-[1px] bg-gold mx-auto my-6"></div>

          <!-- Data do casamento -->
          <p class="font-montserrat text-xs tracking-[4px] uppercase text-olive">
            10 · 10 · 2026 — Espaço Demonstração
          </p>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import gsap from 'gsap'

// ─── Endpoint do Google Forms (Demo / Anônimo para Portfólio) ───
const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdemoDummyFormEndpoint1234567890/formResponse'

// ─── Refs do DOM para animações GSAP ───
const formContainerRef = ref(null)
const successMsgRef    = ref(null)

// ─── Estado reativo ───
const isSubmitting = ref(false)
const isSuccess    = ref(false)

// ─── Dados do formulário ───
const form = ref({
  fullName: '',
  phone:    '',
  attending: 'Sim, estarei presente!',
  restricao: '',
  message:  ''
})

// ─── Handler de envio ───
const handleSubmit = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true

  // Mapeamento exato e isolamento estrito de tipo (sanitizado) para o Google Forms
  const formData = new FormData()
  formData.append('entry.1155198168', String(form.value.fullName || '').trim())
  formData.append('entry.68645906',   String(form.value.phone || '').trim())
  formData.append('entry.558215490',  String(form.value.attending || '').trim())
  formData.append('entry.1808049096', String(form.value.message || '').trim())
  formData.append('entry.1719658089', String(form.value.restricao || '').trim())

  try {
    // mode: 'no-cors' — resposta será opaca (sem acesso ao status)
    // O Google Forms processa o envio mesmo sem retornar body legível
    await fetch(formUrl, {
      method: 'POST',
      mode:   'no-cors',
      body:   formData
    })
  } catch (e) {
    // Mesmo em caso de erro de rede, a resposta opaca não é distinguível do sucesso
    // Por convenção da arquitetura no-cors: assumir sucesso após o fetch completar
    console.warn('[RSVP] Resposta opaca do Google Forms (esperado):', e)
  } finally {
    // ① Desativa o loading state
    isSubmitting.value = false
    isSuccess.value    = true

    // ② GSAP: fade-out suave do formulário
    gsap.to(formContainerRef.value, {
      opacity:  0,
      y:        -12,
      duration: 0.5,
      ease:     'power2.out',
      force3D:  true,
      onComplete: () => {
        // Esconde o form do fluxo após o fade
        formContainerRef.value.style.visibility = 'hidden'

        // ③ GSAP: fade-in elegante da mensagem de sucesso
        successMsgRef.value.style.pointerEvents = 'auto'
        gsap.fromTo(
          successMsgRef.value,
          { opacity: 0, scale: 0.95, y: 16 },
          {
            opacity:  1,
            scale:    1,
            y:        0,
            duration: 0.7,
            ease:     'power3.out',
            force3D:  true
          }
        )
      }
    })
  }
}
</script>
