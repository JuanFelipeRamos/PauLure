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

      <router-link
        class="tarjeta__enlace"
        :to="{ path: '/catalogo', query: { categoria: categoria.nombre } }"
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

@media (max-width: 540px) {
  .tarjeta {
    position: relative;
    aspect-ratio: 0.93 / 1;
    border-radius: 16px;
    box-shadow: none;
  }

  .tarjeta__imagen {
    position: absolute;
    inset: 0;
    height: 100%;
    aspect-ratio: auto;
  }

  .tarjeta__cuerpo {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 16px;
    background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.6));
  }

  .tarjeta__titulo {
    margin: 0;
    color: #fff;
    font-size: 1.35rem;
    font-weight: 500;
    line-height: 1.15;
    text-align: center;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
  }

  .tarjeta__descripcion {
    display: none;
  }

  .tarjeta__enlace {
    position: absolute;
    inset: 0;
    z-index: 1;
    height: auto;
    padding: 0;
    border-radius: inherit;
    background: transparent;
    color: transparent;
    font-size: 0;
  }

  .tarjeta__enlace:hover {
    background: transparent;
  }
}

</style>
