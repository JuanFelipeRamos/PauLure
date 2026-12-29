<script setup>
import { computed, watch, ref } from 'vue'
import { useRoute } from 'vue-router'
import TarjetaProducto from '@/components/TarjetaProducto.vue'
import { obtenerProductos } from '@/services/productos'

const route = useRoute()

const productos = ref([])

const textoContador = computed(() => {
  const total = productos.value.length
  return `Mostrando ${total} ${total === 1 ? 'producto' : 'productos'}`
})

const textoBusqueda = computed(() =>
  typeof route.query.search === 'string' ? route.query.search.trim() : ''
)

const cargarProductos = async () => {
  try {
    const response = await obtenerProductos({
      search: textoBusqueda.value || undefined,
    })
    productos.value = response?.results ?? response ?? []
  } catch (error) {
    console.error('Error al buscar productos:', error)
    productos.value = []
  }
}

watch(textoBusqueda, cargarProductos, { immediate: true })

</script>

<template>
  <div class="catalogo">
    <header class="encabezado">
      <h1 class="hero__titulo">Resultados de búsqueda para {{ route.query.search }}</h1>

      <p class="filtros__contador" role="status">{{ textoContador }}</p>
    </header>

    <section class="productos" aria-label="Productos del catálogo">
      <p v-if="productos.length == 0">Por el momento ese producto no está disponible, revisa si está escrito de forma correcta. Puedes explorar otros productos o volver más adelante.
      </p>
      <ul class="productos__lista">
        <li v-for="producto in productos" :key="producto.id">
          <TarjetaProducto :producto="producto" v-revelar="index * 80" />
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>

.catalogo {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: calc(100vh - 80px);
  padding: 40px 20px 56px;
  background: #fff6fb;
  font-family: var(--font-secundaria);
}

/* manchas difuminadas del fondo */
.catalogo::before,
.catalogo::after {
  content: '';
  position: absolute;
  z-index: -1;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 227, 236, 1) 0%, rgba(255, 227, 236, 0) 70%);
  pointer-events: none;
}

.catalogo::before {
  top: -170px;
  right: -160px;
}

.catalogo::after {
  bottom: -154px;
  left: -160px;
}

.encabezado {
  display: grid;
  grid-template-columns: auto auto;
  justify-content: space-between;
  align-items: center;
}

.filtros__contador {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 0.8125rem;
  color: #4a3a41;
  background-color: rgba(223, 218, 218, 0.719);
  padding: 8px 15px;
  border-radius: 20px;
}

.filtros__contador::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-primario);
}

.productos__lista {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  align-items: start;
  gap: 36px 22px;
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 540px) {
  .catalogo {
    min-height: 0;
    padding: 16px 16px 14px;
  }

  .catalogo::before,
  .catalogo::after {
    display: none;
  }

  .encabezado {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    margin-bottom: 18px;
  }

  .hero__titulo {
    margin-bottom: 0;
    font-size: 1.625rem;
    line-height: 1.2;
    overflow-wrap: anywhere;
  }

  .filtros__contador {
    justify-self: end;
    padding: 0;
    background: transparent;
    font-size: 0.75rem;
    margin-top: 10px;
  }

  .productos__lista {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 14px;
    margin-bottom: 30px;
  }
}

</style>