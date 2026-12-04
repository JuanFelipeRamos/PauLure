<script setup>
import NavbarComponent from '@/components/NavbarComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'

</script>

<template>
  <div class="publico">
    <NavbarComponent />
    <main>
      <RouterView />
    </main>
    <FooterComponent />
  </div>
</template>

<style scoped>

</style>
