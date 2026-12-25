<script setup>
import { computed, ref } from 'vue'
import { crearWhatsappUrl } from '@/config/contacto'
import BaseButton from './BaseButton.vue';

const botonEnHover = ref(false)

const props = defineProps({
  producto: { type: Object, required: true },
})

const disponible = computed(() => props.producto.stock_total > 0)

// La primera imagen de la lista es la principal
const imagenPrincipal = computed(() => props.producto.imagenes?.[0]?.imagen || undefined)

const precioFormateado = computed(() => {
  const valor = Number(props.producto.precio)
  return `$${new Intl.NumberFormat('es-CO', { useGrouping: 'always' }).format(valor)} COP`
})

const consultarPorWhatsApp = () => {
  if (disponible.value > 0) {
    const url = crearWhatsappUrl(
      `Hola, quiero que me hables de este producto:\n` +
      `• ${props.producto.nombre}\n` +
      `• Referencia: ${props.producto.referencia}`
    )
    window.open(url, '_blank', 'noopener,noreferrer')
  } else {
    const url = crearWhatsappUrl(
      `Hola, quiero saber cuándo estará disponible de nuevo este producto:\n` +
      `• ${props.producto.nombre}\n` +
      `• Referencia: ${props.producto.referencia}`
    )
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}

const targetaEstado = ref("")

if (props.producto.stock_total > 5) {
  targetaEstado.value = "Disponible"
} else if (props.producto.stock_total < 1) {
  targetaEstado.value = "Agotado"
} else {
  targetaEstado.value = "Pocas unidades"
}

</script>

<template>
  <article class="tarjeta" :class="{ 'tarjeta--agotado': !disponible }">
    <router-link :to="{ name: 'detallesproducto', params: { id: producto.id } }" class="tarjeta__media">
      <img class="tarjeta__imagen" :src="imagenPrincipal" alt="" loading="lazy" />
      
      <p
        class="tarjeta__estado"
        :class="{
          'tarjeta__estado--disponible': targetaEstado === 'Disponible',
          'tarjeta__estado--agotado': targetaEstado === 'Agotado',
          'tarjeta__estado--pocas-unidades': targetaEstado === 'Pocas unidades',
        }"
      >
        {{ targetaEstado }}
      </p>
    </router-link>
  
    <div v-if="producto.categoria_nombre" class="tarjeta__meta">
      <span class="tarjeta__categoria">{{ producto.categoria_nombre }}</span>
    </div>
    <h3 class="tarjeta__titulo">{{ producto.nombre }}</h3>
    <p class="tarjeta__descripcion">{{ producto.descripcion }}</p>
    <p class="tarjeta__precio">{{ precioFormateado }}</p>
  
    <BaseButton class="btn" :variant="!disponible ? 'secondary' : botonEnHover ? 'tertiary' : 'primary'" height="38px" @mouseenter="botonEnHover = true" @mouseleave="botonEnHover = false" @click="consultarPorWhatsApp">
      <font-awesome-icon class="tarjeta__icono" icon="fa-solid fa-message" aria-hidden="true" />
      {{ disponible ? 'Consultar por WhatsApp' : 'Consultar disponibilidad' }}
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
  background: #fffbfb;
  box-shadow: 2px 3px 8px rgba(0, 0, 0, 0.233);
}

.tarjeta__media {
  position: relative;
}

.tarjeta__media {
  cursor: pointer;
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
  white-space: nowrap;
}

.tarjeta__estado::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.tarjeta__estado--disponible {
  color: #0e7505;
}

.tarjeta__estado--agotado {
  color: #6b5560;
}

.tarjeta__estado--pocas-unidades {
  color: #bd6806;
}

.tarjeta__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}

.tarjeta__categoria {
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

.tarjeta__descripcion {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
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

@media (max-width: 540px) {
  .tarjeta__media {
    display: block;
    margin: -14px -14px 0;
  }

  .tarjeta .btn {
    gap: 4px;
    padding: 0 6px;
    font-size: 0.7rem;
    white-space: nowrap;
  }

  .tarjeta__icono {
    display: none;
  }

  .tarjeta__imagen {
    border-radius: 20px 20px 0 0;
  }

  .tarjeta__descripcion {
    display: none;
  }

  .tarjeta__titulo {
    display: -webkit-box;
    height: 2.6em;
    overflow: hidden;
    font-size: 0.85rem;
    font-family: var(--font-secundaria);
    font-weight: 600;
    line-height: 1.3;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .tarjeta__precio {
    font-size: 1.3rem;
  }
}

</style>
