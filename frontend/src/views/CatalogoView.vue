<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import TarjetaProducto from '@/components/TarjetaProducto.vue'
import { obtenerCategorias } from '@/services/categorias'
import { obtenerProductos } from '@/services/productos'

const route = useRoute()

const listaCategorias = ref([])
const categoriaActiva = ref(null) // null = "todas las categorías"
const productos = ref([])

const textoContador = computed(() => {
  const total = productos.value.length
  return `Mostrando ${total} ${total === 1 ? 'producto' : 'productos'}`
})

// filtrar todos los productos
const filtroTodasLasCateg = async () => {
  try {
    const response = await obtenerProductos({
      ordering: '-fecha_creacion'
    });
    console.log("productos filtrados por más recientes (todas las categorías): ", response)
    return response.results ?? response;
  } catch (error) {
    console.log("error al obtener los productos filtrados por más recientes (todas las categorías): ", error)
  }
}

const seleccionarCategoria = async (id) => {
  categoriaActiva.value = id

  if (id == null) {
    productos.value = await filtroTodasLasCateg();
  } else {
    const response = await obtenerProductos({
      categoria: id
    })
    productos.value = response.results ?? response
    console.log(productos.value)
  }
}

onMounted(async () => {
  try {
    const response = await obtenerCategorias()
    listaCategorias.value = response.results ?? response

    // aquí se obtiene el nombre de la categoría enviada
    const nombre = route.query.categoria

    // aquí se usa para filtrar por esa categoría
    const categoria = typeof nombre === 'string' ? listaCategorias.value.find(
      (c) => c.nombre.toLowerCase() === nombre.toLowerCase()
    )
    : null
    await seleccionarCategoria(categoria?.id ?? null)
  } catch (error) {
    console.error('Error al obtener las categorías:', error)
  }

  // al cargarse la vista por defecto se filtran por Todas las categorías
  if (categoriaActiva.value == null) {
    productos.value = await filtroTodasLasCateg();
  }
})

</script>

<template>
  <div class="catalogo">
    <header class="encabezado">
      <h1 class="hero__titulo">Catálogo de Cosméticos y Maquillaje</h1>

      <p class="hero__descripcion">
        Explora todos nuestros productos disponibles que realzan tu belleza con acabados impecables y sensorialidad pura.
      </p>
    </header>

    <section class="filtros" aria-label="Filtrar productos por categoría">
      <ul class="filtros__lista">
        <li>
          <BaseButton
            :variant="categoriaActiva === null ? 'primary' : 'secondary'"
            :aria-pressed="categoriaActiva === null"
            padding="0 24px"
            height="38px"
            :block="false"
            @click="seleccionarCategoria(null)"
          >
            Todas las categorías
          </BaseButton>
        </li>

        <li v-for="categoria in listaCategorias" :key="categoria.id">
          <BaseButton
            :variant="categoriaActiva === categoria.id ? 'primary' : 'secondary'"
            :aria-pressed="categoriaActiva === categoria.id"
            padding="0 24px"
            height="38px"
            :block="false"
            @click="seleccionarCategoria(categoria.id)"
          >
            {{ categoria.nombre }}
          </BaseButton>
        </li>
      </ul>

      <p class="filtros__contador" role="status">{{ textoContador }}</p>
    </section>

    <section class="productos" aria-label="Productos del catálogo">
      <p v-if="productos.length == 0">Por el momento no hay productos disponibles en esta categoría. Puedes explorar otras categorías o volver más adelante.
      </p>
      <ul class="productos__lista">
        <li v-for="producto in productos" :key="producto.id">
          <TarjetaProducto :producto="producto" />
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
  margin-bottom: 40px;
}

.filtros {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  padding: 18px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 24px rgba(123, 40, 72, 0.06);
}

.filtros__lista {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.filtros__contador {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 0.8125rem;
  color: #4a3a41;
}

.filtros__contador::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-primario);
}

.productos {
  margin-top: 44px;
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

</style>