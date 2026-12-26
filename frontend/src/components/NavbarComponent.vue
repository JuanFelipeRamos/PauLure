<script setup>
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { whatsappUrl } from '@/config/contacto';
import BaseButton from './BaseButton.vue';
import MenuMovil from './MenuMovil.vue';

const route = useRoute()
const router = useRouter()

const busqueda = ref(route.query.search ?? '')
const menuAbierto = ref(false)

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
        <button
            class="navbar__menu"
            type="button"
            aria-label="Menú de navegación"
            aria-controls="menu-movil"
            :aria-expanded="menuAbierto"
            @click="menuAbierto = true"
        >
            <span class="navbar__menu-lineas" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
            </span>
        </button>

        <router-link to="/" class="navbar__logo">
            <img class="navbar__logo-imagen" src="/logo-paulure.jpg" alt="" />
            <span class="navbar__logo-texto">PauLure</span>
        </router-link>
      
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
                <span class="buscador__placeholder-movil" aria-hidden="true">Buscar por nombre o referencia</span>
            </form>

            <BaseButton variant="primary" padding="0 20px" height="38px" :block="false" @click="contactarPorWhatsApp">
                <span class="navbar__texto-whatsapp">Contactar por WhatsApp</span>
                <span class="navbar__texto-whatsapp-movil">WhatsApp</span>
            </BaseButton>
        </div>
        <MenuMovil :abierto="menuAbierto" @cerrar="menuAbierto = false" />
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
  position: sticky;
  top: 0;
  z-index: 1000;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 12px clamp(16px, 2vw, 32px);
  min-height: 65px;
  padding: 12px 30px;
  background: #fff6fb;
  border-bottom: 1px solid rgba(123, 40, 72, 0.08);
  font-family: var(--font-secundaria);
}

.navbar__logo {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
}

.navbar__nav {
  margin-inline: auto;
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
  gap: 8px clamp(18px, 2vw, 34px);
  margin: 0;
  padding: 0;
  list-style: none;
}

.navbar__enlace {
  white-space: nowrap;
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
  outline: 3px solid rgba(123, 40, 72, 0.35);
  outline-offset: 3px;
  border-radius: 8px;
}

.navbar__acciones {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.buscador {
  position: relative;
  flex: 0 0 300px;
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
  width: 100%;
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

.navbar__acciones :deep(.btn) {
  flex-shrink: 0;
  white-space: nowrap;
}

.navbar__menu {
  display: none;
}

.navbar__menu-lineas,
.buscador__placeholder-movil,
.navbar__icono-whatsapp,
.navbar__texto-whatsapp-movil {
  display: none;
}

@media (max-width: 1100px) {
  .navbar {
    flex-wrap: wrap;
  }
}

@media (max-width: 540px) {
  .navbar {
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) auto;
    grid-template-areas:
      "menu logo contact"
      "search search search";
    gap: 14px 10px;
    padding: 16px 20px 12px;
    background: #fff;
  }

  .navbar__menu {
    grid-area: menu;
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: #fff6fb;
    color: var(--color-primario);
  }

  .navbar__menu-lineas {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .navbar__menu-lineas span {
    width: 18px;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
  }

  .navbar__logo {
    grid-area: logo;
    justify-self: center;
    gap: 0;
  }

  .navbar__logo-imagen,
  .navbar__nav {
    display: none;
  }

  .navbar__logo-texto {
    font-size: 1.75rem;
  }

  .navbar__acciones {
    display: contents;
  }

  .buscador {
    grid-area: search;
    width: 100%;
    flex: initial;
  }

  .buscador__icono {
    left: 18px;
    color: #a98796;
  }

  .buscador__input {
    height: 40px;
    padding-left: 48px;
    border: 1px solid rgba(189, 91, 133, 0.2);
    border-radius: 999px;
    background: #fcf8fa;
  }

  .buscador__input::placeholder {
    color: transparent;
  }

  .buscador__placeholder-movil {
    position: absolute;
    top: 50%;
    left: 48px;
    display: block;
    transform: translateY(-50%);
    color: #a98796;
    font-size: 0.875rem;
    pointer-events: none;
  }

  .buscador__input:focus + .buscador__placeholder-movil,
  .buscador__input:not(:placeholder-shown) + .buscador__placeholder-movil {
    display: none;
  }

  .navbar__acciones :deep(.btn) {
    grid-area: contact;
    justify-self: end;
    height: 40px;
    padding: 0 14px;
    border-radius: 999px;
    gap: 6px;
    font-size: 0.875rem;
  }

  .navbar__icono-whatsapp {
    display: block;
  }

  .navbar__texto-whatsapp {
    display: none;
  }

  .navbar__texto-whatsapp-movil {
    display: inline;
  }
}

</style>
