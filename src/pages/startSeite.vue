<template>
  <section class="w-full">
    <HeaderComponent />

    <div class="bg-[linear-gradient(rgba(0,0,0,0.46),rgba(0,0,0,0.46)),url('/src/assets/field.png')] w-full min-h-[calc(100vh-132px)] sm:min-h-[calc(100vh-72px)] bg-cover bg-center flex items-center justify-center text-white px-4 sm:px-6">
      <div class="text-center max-w-2xl">
        <h1 class="mb-6 text-4xl sm:text-5xl lg:text-6xl font-normal font-sans leading-tight lg:leading-[67.20px]">Wo der See den Wein k&uuml;sst</h1>
        <p class="mb-8 text-base sm:text-lg font-normal font-sans leading-7 text-white/90">Die Essenz des Neusiedler Sees, eingefangen in jeder Flasche. Entdecken Sie Weine von purer Spannung und mineralischer Tiefe.</p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <router-link to="/wine" class="inline-flex min-h-12 items-center justify-center bg-white px-7 text-sm font-semibold text-wine-dark translate-y-0 transition-all duration-100 ease-in hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_32px_rgba(255,255,255,0.18)]">Kollektion entdecken</router-link>
          <button type="button" class="inline-flex min-h-12 items-center justify-center border border-white/70 px-7 text-sm font-semibold text-white translate-y-0 transition-all duration-100 ease-in hover:-translate-y-0.5 hover:bg-white hover:text-wine-dark hover:shadow-[0_14px_32px_rgba(255,255,255,0.16)]" @click="showBookingModal = true">Termin buchen</button>
        </div>
      </div>
    </div>

    <div class="bg-gray w-full min-h-screen flex flex-col lg:flex-row items-center justify-center gap-10 text-white px-4 py-16 sm:px-6 lg:px-20 lg:py-20">
      <div class="max-w-2xl lg:mr-10">
        <img src="@/assets/triangle.png" alt="" class="mb-6 w-12 sm:w-auto">
        <h3 class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mt-6 mb-6">Die Handschrift eines besonderen Bodens</h3>
        <h4 class="text-base sm:text-lg font-normal leading-7 font-sans mb-6 text-white/85">Familie Christ lebt den Weinbau seit Generationen. Unsere Arbeit ist ein stilles Gespr&auml;ch mit dem Schiefer und dem Kalk, eine Suche nach dem ehrlichen Geschmack der Landschaft.</h4>
      </div>
      <img src="@/assets/grape.png" alt="" class="w-full max-w-sm lg:max-w-md">
    </div>

    <div class="py-16 px-4 sm:px-6 lg:py-28 lg:px-20 flex flex-col items-center justify-center">
      <h4 class="text-base mb-4 font-semibold font-sans leading-6 text-center">Auswahl</h4>
      <h2 class="text-3xl sm:text-4xl lg:text-5xl mb-4 font-normal font-sans leading-tight lg:leading-[57.60px] text-center">Weine</h2>
      <h3 class="text-base sm:text-lg font-normal font-sans leading-7 text-center mb-12 lg:mb-20 max-w-4xl">Pr&auml;zise Weine mit Charakter, direkt aus unserem Keller in Illmitz.</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-12 lg:gap-y-16 mt-8 w-full max-w-6xl">
        <div v-for="wine in wines" :key="wine.id" class="wine-card group flex flex-col items-center text-center p-6 transition-all duration-300 ease-out translate-y-0 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(2,3,4,0.12)]">
          <img :src="wine.image" :alt="wine.name" class="mb-4 max-h-72 w-auto transition-transform duration-300 ease-out scale-100 hover:scale-105 will-change-transform">
          <h4 class="text-lg font-semibold font-sans leading-7">{{ wine.name }}</h4>
          <p class="mb-2 text-sm font-normal font-sans leading-5 text-black/65">{{ wine.year }}</p>
          <p class="text-xl font-semibold font-sans leading-8">{{ wine.price }} €</p>
        </div>
      </div>
    </div>

    <div class="flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:py-28 lg:px-20">
      <h4 class="text-base font-semibold font-sans leading-6 mb-4">Versprechen</h4>
      <h5 class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6 text-center">Drei S&auml;ulen f&uuml;r einen gro&szlig;en Wein</h5>
      <p class="text-base sm:text-lg font-normal font-sans leading-7 text-center mb-12 lg:mb-20 max-w-4xl">Gro&szlig;e Weine entstehen nicht im Keller, sondern im Weinberg. Wir begleiten sie nur mit Geduld und handwerklichem K&ouml;nnen.</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 w-full max-w-6xl">
        <div class="flex flex-col items-center justify-center p-5 transition-transform duration-300 ease-out translate-y-0 hover:-translate-y-1">
          <img src="@/assets/natur.png" alt="" class="mb-8 w-full max-w-xs">
          <p class="text-2xl lg:text-3xl mb-6 font-normal font-sans leading-tight lg:leading-10 text-center text-pretty">Die Stille des nachhaltigen Anbaus</p>
          <span class="text-center text-base font-normal text-pretty font-sans leading-6 text-black/70">Wir arbeiten mit der Natur, nicht gegen sie. Unsere B&ouml;den leben, und das schmeckt man.</span>
        </div>
        <div class="flex flex-col items-center p-5 transition-transform duration-300 ease-out translate-y-0 hover:-translate-y-1">
          <img src="@/assets/trauben.png" alt="" class="mb-8 w-full max-w-xs">
          <p class="text-2xl lg:text-3xl mb-6 font-normal font-sans leading-tight lg:leading-10 text-center text-pretty">Die Pr&auml;zision der Handarbeit</p>
          <span class="text-center text-base font-normal text-pretty font-sans leading-6 text-black/70">Jede Traube wird von Hand gelesen und selektiert. Nur das Beste ist gut genug.</span>
        </div>
        <div class="flex flex-col items-center justify-center p-5 transition-transform duration-300 ease-out translate-y-0 hover:-translate-y-1">
          <img src="@/assets/Terroirs.png" alt="" class="mb-8 w-full max-w-xs">
          <p class="text-2xl lg:text-3xl mb-6 font-normal font-sans leading-tight lg:leading-10 text-center text-pretty">Die Seele des &ouml;sterreichischen Terroirs</p>
          <span class="text-center text-base font-normal text-pretty font-sans leading-6 text-black/70">Der Neusiedler See und der uralte Schiefer pr&auml;gen unsere Weine. Sie sind unverwechselbar.</span>
        </div>
      </div>
    </div>

    <div class="bg-[#D9D9D9] px-4 sm:px-6 lg:px-20">
      <div class="pt-4 border-t border-[#B9B9B9]">
        <div>
          <span class="text-lg font-semibold font-sans leading-7 mr-7">01</span>
          <span class="text-lg font-semibold font-sans leading-7">Handlese</span>
        </div>
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 py-12 lg:py-20">
          <div class="max-w-[600px]">
            <h5 class="text-base font-semibold font-sans leading-6 mb-4">Prozess</h5>
            <p class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6">Der Beginn im goldenen Morgenlicht</p>
            <p class="text-base sm:text-lg font-normal font-sans leading-7">Wir lesen fr&uuml;h am Morgen, wenn die Beeren noch k&uuml;hl sind. Jede Traube wird im Weinberg streng selektiert, nur das perfekte Gut findet den Weg in die Kiste.</p>
          </div>
          <div class="w-full lg:w-auto overflow-hidden">
            <img src="@/assets/morgenlicht.png" alt="" class="w-full max-w-xl transition-transform duration-200 ease-in-out hover:scale-[1.03]">
          </div>
        </div>
      </div>
      <div class="pt-4 border-t border-[#B9B9B9]">
        <div>
          <span class="text-lg font-semibold font-sans leading-7 mr-7">02</span>
          <span class="text-lg font-semibold font-sans leading-7">Vinifikation</span>
        </div>
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 py-12 lg:py-20">
          <div class="max-w-[600px]">
            <h5 class="text-base font-semibold font-sans leading-6 mb-4">Prozess</h5>
            <p class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6">Die stille Arbeit im Keller</p>
            <p class="text-base sm:text-lg font-normal font-sans leading-7">Spontang&auml;rung und langer Kontakt mit der Hefe. Wir greifen kaum ein, wir lassen der Zeit ihren Lauf. So entsteht Spannung und Textur.</p>
          </div>
          <div class="w-full lg:w-auto overflow-hidden">
            <img src="@/assets/keller.png" alt="" class="w-full max-w-xl transition-transform duration-200 ease-in-out hover:scale-[1.03]">
          </div>
        </div>
      </div>
      <div class="pt-4 border-t border-[#B9B9B9]">
        <div>
          <span class="text-lg font-semibold font-sans leading-7 mr-7">03</span>
          <span class="text-lg font-semibold font-sans leading-7">Reifung</span>
        </div>
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 py-12 lg:py-20">
          <div class="max-w-[600px]">
            <h5 class="text-base font-semibold font-sans leading-6 mb-4">Prozess</h5>
            <p class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6">Geduld im Holz und auf der Flasche</p>
            <p class="text-base sm:text-lg font-normal font-sans leading-7">Die Weine reifen im gro&szlig;en Holzfass und sp&auml;ter auf der Flasche. Erst wenn sie bereit sind, geben wir sie frei. Nicht einen Tag fr&uuml;her.</p>
          </div>
          <div class="w-full lg:w-auto overflow-hidden">
            <img src="@/assets/reifung.png" alt="" class="w-full max-w-xl transition-transform duration-200 ease-in-out hover:scale-[1.03]">
          </div>
        </div>
      </div>
    </div>

    <div class="w-full py-16 px-4 sm:px-6 lg:py-28 lg:px-20">
      <Swiper :slides-per-view="1" :space-between="30" :loop="true" :modules="swiperModules" navigation pagination class="swiper">
        <SwiperSlide v-for="review in reviews" :key="review.id" class="review-card flex flex-col items-center text-center px-10 sm:px-14">
          <p class="text-xl font-semibold font-sans leading-8 flex mb-8">
            <img v-for="star in review.star" :key="'filled-' + star" src="@/assets/star.svg" alt="star" class="w-5 h-5 sepia saturate-[1000%] hue-rotate-[15deg] brightness-[1]">
            <img v-for="star in (5 - review.star)" :key="'empty-' + star" src="@/assets/star.svg" alt="empty star" class="w-5 h-5 opacity-20">
          </p>
          <p class="mb-8 text-base sm:text-lg font-normal font-sans leading-7 max-w-3xl">"{{ review.text }}"</p>
          <div class="flex flex-col sm:flex-row items-center gap-5">
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0">
              <img :src="review.image" :alt="review.name" class="w-16 h-16">
              <div class="flex flex-col items-center sm:items-start justify-center h-full sm:ml-5 sm:pr-5 sm:border-r border-[#020304]">
                <h4 class="text-lg font-semibold font-sans leading-7">{{ review.name }}</h4>
                <p class="text-sm font-normal font-sans leading-5 text-black/65">{{ review.c }}</p>
              </div>
            </div>
            <img src="@/assets/webflou.png" alt="" class="sm:ml-5">
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <div class="bg-[linear-gradient(rgba(0,0,0,0.46),rgba(0,0,0,0.46)),url('/src/assets/company.png')] min-h-[360px] lg:h-[436px] bg-cover bg-center flex flex-col items-center justify-center text-white px-4 sm:px-6 lg:px-80">
      <p class="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans leading-tight lg:leading-[57.60px] mb-6 text-center">Kommen Sie an den See</p>
      <p class="text-base sm:text-lg font-normal font-sans leading-7 text-center max-w-3xl mb-8">Sp&uuml;ren Sie den Schiefer unter Ihren F&uuml;&szlig;en und den Wind vom Wasser. Verkosten Sie die Landschaft direkt in unserem Keller in Illmitz.</p>
      <button type="button" class="inline-flex min-h-12 items-center justify-center bg-white px-7 text-sm font-semibold text-wine-dark transition-all duration-100 ease-in hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_32px_rgba(255,255,255,0.18)]" @click="showBookingModal = true">Besuch planen</button>
    </div>

    <FooterComponent />
    <BookingModal v-model="showBookingModal" />
  </section>
