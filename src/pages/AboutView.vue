<template>
  <section class="w-full">
    <HeaderComponent />

    <div class="bg-[linear-gradient(rgba(0,0,0,0.46),rgba(0,0,0,0.46)),url('/src/assets/lake.png')] w-full min-h-[calc(100vh-132px)] sm:min-h-[calc(100vh-72px)] bg-cover bg-center flex items-center justify-center text-white px-4 sm:px-6">
      <div class="text-center max-w-2xl">
        <h1 class="mb-6 text-4xl sm:text-5xl lg:text-6xl font-normal font-sans leading-tight lg:leading-[67.20px]">Generationen im Einklang mit der Natur</h1>
        <p class="mb-8 text-base sm:text-lg font-normal font-sans leading-7 text-white/90">Die Familie Christ bewirtschaftet die sandigen, mineralstoffreichen B&ouml;den des Seewinkels seit &uuml;ber einem Jahrhundert. Unsere Mission ist einfach: die reine Kraft des Sees und des Terroirs unverf&auml;lscht in die Flasche zu bringen.</p>
        <button type="button" class=" inline-flex min-h-12 items-center justify-center bg-white px-7 text-sm font-semibold text-wine-dark transition-all duration-150 ease-in hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_32px_rgba(255,255,255,0.18)]" @click="showBookingModal = true">Termin buchen</button>
      </div>
    </div>

    <div class="bg-gray w-full min-h-screen flex flex-col lg:flex-row items-center justify-center gap-10 text-white px-4 py-16 sm:px-6 lg:px-20 lg:py-20">
      <div class="max-w-2xl lg:mr-10">
        <img src="@/assets/triangle.png" alt="" class="mb-6 w-12 sm:w-auto">
        <h3 class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mt-6 mb-6">Weniger eingreifen, mehr zuh&ouml;ren</h3>
        <h4 class="text-base sm:text-lg font-normal leading-7 font-sans mb-6 text-white/85">F&uuml;r uns ist hervorragender Wein kein Produkt des Zufalls, sondern das Ergebnis tiefen Respekts vor der Natur. Im Keller lassen wir den Mosten Zeit zur Spontang&auml;rung. Kein Sch&ouml;nen, keine &uuml;berm&auml;&szlig;ige Filtration, nur die ehrliche Balance aus Schiefer, Salzluft und Sonne.</h4>
      </div>
      <img src="@/assets/grape.png" alt="" class="w-full max-w-sm lg:max-w-md">
    </div>

    <div class="flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:py-28 lg:px-20">
      <h4 class="text-base font-semibold font-sans leading-6 mb-4">Unsere Grunds&auml;tze</h4>
      <h5 class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6 text-center">Die drei S&auml;ulen unserer Philosophie</h5>
      <p class="text-base sm:text-lg font-normal font-sans leading-7 text-center mb-12 lg:mb-20 max-w-4xl">Was uns antreibt und wie wir arbeiten, jeden Tag auf ein Neues im Rhythmus des Jahreskreises.</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 w-full max-w-6xl">
        <div class="flex flex-col items-center justify-center p-5 translate-0 transition-transform ease-in duration-150 hover:-translate-y-1">
          <img src="@/assets/handArbeit.png" alt="" class="mb-8 w-full max-w-xs">
          <p class="text-2xl lg:text-3xl mb-6 font-normal font-sans leading-tight lg:leading-10 text-center text-pretty">Achtsame Handarbeit</p>
          <span class="text-center text-base font-normal text-pretty font-sans leading-6 text-black/70">Vom sanften Rebschnitt im eisigen Winter bis zur selektiven Lese im goldenen Herbst: Nur das feinf&uuml;hlige Gesp&uuml;r menschlicher H&auml;nde sichert unsere kompromisslose Qualit&auml;t.</span>
        </div>
        <div class="flex flex-col items-center p-5 translate-0 transition-transform ease-in duration-150 hover:-translate-y-1">
          <img src="@/assets/lbrise.png" alt="" class="mb-8 w-full max-w-xs">
          <p class="text-2xl lg:text-3xl mb-6 font-normal font-sans leading-tight lg:leading-10 text-center text-pretty">Lebendige Biodiversit&auml;t</p>
          <span class="text-center text-base font-normal text-pretty font-sans leading-6 text-black/70">Wir f&ouml;rdern Begr&uuml;nung, n&uuml;tzliche Insekten und ein aktives Bodenleben. Nur auf einem biologisch intakten Boden wachsen tiefgr&uuml;ndige Weine voller Spannung.</span>
        </div>
        <div class="flex flex-col items-center justify-center p-5 translate-0 transition-transform ease-in duration-150 hover:-translate-y-1">
          <img src="@/assets/keller2.png" alt="" class="mb-8 w-full max-w-xs">
          <p class="text-2xl lg:text-3xl mb-6 font-normal font-sans leading-tight lg:leading-10 text-center text-pretty">Geduld im Keller</p>
          <span class="text-center text-base font-normal text-pretty font-sans leading-6 text-black/70">Wir zwingen dem Wein keine k&uuml;nstliche Eile auf. Spontang&auml;rung und ein monatelanges, ungest&ouml;rtes Lager auf der Hefe geben unseren Weinen Struktur und Langlebigkeit.</span>
        </div>
      </div>
    </div>

    <div class="bg-[linear-gradient(rgba(0,0,0,0.46),rgba(0,0,0,0.46)),url('/src/assets/company.png')] min-h-[360px] lg:h-[436px] bg-cover bg-center flex flex-col items-center justify-center text-white px-4 sm:px-6 lg:px-80">
      <p class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6 text-center">Kommen Sie an den See</p>
      <p class="text-base sm:text-lg font-normal font-sans leading-7 text-center max-w-3xl mb-8">Sp&uuml;ren Sie den Schiefer unter Ihren F&uuml;&szlig;en und den Wind vom Wasser. Verkosten Sie die Landschaft direkt in unserem Keller in Illmitz.</p>
      <button type="button" class=" inline-flex min-h-12 items-center justify-center bg-white px-7 text-sm font-semibold text-wine-dark transition-all duration-150 ease-in hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_32px_rgba(255,255,255,0.18)]" @click="showBookingModal = true">Besuch planen</button>
    </div>

    <FooterComponent />
    <BookingModal v-model="showBookingModal" />
  </section>
</template>

<script setup lang="js">
import { ref } from 'vue'
import FooterComponent from '../components/footer.vue'
import HeaderComponent from '../components/header.vue'
import BookingModal from '../components/BookingModal.vue'

const showBookingModal = ref(false)
</script>
