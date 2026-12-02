<script setup>
import { computed, ref } from 'vue'
import { crearWhatsappUrl } from '@/config/contacto'
import BaseButton from './BaseButton.vue';

const botonEnHover = ref(false)

const props = defineProps({
  // Mismo formato que devuelve tu API:
  // { id, nombre, descripcion, precio, imagenes, categoria_nombre, variantes, stock_total }
  producto: { type: Object, required: true },
})

const disponible = computed(() => props.producto.stock_total > 0)

// La primera imagen de la lista es la principal
const imagenPrincipal = computed(() => props.producto.imagenes?.[0]?.imagen || undefined)

// "18500.00" -> "$18.500 COP"
const precioFormateado = computed(() => {
  const valor = Number(props.producto.precio)
  return `$${new Intl.NumberFormat('es-CO', { useGrouping: 'always' }).format(valor)} COP`
})

// Solo las variantes que tienen color (un producto sin tonos no muestra esta fila)
const tonos = computed(() => (props.producto.variantes ?? []).filter((v) => v.color_hex))
const coloresVisibles = computed(() => tonos.value.slice(0, 3))

const textoTonos = computed(() => {
  if (tonos.value.length === 1) return tonos.value[0].nombre_tono || '1 tono'
  return `${tonos.value.length} tonos`
})

const consultarPorWhatsApp = () => {
  const url = crearWhatsappUrl(
    `Hola, quiero que me hables de este producto:\n` +
    `• ${props.producto.nombre}\n` +
    `• Referencia: ${props.producto.referencia}`
  )

  window.open(url, '_blank', 'noopener,noreferrer')
}

</script>

<template>
  <article class="tarjeta" :class="{ 'tarjeta--agotado': !disponible }">
    <div class="tarjeta__media">
      <img class="tarjeta__imagen" :src="imagenPrincipal" alt="" loading="lazy" />
      
      <p
        class="tarjeta__estado"
        :class="disponible ? 'tarjeta__estado--disponible' : 'tarjeta__estado--agotado'"
      >
        {{ disponible ? 'Disponible' : 'Agotado' }}
      </p>
    </div>
  
    <div v-if="tonos.length" class="tonos">
      <span
        v-for="tono in coloresVisibles"
        :key="tono.id"
        class="tonos__color"
        :style="{ background: tono.color_hex }"
        aria-hidden="true"
      >
      </span>
      <p class="tonos__texto">{{ textoTonos }}</p>
    </div>
  
    <p v-if="producto.categoria_nombre" class="tarjeta__categoria">{{ producto.categoria_nombre }}</p>
    <h3 class="tarjeta__titulo">{{ producto.nombre }}</h3>
    <p class="tarjeta__descripcion">{{ producto.descripcion }}</p>
    <p class="tarjeta__precio">{{ precioFormateado }}</p>
  
    <BaseButton class="btn" :variant="botonEnHover ? 'tertiary' : 'primary'" height="38px" @mouseenter="botonEnHover = true" @mouseleave="botonEnHover = false" @click="consultarPorWhatsApp">
      <font-awesome-icon icon="fa-solid fa-message" aria-hidden="true" />
      Consultar por WhatsApp
    </BaseButton>
  </article>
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

.tarjeta {
  padding: 14px;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 4px 24px rgba(123, 40, 72, 0.06);
  font-family: var(--font-secundaria);
  transition: 0.5s;
}

.tarjeta:hover {
  cursor: pointer;
  background: #fffbfb;
  box-shadow: 2px 3px 8px rgba(0, 0, 0, 0.233);
}

/* imagen + etiqueta de estado */
.tarjeta__media {
  position: relative;
}

.tarjeta__imagen {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 15;
  border-radius: 16px;
  background: #f9eef3;
  object-fit: cover;
}

.tarjeta--agotado .tarjeta__imagen {
  opacity: 0.8;
  filter: grayscale(0.4);
}

.tarjeta__estado {
  position: absolute;
  top: 12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 4px 10px;
  border-radius: 999px;
  background: #fff;
  font-size: 0.6875rem;
  font-weight: 600;
  line-height: 1.4;
}

.tarjeta__estado::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.tarjeta__estado--disponible {
  color: var(--color-primario);
}

.tarjeta__estado--agotado {
  color: #6b5560;
}

.tonos {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 12px;
}

.tonos__color {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
}

.tonos__texto {
  margin: 0 0 0 6px;
  font-size: 0.75rem;
  color: #6b5560;
}

/* ---------- Textos ---------- */
.tarjeta__categoria {
  margin: 8px 0 0;
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #9a4a6c;
}

.tarjeta__titulo {
  margin: 4px 0 8px;
  font-family: var(--font-primaria);
  font-size: 1.1875rem;
  font-weight: 600;
  line-height: 1.3;
  color: #2a1a22;
}

/* Máximo 3 líneas, para que descripciones largas no deformen la tarjeta */
.tarjeta__descripcion {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  margin: 0;
  overflow: hidden;
  font-size: 0.875rem;
  line-height: 1.45;
  color: #4a3a41;
}

.tarjeta__precio {
  margin: 14px 0 0;
  font-family: var(--font-primaria);
  font-size: 1.625rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-primario);
}

.btn {
  margin-top: 14px;
}

</style>
