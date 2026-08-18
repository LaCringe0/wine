<template>
  <section class="w-full">
    <HeaderComponent />

    <div class="bg-[linear-gradient(rgba(0,0,0,0.46),rgba(0,0,0,0.46)),url('/src/assets/weinBG.png')] w-full min-h-[calc(100vh-132px)] sm:min-h-[calc(100vh-72px)] bg-cover bg-center flex items-center justify-center text-white px-4 sm:px-6">
      <div class="text-center max-w-2xl">
        <h1 class="mb-6 text-4xl sm:text-5xl lg:text-6xl font-normal font-sans leading-tight lg:leading-[67.20px]">Unsere erlesene Weinkollektion</h1>
        <p class="mb-8 text-base sm:text-lg font-normal font-sans leading-7 text-white/90">Von den sonnenverw&ouml;hnten H&auml;ngen des Neusiedler Sees direkt in Ihren Kelch. Entdecken Sie charakterstarke Weine mit unverkennbarer Mineralit&auml;t und leidenschaftlicher Tiefe.</p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#highlights" class=" inline-flex min-h-12 items-center justify-center bg-white px-7 text-sm font-semibold text-wine-dark transition-all ease-in duration-150 translate-0 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_32px_rgba(255,255,255,0.18)]">Highlights ansehen</a>
          <button type="button" class=" inline-flex min-h-12 items-center justify-center border border-white/70 px-7 text-sm font-semibold text-white transition-all ease-in duration-150 translate-0 hover:-translate-y-0.5 hover:bg-white hover:text-wine-dark hover:shadow-[0_14px_32px_rgba(255,255,255,0.16)]" @click="showBookingModal = true">Verkostung buchen</button>
        </div>
      </div>
    </div>

    <div class="flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:py-28 lg:px-20">
      <h4 class="text-base font-semibold font-sans leading-6 mb-4">Kategorien</h4>
      <h5 class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6 text-center">Drei Farben, unendlich viele Geschichten</h5>
      <p class="text-base sm:text-lg font-normal font-sans leading-7 text-center mb-12 lg:mb-20 max-w-4xl">Ob samtig-schwer, mineralisch-frisch oder sommerlich-belebend, unsere Weine repr&auml;sentieren das handwerkliche Spektrum des Seewinkels.</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 w-full max-w-6xl">
        <div v-for="category in categories" :key="category.name" class="group flex flex-col items-center justify-center p-6 text-center translate-0 transition-all ease-in duration-150 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(2,3,4,0.12)]">
          <img :src="category.image" :alt="category.name" class="mb-8 w-full max-w-xs transition-transform duration-150 ease-in  group-hover:scale-[1.03]">
          <p class="text-2xl lg:text-3xl mb-6 font-normal font-sans leading-tight lg:leading-10 text-pretty">{{ category.name }}</p>
          <span class="text-base font-normal text-pretty font-sans leading-6 text-black/70">{{ category.text }}</span>
        </div>
      </div>
    </div>

    <div id="highlights" class="flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:py-28 lg:px-20">
      <h4 class="text-base font-semibold font-sans leading-6 mb-4">Auswahl</h4>
      <h5 class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6 text-center">Unsere Highlights</h5>
      <p class="text-base sm:text-lg font-normal font-sans leading-7 text-center mb-12 lg:mb-20 max-w-4xl">Ausgezeichnete Tropfen, die das unverwechselbare Terroir unseres Weinguts verk&ouml;rpern.</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 w-full max-w-6xl">
        <div v-for="wine in highlights" :key="wine.name" class="group flex flex-col items-center justify-center p-6 text-center translate-0 transition-all ease-in duration-150 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(2,3,4,0.12)]">
          <img :src="wine.image" :alt="wine.name" class="mb-8 w-full max-w-xs transition-transform duration-150 ease-in  group-hover:scale-[1.03]">
          <p class="text-2xl lg:text-3xl mb-6 font-normal font-sans leading-tight lg:leading-10 text-pretty">{{ wine.name }}</p>
          <span class="text-base font-normal text-pretty font-sans leading-6 text-black/70">{{ wine.meta }}</span>
          <span class="text-xl font-semibold font-sans leading-8 mt-2">{{ wine.price }}</span>
        </div>
      </div>
    </div>

    <div class="bg-gray w-full min-h-screen flex flex-col lg:flex-row items-center justify-center gap-10 text-white px-4 py-16 sm:px-6 lg:px-20 lg:py-20">
      <div class="max-w-2xl lg:mr-10">
        <img src="@/assets/triangle.png" alt="" class="mb-6 w-12 sm:w-auto">
        <h3 class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mt-6 mb-6">Das Klima, der Boden, der See</h3>
        <h4 class="text-base sm:text-lg font-normal leading-7 font-sans mb-6 text-white/85">Unsere Reben wurzeln tief im kargen Schiefer- und Kalkboden des Seewinkels. Der Neusiedler See wirkt als gigantischer W&auml;rmespeicher und reguliert das feine Mikroklima, eine einzigartige Synergie, die man in der feinen Salzigkeit und Komplexit&auml;t unserer Weine schmeckt.</h4>
      </div>
      <img src="@/assets/boden.png" alt="" class="w-full max-w-sm lg:max-w-md">
    </div>

    <div class="bg-[#D9D9D9] px-4 sm:px-6 lg:px-20">
      <div class="pt-4">
        <div>
          <span class="text-lg font-semibold font-sans leading-7 mr-7">01</span>
          <span class="text-lg font-semibold font-sans leading-7">Kulinarik</span>
        </div>
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 py-12 lg:py-20">
          <div class="max-w-[600px]">
            <h5 class="text-base font-semibold font-sans leading-6 mb-4">Speisebegleitung</h5>
            <p class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6">Die Kunst des harmonischen Genusses</p>
            <p class="text-base sm:text-lg font-normal font-sans leading-7">Unsere mineralischen Wei&szlig;weine harmonieren ideal mit fangfrischem Fisch aus dem Neusiedler See, w&auml;hrend die kr&auml;ftigen Zweigelt-Reserven hervorragend zu klassischem Wild- und Schmorbraten passen.</p>
          </div>
          <div class="w-full lg:w-auto overflow-hidden">
            <img src="@/assets/fish.png" alt="" class="w-full max-w-xl transition-transform duration-150 ease-in  hover:scale-[1.03]">
          </div>
        </div>
      </div>
      <div class="pt-4 border-t border-[#B9B9B9]">
        <div>
          <span class="text-lg font-semibold font-sans leading-7 mr-7">02</span>
          <span class="text-lg font-semibold font-sans leading-7">Serviertemperatur</span>
        </div>
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 py-12 lg:py-20">
          <div class="max-w-[600px]">
            <h5 class="text-base font-semibold font-sans leading-6 mb-4">Temperieren</h5>
            <p class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6">Pr&auml;zision bis zum ersten Schluck</p>
            <p class="text-base sm:text-lg font-normal font-sans leading-7">Wei&szlig;wein entfaltet seine feine Frucht am lebendigsten bei k&uuml;hlen 8-10 &deg;C. Unsere komplexen, im Holz gereiften Rotweine atmen am besten bei wohligen 16-18 &deg;C.</p>
          </div>
          <div class="w-full lg:w-auto overflow-hidden">
            <img src="@/assets/flasche.png" alt="" class="w-full max-w-xl transition-transform duration-150 ease-in  hover:scale-[1.03]">
          </div>
        </div>
      </div>
    </div>

    <div class="bg-[linear-gradient(rgba(0,0,0,0.46),rgba(0,0,0,0.46)),url('/src/assets/27.png')] min-h-[360px] lg:h-[436px] bg-cover bg-center flex flex-col items-center justify-center text-white px-4 sm:px-6 lg:px-80">
      <p class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6 text-center">Besuchen Sie unsere Vinothek</p>
      <p class="text-base sm:text-lg font-normal font-sans leading-7 text-center max-w-3xl mb-8">Erleben Sie den Ursprung unserer Weine hautnah in Illmitz. Lassen Sie sich bei einer pers&ouml;nlichen Verkostung durch die Jahrg&auml;nge f&uuml;hren.</p>
      <button type="button" class="inline-flex min-h-12 items-center justify-center bg-white px-7 text-sm font-semibold text-wine-dark transition-all duration-150 ease-in hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_32px_rgba(255,255,255,0.18)]" @click="showBookingModal = true">Termin buchen</button>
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

