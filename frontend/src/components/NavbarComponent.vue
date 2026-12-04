<script setup>
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { whatsappUrl } from '@/config/contacto';
import BaseButton from './BaseButton.vue';

const route = useRoute()
const router = useRouter()

const busqueda = ref(route.query.search ?? '')

// si la URL cambia (botón atrás, otro enlace), el input se actualiza
watch(() => route.query.search, (valor) => {
  busqueda.value = valor ?? ''
})

const buscar = () => {
  const texto = busqueda.value.trim()
  
  router.push({ path: '/resultadosbusqueda', query: texto ? { search: texto } : {} })
}

const contactarPorWhatsApp = () => window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

</script>

<template>
    <header class="navbar">
        <div class="navbar__logo">
            <img class="navbar__logo-imagen" src="/logo-paulure.jpg" alt="" />
            <span class="navbar__logo-texto">PauLure</span>
        </div>
      
        <nav class="navbar__nav" aria-label="Navegación principal">
            <ul class="navbar__lista">
                <li>
                    <router-link to="/" class="navbar__enlace enlace-animado" exact-active-class="activo">Inicio</router-link>
                </li>
                <li>
                    <router-link to="/catalogo" class="navbar__enlace enlace-animado" active-class="activo">Catálogo</router-link>
                </li>
                <li>
                    <router-link to="/contacto" class="navbar__enlace enlace-animado" active-class="activo">Información y contacto</router-link>
                </li>
            </ul>
        </nav>
      
        <div class="navbar__acciones">
            <form class="buscador" role="search" @submit.prevent="buscar">
                <label class="sr-only" for="buscar-producto">Buscar por nombre o referencia</label>
                <font-awesome-icon
                    class="buscador__icono"
                    icon="fa-solid fa-magnifying-glass"
                    aria-hidden="true"
                />
                <input
                    id="buscar-producto"
                    class="buscador__input"
                    type="search"
                    placeholder="Buscar por nombre o referencia"
                    v-model="busqueda"
                />
            </form>

            <BaseButton variant="primary" padding="0 20px" height="38px" :block="false" @click="contactarPorWhatsApp">
                Contactar por WhatsApp
            </BaseButton>
        </div>
    </header>
</template>

<style scoped>

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.navbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 400px;
  height: 65px;
  padding: 12px 30px;
  background: #fff6fb;
  border-bottom: 1px solid rgba(123, 40, 72, 0.08);
  font-family: var(--font-secundaria);
}

.navbar__logo {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
}

.navbar__logo-imagen {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.navbar__logo-texto {
  font-family: var(--font-primaria);
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--color-primario);
}

.navbar__lista {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 34px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.navbar__enlace {
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  color: #4a3a41;
  transition: color 0.2s;
}

.navbar__enlace:hover {
  color: var(--color-primario);
}

.navbar__enlace.activo {
  font-weight: 700;
  color: var(--color-primario);
}

.navbar__enlace:focus-visible,
.navbar__logo:focus-visible {
  outline: 3px solid var(--color-foco, rgba(123, 40, 72, 0.35));
  outline-offset: 3px;
  border-radius: 8px;
}

.navbar__acciones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-left: auto;
}

.buscador {
  position: relative;
}

.buscador__icono {
  position: absolute;
  top: 50%;
  left: 14px;
  transform: translateY(-50%);
  font-size: 0.8125rem;
  color: var(--color-primario);
  pointer-events: none;
}

.buscador__input {
  width: 300px;
  height: 38px;
  padding: 0 14px 0 40px;
  border: 1px solid rgba(0, 0, 0, 0.103);
  border-radius: 12px;
  background: #ffffff;
  font: inherit;
  font-size: 0.875rem;
  color: #2f2227;
  box-sizing: border-box;
  font-family: var(--font-secundaria);
  transition: border-color 0.2s, background 0.2s;
}

.buscador__input::placeholder {
  color: #8a6b79;
}

.buscador__input:focus-visible {
  outline: none;
  border-color: var(--color-primario);
}

</style>
