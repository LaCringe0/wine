<template>
  <footer class="bg-wine-dark text-white py-8 px-4 sm:px-6 lg:px-16">
    <div class="flex flex-col gap-5 text-center sm:flex-row sm:justify-between sm:items-center sm:text-left">
      <div class="text-sm sm:text-base text-white/80">
        <p>&copy; 2024 WineGood. Alle Rechte vorbehalten.</p>
      </div>
      <nav class="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm sm:text-base">
        <router-link to="/" class="transition-all duration-150 ease-in hover:-translate-y-0.5 hover:text-white/70">Startseite</router-link>
        <router-link to="/about" class="transition-all duration-150 ease-in hover:-translate-y-0.5 hover:text-white/70">&Uuml;ber uns</router-link>
        <router-link to="/wine" class="transition-all duration-150 ease-in hover:-translate-y-0.5 hover:text-white/70">Weine</router-link>
      </nav>
    </div>
  </footer>
</template>

<script lang="js">
export default {
  name: 'FooterComponent',
};
</script>
