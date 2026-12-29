<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import TarjetaProducto from '@/components/TarjetaProducto.vue'
import { crearWhatsappUrl } from '@/config/contacto'
import { obtenerProductoId, obtenerProductos } from '@/services/productos'

const route = useRoute()

const producto = ref(null)
const relacionados = ref([])
const cargando = ref(true)
const imagenActiva = ref(0)

const ventajas = [
  { icono: 'fa-solid fa-truck', texto: 'Envíos seguros a toda Colombia' },
  { icono: 'fa-solid fa-headset', texto: 'Atención inmediata por WhatsApp' },
  { icono: 'fa-solid fa-palette', texto: 'Asesoría de tono personalizada sin costo' },
]

const imagenes = computed(() =>
  [...(producto.value?.imagenes ?? [])].sort((a, b) => a.orden - b.orden),
)
const imagenPrincipal = computed(() => imagenes.value[imagenActiva.value]?.imagen)

const tonos = computed(() =>
  (producto.value?.variantes ?? []).filter((v) => v.color_hex || v.nombre_tono),
)

const stockTotal = computed(
  () =>
    producto.value?.stock_total ??
    (producto.value?.variantes ?? []).reduce((total, v) => total + v.cantidad, 0),
)
const disponible = computed(() => stockTotal.value > 0)


const precioFormateado = computed(() => {
  const valor = Number(producto.value?.precio)
  return `$${new Intl.NumberFormat('es-CO', { useGrouping: 'always' }).format(valor)} COP`
})

const cargar = async (id) => {
  cargando.value = true
  producto.value = null

  try {
    producto.value = await obtenerProductoId(id)
    imagenActiva.value = 0
  } catch (error) {
    console.error('Error al obtener el producto:', error)
  } finally {
    cargando.value = false
  }

  try {
    const response = await obtenerProductos({
      ordering: '-fecha_creacion'
    });
    relacionados.value = (response.results ?? response)
      .filter((p) => p.id !== Number(id))
      .slice(0, 4)
  } catch (error) {
    console.error('Error al obtener los productos relacionados:', error)
    relacionados.value = []
  }
}

watch(() => route.params.id, (id) => id && cargar(id), { immediate: true })

const consultarPorWhatsApp = () => {
  const url = crearWhatsappUrl(
    `Hola, quiero que me hables de este producto:\n` +
    `• ${producto.value.nombre}\n` +
    `• Referencia: ${producto.value.referencia}`
  )

  window.open(url, '_blank', 'noopener,noreferrer')
}

const targetaEstado = computed(() => {
  if (stockTotal.value > 5) return "Disponible"
  if (stockTotal.value < 1) return "Agotado"
  return "Pocas unidades"
})

</script>

