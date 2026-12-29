<script setup>
import { computed, onMounted, ref } from 'vue'
import AdminFiltrosModal from '@/components/admin/AdminFiltrosModal.vue'
import BaseButton from '@/components/BaseButton.vue'
import { obtenerProductos } from '@/services/productos'
import { obtenerCategorias } from '@/services/categorias'

const productos = ref([])
const categorias = ref([])
const modalAbierto = ref(false)
const filtroActivo = ref(null)
const productoABuscar = ref('')
const busquedaAplicada = ref('')

const formatoPrecio = (valor) => `$${new Intl.NumberFormat('es-CO').format(valor)} COP`

const productosFiltrados = computed(() => {
  const params = filtroActivo.value?.params

  if (params?.estado === 'disponible') {
    return productos.value.filter((producto) => producto.stock_total > 0)
  }

  if (params?.estado === 'agotado') {
    return productos.value.filter((producto) => producto.stock_total === 0)
  }

  if (params?.categoria != null) {
    return productos.value.filter(
      (producto) => String(producto.categoria) === String(params.categoria),
    )
  }

  return productos.value
})

const aplicarFiltro = async (filtro) => {
  productoABuscar.value = ''
  busquedaAplicada.value = ''
  filtroActivo.value = filtro
  modalAbierto.value = false

  try {
    await cargarProductos()
  } catch (error) {
    console.error('Error al aplicar el filtro de productos:', error)
  }
}

const cargarProductos = async () => {
  const categoria = filtroActivo.value?.params?.categoria
  const productosData = await obtenerProductos({
    ordering: '-fecha_creacion',
    search: busquedaAplicada.value || undefined,
    ...(categoria != null ? { categoria } : {}),
  })

  if (!productosData) {
    console.error('No se pudieron cargar los productos.')
    return
  }

  productos.value = productosData.results ?? productosData
}

const filtrarPorNombreORef = async () => {
  busquedaAplicada.value = productoABuscar.value.trim()
  filtroActivo.value = null
  try {
    await cargarProductos()
  } catch (error) {
    console.error('Error al buscar productos:', error)
  }
}

onMounted(async () => {
  try {
    const [categoriasData] = await Promise.all([
      obtenerCategorias(),
      cargarProductos(),
    ])
    categorias.value = categoriasData.results ?? categoriasData
  } catch (error) {
    console.error('Error al cargar los productos recientes:', error)
  }
})

</script>

<template>
  <section class="productos" aria-labelledby="productos-titulo" v-revelar>
    <AdminFiltrosModal
      v-if="modalAbierto"
      :categorias="categorias"
      :seleccionada="filtroActivo?.id"
      @aplicar="aplicarFiltro"
      @cerrar="modalAbierto = false"
      v-revelar
    />

    <header class="productos__encabezado">
      <h2 id="productos-titulo" class="productos__titulo">
        Productos <span>- {{ productosFiltrados.length }}</span>
      </h2>

      <div class="productos__herramientas">
        <form class="buscador" role="search" @submit.prevent="filtrarPorNombreORef">
          <label class="sr-only" for="buscar-producto">Buscar por nombre</label>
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
            v-model="productoABuscar"
          />
        </form>

        <BaseButton variant="primary" size="sm" :block="false" @click="modalAbierto = true">
          <font-awesome-icon class="icono-boton" icon="fa-solid fa-filter" aria-hidden="true" />
          Filtros
        </BaseButton>
      </div>
    </header>

    <div class="tabla-contenedor">
      <table class="tabla" aria-labelledby="productos-titulo">
        <thead>
          <tr>
            <th scope="col">Producto</th>
            <th scope="col" class="col-stock">Stock</th>
            <th scope="col">Categoría</th>
            <th scope="col">Precio</th>
            <th scope="col"><span class="th-corto">Estado actual</span></th>
            <th scope="col" class="col-acciones"><span class="th-corto">Acciones rápidas</span></th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="productosFiltrados.length === 0">
            <td class="tabla__vacia" colspan="6">No se encontraron productos.</td>
          </tr>
          <tr
            v-for="producto in productosFiltrados"
            :key="producto.id"
            :class="{ 'fila--agotado': producto.stock === 0 }"
          >
            <th scope="row">
              <div class="producto">
                <img
                  class="producto__imagen"
                  :src="producto.imagenes[0].imagen || undefined"
                  alt=""
                />
                <span class="producto__nombre">{{ producto.nombre }}</span>
              </div>
            </th>

            <td class="stock">
              <span class="stock__numero">{{ producto.stock_total }}</span>
              <span class="stock__unidad"> uds</span>
            </td>

            <td>
                <span class="categoria">
                    {{ producto.categoria_nombre }}
                </span>
            </td>

            <td>
              <span class="precio">{{ formatoPrecio(producto.precio) }}</span>
            </td>

            <td>
              <span class="estado" :class="producto.stock_total > 0 ? 'estado--disponible' : 'estado--agotado'">
                {{ producto.stock_total > 0 ? 'Disponible' : 'Agotado' }}
              </span>
            </td>

            <td class="col-acciones">
              <button class="accion" type="button" :aria-label="`Editar ${producto.nombre}`">
                <font-awesome-icon icon="fa-solid fa-pen" aria-hidden="true" />
              </button>
              <button class="accion" type="button" :aria-label="`Editar ${producto.nombre}`">
                <font-awesome-icon icon="fa-solid fa-trash-can" aria-hidden="true" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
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

