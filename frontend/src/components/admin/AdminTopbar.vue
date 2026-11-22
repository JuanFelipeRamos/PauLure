<script setup>
import { useRouter } from 'vue-router'
import { cerrarSesion } from '@/services/axios'
import BaseButton from '@/components/BaseButton.vue'

const router = useRouter()

const salir = () => {
    cerrarSesion()
    router.push('/login-admin')
}
</script>

<template>
    <header class="topbar">
        <div class="containerIconYLink">
            <font-awesome-icon icon="fa-solid fa-store" class="icon" />
            <router-link to="/">Ver tienda pública</router-link>
        </div>
        <BaseButton variant="primary" padding="0 20px" height="34px" :block="false" @click="salir">
            Cerrar sesión
        </BaseButton>
    </header>
</template>

<style scoped>

.topbar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 32px;
    background: #fff9fc;
    box-shadow: 0 4px 4px rgba(139, 137, 137, 0.123);
}

.containerIconYLink {
    display: flex;
    column-gap: 4px;
    align-items: center;
    transition: 0.5s;
}

.icon {
    width:17px;
    height: 17px;
}

.icon, a {
    color: var(--color-primario);
}

a {
    text-decoration: none;
    font-family: var(--font-secundaria);
    font-size: 14px;
    font-weight: bold;
    position: relative;
}

a::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 2px;
  border-radius: 4px;
  background-color: var(--color-primario);
  bottom: 0;
  left: 0;
  transform-origin: right;
  transform: scaleX(0);
  transition: transform .3s ease-in-out;
}

a:hover::before {
  transform-origin: left;
  transform: scaleX(1);
}

</style>