const categories = ref([
  { name: 'Rotweine', image: require('@/assets/RotWein.png'), text: 'Tiefgr\u00fcndige Cuv\u00e9es und reinsortige Klassiker wie Zweigelt und Blaufr\u00e4nkisch, im gro\u00dfen Holzfass gereift.' },
  { name: 'Wei\u00dfe Weine', image: require('@/assets/WeisseWein.png'), text: 'Mineralisch-frische Cuv\u00e9es und elegante Klassiker wie Sylvaner und Gr\u00fcner Veltliner.' },
  { name: 'Ros\u00e9 Weine', image: require('@/assets/RoseWeine.png'), text: 'Elegante Cuv\u00e9es und fruchtige Klassiker, die den Charakter des Seewinkels widerspiegeln.' }
])

const highlights = ref([
  { name: 'Zweigelt Reserve', image: require('@/assets/zweigeld.png'), meta: '2021 \u00b7 Tiefgr\u00fcndig & Samtig', price: '\u20ac34' },
  { name: 'Gr\u00fcner Veltliner', image: require('@/assets/GrunerVerliener.png'), meta: '2022 \u00b7 Fruchtig & Ausgewogen', price: '\u20ac28' },
  { name: 'Ros\u00e9 vom Schiefer', image: require('@/assets/Rose.png'), meta: '2023 \u00b7 Elegant & Beerig', price: '\u20ac30' }
])
</script>
