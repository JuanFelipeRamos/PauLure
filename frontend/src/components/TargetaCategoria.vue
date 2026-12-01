<script setup>
defineProps({
  categoria: { type: Object, required: true },
})
</script>

<template>
  <article class="tarjeta">
    <img class="tarjeta__imagen" :src="categoria.imagen" alt="" loading="lazy" />

    <div class="tarjeta__cuerpo">
      <h3 class="tarjeta__titulo">{{ categoria.nombre }}</h3>
      <p class="tarjeta__descripcion">{{ categoria.descripcion }}</p>

      <!-- Lleva al catálogo con esa categoría ya filtrada -->
      <router-link
        class="tarjeta__enlace"
        :to="{ path: '/catalogo', query: { categoria: categoria.id } }"
      >
        <span>
          Ver productos
        </span>
        <font-awesome-icon icon="fa-solid fa-chevron-right" aria-hidden="true" />
      </router-link>
    </div>
  </article>
</template>

<style scoped>

.tarjeta {
  overflow: hidden;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 4px 24px rgba(123, 40, 72, 0.06);
  font-family: var(--font-secundaria);
}

.tarjeta__imagen {
  display: block;
  width: 100%;
  aspect-ratio: 8 / 7;
  background: #f3e8ee;
  object-fit: cover;
}

.tarjeta__cuerpo {
  padding: 18px;
}

.tarjeta__titulo {
  margin: 0 0 6px;
  font-family: var(--font-primaria);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  color: #2f2227;
}

.tarjeta__descripcion {
  margin: 0 0 16px;
  font-size: 0.875rem;
  line-height: 1.45;
  color: #4a3a41;
}

.tarjeta__enlace {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  background: #f4e9ee;
  font-size: 0.8125rem;
  font-weight: 600;
  text-decoration: none;
  color: var(--color-primario);
  transition: background 0.2s;
}

.tarjeta__enlace:hover {
  background: #ecdce4;
}

.tarjeta__enlace:focus-visible {
  outline: 3px solid rgba(123, 40, 72, 0.35);
  outline-offset: 2px;
}

</style>