<template>
  <div class="detalle">
    <p v-if="cargando" class="mensaje" role="status">Cargando producto…</p>

    <article v-else-if="producto" class="producto" aria-labelledby="producto-titulo" v-revelar>
      <!-- ---------- galería ---------- -->
      <section class="galeria" aria-label="Imágenes del producto">
        <figure class="galeria__principal">
          <img v-if="imagenPrincipal" class="galeria__imagen" :src="imagenPrincipal"
            :alt="`Foto de ${producto.nombre}`" />
          <p v-if="!disponible" class="textoImgAgotado">AGOTADO TEMPORALMENTE</p>
        </figure>

        <ul v-if="imagenes.length > 1" class="miniaturas">
          <li v-for="(imagen, indice) in imagenes" :key="imagen.id">
            <button class="miniatura" type="button" :aria-label="`Ver imagen ${indice + 1} de ${imagenes.length}`"
              :aria-pressed="indice === imagenActiva" @click="imagenActiva = indice">
              <img class="miniatura__imagen" :src="imagen.imagen" alt="" />
            </button>
          </li>
        </ul>
      </section>

      <!-- ---------- información ---------- -->
      <div class="info">
        <div class="info__fila">
          <p class="info__categoria">{{ producto.categoria_nombre }}</p>
          <p class="estado" :class="disponible ? 'estado--disponible' : 'estado--agotado'">
            {{ targetaEstado }}
          </p>
        </div>

        <h1 id="producto-titulo" class="info__titulo">{{ producto.nombre }}</h1>
        <p v-if="producto.referencia" class="info__referencia">Ref: {{ producto.referencia }}</p>

        <p class="info__precio">{{ precioFormateado }}</p>
        <p class="info__descripcion">{{ producto.descripcion }}</p>

        <fieldset v-if="tonos.length" class="tonos">
          <legend class="tonos__titulo">Tonos</legend>

          <div class="tonos__lista">
            <label v-for="tono in tonos" :key="tono.id" class="tono">
              <span class="tono__contenido" :class="{ 'tono__contenido--sin-stock': tono.cantidad === 0 }" id="tono">
                <span class="tono__color" :style="{ background: tono.color_hex || '#e8dcd3' }"
                  aria-hidden="true"></span>
                <span class="tono__texto">
                  <span class="tono__nombre">{{ tono.nombre_tono || 'Tono único' }}</span>
                  <span class="tono__stock">{{ tono.cantidad }} und</span>
                </span>
              </span>
            </label>
          </div>
        </fieldset>

        <section v-if="disponible" class="compra__o__preguntar__disponibilidad" aria-labelledby="compra-titulo">
          <h2 id="compra-titulo" class="compra__o__preguntar__titulo">Comprar</h2>
          <p class="compra__o__preguntar__disponibilidad__texto">Confirmamos tu pedido al instante sin formularios complicados.</p>

          <BaseButton @click="consultarPorWhatsApp" height="48px">
            Comprar por WhatsApp
            <span class="sr-only">(se abre en una pestaña nueva)</span>
          </BaseButton>
        </section>

        <section v-else class="compra__o__preguntar__disponibilidad" aria-labelledby="preguntar-titulo">
          <h2 id="preguntar-titulo" class="compra__o__preguntar__titulo">Aviso inmediato de stock</h2>
          <p class="compra__o__preguntar__disponibilidad__texto">Te avisamos inmediatamente cuando vuelva a estar disponible.</p>

          <BaseButton @click="consultarDisponibilidadPorWhatsApp" height="48px">
            Consultar disponibilidad por WhatsApp
            <span class="sr-only">(se abre en una pestaña nueva)</span>
          </BaseButton>
        </section>

        <ul class="ventajas">
          <li v-for="ventaja in ventajas" :key="ventaja.texto" class="ventaja">
            <span class="ventaja__icono">
              <font-awesome-icon :icon="ventaja.icono" aria-hidden="true" />
            </span>
            {{ ventaja.texto }}
          </li>
        </ul>
      </div>
    </article>

    <section v-else class="mensaje">
      <h1 class="mensaje__titulo">No encontramos este producto</h1>
      <p>Puede que ya no esté disponible o que el enlace sea incorrecto.</p>
    </section>

    <!-- ---------- quizás te guste ---------- -->
    <section v-if="relacionados.length" class="relacionados" aria-labelledby="relacionados-titulo" v-revelar>
      <header class="relacionados__encabezado">
        <h2 id="relacionados-titulo" class="relacionados__titulo">Quizás te guste...</h2>

        <div class="contai">
          <router-link to="/catalogo" class="enlace-flecha enlace-animado">
            Ver catálogo completo
          </router-link>
          <font-awesome-icon icon="fa-solid fa-arrow-right" aria-hidden="true" />
        </div>
      </header>

      <ul class="relacionados__lista">
        <li v-for="item in relacionados" :key="item.id">
          <TarjetaProducto :producto="item" />
        </li>
      </ul>
    </section>
  </div>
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

.detalle {
  min-height: calc(100vh - 80px);
  padding: 32px 180px;
  background: #fff6fb;
  font-family: var(--font-secundaria);
  color: #4a3a41;
}

.mensaje {
  padding: 20px 0;
  text-align: center;
}

.mensaje__titulo {
  margin: 0 0 8px;
  font-family: var(--font-primaria);
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--color-primario);
}

.producto {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: start;
  gap: 32px 40px;
}

/* ---------- galería ---------- */

.galeria__principal {
  position: relative;
  margin: 0;
}