.productos {
  overflow: hidden;
  border-radius: 24px;
  background: #fff;
  box-shadow: 0 10px 40px rgba(123, 40, 72, 0.06);
}

.productos__encabezado {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px;
}

.productos__titulo {
  margin: 0;
  font-family: var(--font-primaria);
  font-size: 1.75rem;
  font-weight: 500;
  color: #2f2227;
}

.productos__herramientas {
  display: flex;
  align-items: center;
  gap: 8px;
}

.buscador {
  position: relative;
}

.buscador__icono {
  position: absolute;
  top: 50%;
  left: 14px;
  transform: translateY(-50%);
  font-size: 0.875rem;
  color: #8a6b79;
  pointer-events: none;
}

.buscador__input {
  width: 268px;
  height: 40px;
  padding: 0 14px 0 40px;
  border: 2px solid transparent;
  border-radius: 12px;
  background: #f4e9ee;
  font: inherit;
  font-size: 0.875rem;
  color: #2f2227;
  box-sizing: border-box;
  font-family: var(--font-secundaria);
  transition: border-color 0.2s, background 0.2s;
}

.buscador__input::placeholder {
  color: #8a6b79;
  font-size: 13px;
}

.buscador__input:focus-visible {
  outline: none;
  border-color: var(--color-primario);
  background: #fff;
}

.tabla-contenedor {
  overflow-x: auto;
}

.tabla {
  width: 100%;
  min-width: 760px;
  border-collapse: collapse;
  text-align: left;
}

.tabla thead th {
  padding: 18px 20px;
  background: #f4e9ee;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #6b5b62;
  font-family: var(--font-primaria);
}

.th-corto {
  display: block;
  max-width: 6rem;
}

.col-acciones {
  text-align: right;
}

.col-acciones .th-corto {
  margin-left: auto;
}

.tabla tbody th,
.tabla tbody td {
  padding: 16px 20px;
  vertical-align: middle;
  font-weight: 400;
}

.producto {
  display: flex;
  align-items: center;
  gap: 16px;
}

.producto__imagen {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: #f3e8ee;
  object-fit: cover;
}

.producto__nombre {
  font-family: var(--font-secundaria);
  font-size: 1rem;
  font-weight: 500;
  color: #1f1519;
}

.stock {
  white-space: nowrap;
}

.stock__numero {
  font-size: 1rem;
  font-weight: 600;
  color: #2f2227;
  font-family: var(--font-secundaria);
}

.stock__unidad {
  font-size: 0.9rem;
  color: #8a8085;
  font-family: var(--font-secundaria);
}

.categoria {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  background: #f3e8ee;
  font-size: 1rem;
  font-weight: 500;
  color: #4a3a41;
  font-weight: 600;
}

.precio {
  display: inline-block;
  width: min-content;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-primario);
  font-family: var(--font-secundaria);
}

.estado {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  font-family: var(--font-secundaria);
}

.estado--disponible {
  background: #ffd9e3;
  color: var(--color-primario);
}

.estado--agotado {
  background: #ece4e8;
  color: #6b5560;
}

.fila--agotado .producto__nombre {
  color: #6b5560;
}

.fila--agotado .precio {
  color: #91898d;
}

.accion {
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 0.9375rem;
  color: #4a3a41;
  cursor: pointer;
  transition: background 0.2s;
}

.accion:hover {
  background: #f4e9ee;
}

.accion:focus-visible {
  outline: 2px solid var(--color-primario);
}

</style>
