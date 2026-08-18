<template>
  <Transition name="modal-fade">
    <div v-if="modelValue" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm" @click.self="closeModal">
      <Transition name="modal-panel" appear>
        <div class="w-full max-w-2xl bg-white text-wine-dark shadow-[0_30px_90px_rgba(0,0,0,0.32)]">
          <div class="flex items-start justify-between gap-6 border-b border-black/10 p-6 sm:p-8">
            <div>
              <p class="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-black/50">Vinothek</p>
              <h2 class="text-3xl sm:text-4xl font-normal leading-tight">Termin f&uuml;r Verkostung</h2>
            </div>
            <button type="button" class="smooth-action inline-flex h-10 w-10 shrink-0 items-center justify-center border border-black/15 text-2xl leading-none hover:border-wine-dark hover:bg-wine-dark hover:text-white" aria-label="Modal schliessen" @click="closeModal">&times;</button>
          </div>

          <form class="grid gap-5 p-6 sm:p-8" @submit.prevent="submitForm">
            <div class="grid gap-5 sm:grid-cols-2">
              <label class="grid gap-2 text-sm font-semibold">
                Name
                <input v-model="form.name" class="min-h-12 border border-black/15 px-4 font-normal outline-none transition-colors duration-300 focus:border-wine-dark" type="text" placeholder="Max Mustermann" required>
              </label>
              <label class="grid gap-2 text-sm font-semibold">
                E-Mail
                <input v-model="form.email" class="min-h-12 border border-black/15 px-4 font-normal outline-none transition-colors duration-300 focus:border-wine-dark" type="email" placeholder="max@email.at" required>
              </label>
            </div>  

            <div class="grid gap-5 sm:grid-cols-2">
              <label class="grid gap-2 text-sm font-semibold">
                Datum
                <input v-model="form.date" class="min-h-12 border border-black/15 px-4 font-normal outline-none transition-colors duration-300 focus:border-wine-dark" type="date" required>
              </label>
              <label class="grid gap-2 text-sm font-semibold">
                Personen
                <select v-model="form.guests" class="min-h-12 border border-black/15 bg-white px-4 font-normal outline-none transition-colors duration-300 focus:border-wine-dark">
                  <option>2 Personen</option>
                  <option>3 Personen</option>
                  <option>4 Personen</option>
                  <option>5+ Personen</option>
                </select>
              </label>
            </div>

            <label class="grid gap-2 text-sm font-semibold">
              Wunsch
              <textarea v-model="form.message" class="min-h-28 resize-none border border-black/15 px-4 py-3 font-normal outline-none transition-colors duration-300 focus:border-wine-dark" placeholder="Verkostung, Kellerf&uuml;hrung oder besondere Jahrg&auml;nge"></textarea>
            </label>

            <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-sm leading-5 text-black/55">Wir melden uns pers&ouml;nlich mit einer Best&auml;tigung.</p>
              <button type="submit" class="smooth-action inline-flex min-h-12 items-center justify-center bg-wine-dark px-7 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_12px_28px_rgba(2,3,4,0.22)]">Anfrage senden</button>
            </div>

            <p v-if="submitted" class="border border-wine-dark/20 bg-wine-dark/5 px-4 py-3 text-sm font-semibold text-wine-dark">Danke, die Terminanfrage ist vorbereitet.</p>
          </form>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script lang="js">
export default {
  name: 'BookingModal',
  props: {
    modelValue: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      submitted: false,
      form: {
        name: '',
        email: '',
        date: '',
        guests: '2 Personen',
        message: ''
      }
    }
  },
  methods: {
    closeModal() {
      this.$emit('update:modelValue', false)
    },
    submitForm() {
      this.submitted = true
    }
  }
}
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-panel-enter-active,
.modal-panel-leave-active {
  transition: opacity 520ms cubic-bezier(0.16, 1, 0.3, 1), transform 520ms cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-panel-enter-from,
.modal-panel-leave-to {
  opacity: 0;
  transform: translateY(24px) scale(0.96);
}
</style>