.galeria__imagen {
  display: block;
  width: 70%;
  aspect-ratio: 4 / 5;
  border-radius: 20px;
  background: #f3e8ee;
  object-fit: cover;
  box-shadow: 0 10px 40px rgba(123, 40, 72, 0.1);
}

.textoImgAgotado {
  position: absolute;
  bottom: 30px;
  left: 35%;
  transform: translateX(-50%);
  margin: 0;
  padding: 10px 25px;
  border-radius: 7px;
  background-color: #fff;
  font-family: var(--font-secundaria);
  color: var(--color-primario);
  font-weight: 600;
}

.miniaturas {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.miniatura {
  display: block;
  width: min(140px, 26vw);
  aspect-ratio: 1;
  padding: 0;
  overflow: hidden;
  border: 2px solid transparent;
  border-radius: 14px;
  background: #f3e8ee;
  cursor: pointer;
  transition: border-color 0.2s;
}

.miniatura[aria-pressed='true'] {
  border-color: var(--color-primario);
}

.miniatura__imagen {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ---------- información ---------- */
.info__fila {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.info__categoria {
  margin: 0;
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #8a4a68;
}

.estado {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.estado::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.estado--disponible {
  background: #ffd9e3;
  color: var(--color-primario);
}

.estado--agotado {
  background: #ece4e8;
  color: #6b5560;
}

.info__titulo {
  margin: 12px 0 6px;
  font-family: var(--font-primaria);
  font-size: clamp(1.75rem, 3.6vw, 2.1rem);
  font-weight: 600;
  line-height: 1.15;
  color: var(--color-primario);
}

.info__referencia {
  margin: 0;
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #8a8085;
}

.info__precio {
  margin: 22px 0 14px;
  font-family: var(--font-primaria);
  font-size: clamp(1.75rem, 3vw, 2rem);
  font-weight: 600;
  line-height: 1.1;
  color: var(--color-primario);
}

.info__descripcion {
  margin: 0 0 22px;
  font-size: 1.0625rem;
  line-height: 1.55;
}

.tonos {
  min-width: 0;
  margin: 0 0 22px;
  padding: 0;
  border: 0;
}

.tonos__titulo {
  margin-bottom: 10px;
  padding: 0;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #2f2227;
}

.tonos__lista {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 10px;
}

.tono {
  position: relative;
}

.tono__contenido {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 100%;
  padding: 8px 10px;
  border-radius: 12px;
  background: #eed5d598;
  box-sizing: border-box;
  transition: background 0.2s;
}

.tono__contenido--sin-stock {
  background: #ffc1c1d2;
}

.tono__color {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
}

.tono__texto {
  display: grid;
  min-width: 0;
  line-height: 1.25;
}

.tono__nombre {
  font-size: 0.75rem;
  font-weight: 600;
  color: #2f2227;
}

.tono__stock {
  font-size: 0.75rem;
  color: #6b5560;
}

/* ---------- compra ---------- */
.compra__o__preguntar__disponibilidad {
  margin-bottom: 20px;
  padding: 24px;
  border-radius: 20px;
  background: #f4e9ee;
  box-shadow: 0 4px 24px rgba(123, 40, 72, 0.06);
}

.compra__o__preguntar__titulo {
  margin: 0 0 4px;
  font-family: var(--font-primaria);
  font-size: 1.375rem;
  font-weight: 600;
  color: var(--color-primario);
}

.compra__o__preguntar__disponibilidad__texto {
  margin: 0 0 16px;
  font-size: 0.875rem;
}

/* ---------- ventajas ---------- */
.ventajas {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ventaja {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 12px;
  background: #fff;
  font-size: 0.875rem;
  font-weight: 500;
  color: #2f2227;
}

.ventaja__icono {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fdeef4;
  font-size: 0.8125rem;
  color: var(--color-primario);
}

/* ---------- quizás te guste ---------- */
.relacionados {
  margin-top: 72px;
}

.relacionados__encabezado {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  margin-bottom: 28px;
}

.relacionados__titulo {
  margin: 0;
  font-family: var(--font-primaria);
  font-size: 29px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-primario);
}

.enlace-flecha, .contai {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  color: #5c1238;
}

.relacionados__lista {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: start;
  gap: 22px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* ---------- pantallas pequeñas ---------- */
@media (max-width: 1100px) {
  .relacionados__lista {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .producto {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .relacionados__lista {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 540px) {
  .detalle {
    min-height: 0;
    padding: 16px 16px 80px;
  }

  .producto {
    gap: 18px;
  }

  .info {
    min-width: 0;
    margin-top: 12px;
  }

  .galeria__imagen {
    width: 100%;
    border-radius: 20px;
  }

  .miniaturas {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 82px));
    gap: 8px;
    margin-top: 12px;
  }

  .miniaturas li {
    min-width: 0;
  }

  .miniatura {
    width: 100%;
    border-radius: 12px;
  }

  .textoImgAgotado {
    right: 12px;
    bottom: 18px;
    left: 12px;
    transform: none;
    padding: 8px 12px;
    text-align: center;
  }

  .info__fila {
    gap: 8px;
  }

  .info__titulo {
    margin-top: 12px;
    font-size: 1.625rem;
    line-height: 1.2;
  }

  .info__precio {
    margin: 22px 0 18px;
    font-size: 2rem;
  }

  .info__descripcion {
    margin-bottom: 16px;
    font-size: 0.875rem;
    line-height: 1.65;
  }

  .tonos {
    width: 100%;
    box-sizing: border-box;
    margin-bottom: 16px;
    padding: 12px 14px 14px;
    border: 1px solid #f8dce5;
    border-radius: 16px;
    background: #fdfafa;
  }

  .tonos__titulo {
    display: block;
    float: left;
    width: 100%;
    box-sizing: border-box;
    margin: 0 0 8px;
    padding: 0;
    font-size: 0.8125rem;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
  }

  .tonos__lista {
    clear: both;
    display: flex;
    flex-wrap: nowrap;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    overflow-x: auto;
    gap: 10px 12px;
    scrollbar-width: none;
    -ms-overflow-style: none;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-x: contain;
  }

  .tonos__lista::-webkit-scrollbar {
    display: none;
  }

  .tono {
    flex: 0 0 64px;
  }

  .tono__contenido {
    flex-direction: column;
    justify-content: flex-start;
    gap: 6px;
    padding: 0;
    background: transparent;
    text-align: center;
  }

  .tono__contenido--sin-stock {
    background: transparent;
  }

  .tono__color {
    width: 36px;
    height: 36px;
  }

  .tono__texto {
    justify-items: center;
    line-height: 1.35;
  }

  .tono__nombre,
  .tono__stock {
    font-size: 0.6875rem;
    font-weight: 400;
  }

  .compra__o__preguntar__disponibilidad {
    margin-bottom: 16px;
    padding: 16px;
    border: 1px solid #c9f5df;
    border-radius: 16px;
    background: #f3fbf7;
    box-shadow: 0 3px 12px rgba(27, 139, 87, 0.06);
  }

  .compra__o__preguntar__titulo {
    margin-bottom: 4px;
    font-family: var(--font-secundaria);
    font-size: 0.875rem;
    font-weight: 600;
    color: #242424;
  }

  .compra__o__preguntar__disponibilidad__texto {
    margin-bottom: 12px;
    font-size: 0.75rem;
    line-height: 1.45;
  }

  .ventajas {
    gap: 10px;
  }

  .ventaja {
    min-height: 45px;
    padding: 10px 12px;
    border: 1px solid #f1f1f1;
    border-radius: 13px;
    background: #fbfbfb;
    font-size: 0.85rem;
  }

  .relacionados {
    margin-top: 20px;
    padding-top: 44px;
    border-top: 1px solid #f8dce5;
  }

  .relacionados__encabezado {
    flex-wrap: nowrap;
    gap: 10px;
    margin-bottom: 18px;
  }

  .relacionados__titulo {
    font-size: 1.25rem;
  }

  .contai {
    flex-shrink: 0;
    gap: 3px;
    font-size: 0.6875rem;
  }

  .enlace-flecha {
    font-size: 0.82rem;
  }

  .relacionados__lista {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 26px 14px;
  }
}

</style>