</template>

<script setup lang="js">
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper/modules'
import HeaderComponent from '../components/header.vue'
import FooterComponent from '../components/footer.vue'
import BookingModal from '../components/BookingModal.vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const showBookingModal = ref(false)
const swiperModules = [Navigation, Pagination]

const wines = ref([
  { id: 1, name: 'Ried Neuberg', image: require('@/assets/neuberg.png'), price: 42, year: 2022 },
  { id: 2, name: 'Seewinkel', image: require('@/assets/seewinkel.png'), price: 38, year: 2021 },
  { id: 3, name: 'Alte Reben', image: require('@/assets/altereben.png'), price: 45, year: 2020 },
  { id: 4, name: 'Kalk & Schiefer', image: require('@/assets/kalkschierer.png'), price: 40, year: 2021 },
  { id: 5, name: 'Ros\u00e9 vom See', image: require('@/assets/rosevomsee.png'), price: 35, year: 2022 },
  { id: 6, name: 'S\u00fc\u00dfe Reserve', image: require('@/assets/reserve.png'), price: 50, year: 2019 }
])

const reviews = ref([
  { id: 1, name: 'Max Mustermann', image: require('@/assets/review.png'), c: 'Weinjournalistin, Vinaria Magazin', text: 'Ein au\u00dfergew\u00f6hnlicher Wein, der die Seele des Neusiedler Sees einf\u00e4ngt. Jeder Schluck ist ein Erlebnis.', star: 5 },
  { id: 2, name: 'Anna Beispiel', image: require('@/assets/review.png'), c: 'Weinjournalistin, Vinaria Magazin', text: 'Die Weine von Familie Christ sind ein wahres Meisterwerk. Die Balance zwischen Frucht und Mineralit\u00e4t ist beeindruckend.', star: 4 },
  { id: 3, name: 'Peter Muster', image: require('@/assets/review.png'), c: 'Weinjournalistin, Vinaria Magazin', text: 'Ich bin begeistert von der Qualit\u00e4t und dem Charakter dieser Weine. Sie sind ein Muss f\u00fcr jeden Weinliebhaber.', star: 5 }
])
</script>

<style>
.swiper-button-next::after,
.swiper-button-prev::after,
.swiper-button-prev svg,
.swiper-button-next svg {
  display: none !important;
}

.swiper-button-prev,
.swiper-button-next {
  background: url(@/assets/arrowLeft.svg) no-repeat center, #F2F2F2;
  color: #4a0e17 !important;
  z-index: 20 !important;
  opacity: 1 !important;
  width: 44px;
  height: 44px;
}

.swiper-button-next {
  rotate: 180deg;
}

.swiper {
  position: relative;
  width: 100%;
  height: 100%;
  padding-bottom: 50px !important;
}

.swiper-slide {
  display: flex;
  justify-content: center;
  align-items: center;
}

.swiper-pagination {
  bottom: 10px !important;
  z-index: 20 !important;
}

.swiper-pagination-bullet-active {
  background: #4a0e17 !important;
}
</style>
