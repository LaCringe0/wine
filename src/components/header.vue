<script lang="js">
export default {
  name: 'HeaderComponent',
};
</script>

<template>
  <header class="sticky top-0 z-50 bg-wine-dark/95 text-white shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur py-4 px-4 sm:px-6 lg:px-16">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <router-link to="/" class="smooth-action inline-flex justify-center sm:justify-start hover:opacity-75">
        <img src="@/assets/Logo.svg" alt="WineGood" class="h-9 w-auto">
      </router-link>
      <nav class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm sm:text-base">
        <router-link to="/" class="smooth-action border-b border-transparent pb-1 hover:-translate-y-0.5 hover:border-white/60 hover:text-white/80" active-class="border-white text-white" exact-active-class="border-white text-white">Startseite</router-link>
        <router-link to="/about" class="smooth-action border-b border-transparent pb-1 hover:-translate-y-0.5 hover:border-white/60 hover:text-white/80" active-class="border-white text-white">&Uuml;ber uns</router-link>
        <router-link to="/wine" class="smooth-action border-b border-transparent pb-1 hover:-translate-y-0.5 hover:border-white/60 hover:text-white/80" active-class="border-white text-white">Weine</router-link>
      </nav>
    </div>
  </header>
</template>
