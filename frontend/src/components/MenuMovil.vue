<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  abierto: { type: Boolean, default: false },
})

const emit = defineEmits(['cerrar'])

const dialogo = ref(null)

const enlaces = [
  { to: '/', texto: 'Inicio', icono: 'fa-solid fa-house', exacto: true },
  { to: '/catalogo', texto: 'Catálogo', icono: 'fa-solid fa-box-archive' },
  { to: '/contacto', texto: 'Información y contacto', icono: 'fa-solid fa-envelope' },
]

watch(
  () => props.abierto,
  (abierto) => {
    if (abierto && !dialogo.value.open) dialogo.value.showModal()
    if (!abierto && dialogo.value.open) dialogo.value.close()
  },
)

const cerrarSiFuera = (evento) => {
  if (evento.target === dialogo.value) dialogo.value.close()
}
</script>

<template>
  <dialog
    id="menu-movil"
    ref="dialogo"
    class="menu"
    aria-label="Menú de navegación"
    @close="emit('cerrar')"
    @click="cerrarSiFuera"
  >
    <div class="menu__panel">
      <div class="menu__cabecera">
        <p class="menu__logo">PauLure</p>

        <button class="menu__cerrar" type="button" aria-label="Cerrar menú" @click="dialogo.close()">
          <font-awesome-icon icon="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>

      <nav class="menu__nav" aria-label="Navegación principal">
        <ul class="menu__lista">
          <li v-for="enlace in enlaces" :key="enlace.to">
            <router-link
              :to="enlace.to"
              class="menu__enlace"
              :active-class="enlace.exacto ? '' : 'activo'"
              :exact-active-class="enlace.exacto ? 'activo' : ''"
              @click="dialogo.close()"
            >
              <font-awesome-icon class="menu__icono" :icon="enlace.icono" fixed-width aria-hidden="true" />
              {{ enlace.texto }}
            </router-link>
          </li>
        </ul>
      </nav>
    </div>
  </dialog>
</template>

<style scoped>
/* con el menú abierto la página de atrás no se desplaza */
:global(body:has(dialog[open])) {
  overflow: hidden;
}

.menu {
  position: fixed;
  inset: 0 auto 0 0;
  width: min(82vw, 340px);
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: #fff;
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.25);
  font-family: var(--font-secundaria);
  color: #3a2d33;
}

.menu::backdrop {
  background: rgba(47, 34, 39, 0.6);
  backdrop-filter: blur(2px);
}

.menu[open] {
  animation: menu-entrar 0.25s ease-out;
}

.menu[open]::backdrop {
  animation: menu-fondo 0.25s ease-out;
}

@keyframes menu-entrar {
  from {
    transform: translateX(-100%);
  }
}

@keyframes menu-fondo {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .menu[open],
  .menu[open]::backdrop {
    animation: none;
  }
}

.menu__panel {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.menu__cabecera {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 12px 24px 20px;
  background: linear-gradient(180deg, #fbf3f6 0%, #fff 100%);
  border-bottom: 1px solid rgba(123, 40, 72, 0.08);
}

.menu__logo {
  margin: 0;
  font-family: var(--font-primaria);
  font-size: 1.75rem;
  font-weight: 500;
  color: var(--color-primario);
}

.menu__cerrar {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  font-size: 1.25rem;
  color: var(--color-primario);
  cursor: pointer;
  transition: background 0.2s;
}

.menu__cerrar:hover {
  background: #f7eef2;
}

.menu__nav {
  padding: 16px;
  overflow-y: auto;
}

.menu__lista {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.menu__enlace {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 44px;
  padding: 5px 16px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  color: #3a2d33;
  transition: background 0.2s;
}

.menu__icono {
  font-size: 0.9375rem;
  color: #6b5560;
}

.menu__enlace:hover {
  background: #fbf3f6;
}

.menu__enlace.activo {
  background: #f7f0f3;
  font-weight: 600;
  color: var(--color-primario);
}

.menu__enlace.activo .menu__icono {
  color: var(--color-primario);
}

.menu__enlace:focus-visible,
.menu__cerrar:focus-visible {
  outline: 3px solid rgba(123, 40, 72, 0.35);
  outline-offset: 2px;
}

</style>
