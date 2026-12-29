<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router';
import { crearWhatsappUrl, whatsappUrl } from '@/config/contacto'
import { obtenerProductos } from '@/services/productos';
import BaseButton from '@/components/BaseButton.vue';
import TargetaCategoria from '@/components/TargetaCategoria.vue';
import TarjetaProducto from '@/components/TarjetaProducto.vue';
import categLabios from '@/assets/images/categ-labios.webp'
import categOjos from '@/assets/images/categ-ojos.webp'
import categCejas from '@/assets/images/categ-cejas.webp'
import categRostro from '@/assets/images/categ-rostro.webp'
import categMejillas from '@/assets/images/categ-mejillas.webp'

const contactarPorWhatsApp = () => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

const router = useRouter();

function verCatalogo() {
  router.push("/catalogo")
}

const beneficios = [
  {
    icono: 'fa-solid fa-message',
    titulo: 'Atención por WhatsApp',
    descripcion: 'Asesoría directa, respuesta instantánea y atención cálida para resolver dudas sobre tonos y texturas.',
  },
  {
    icono: 'fa-solid fa-truck',
    titulo: 'Envíos Seguros y Rápidos',
    descripcion: 'Empaque protegido para que tus productos lleguen impecables a tu puerta.',
  },
  {
    icono: 'fa-solid fa-clock-rotate-left',
    titulo: 'Catálogo en Tiempo Real',
    descripcion: 'Stock verificado al instante, lanzamientos en tendencia y las últimas novedades de temporada.',
  },
]

const categorias = [
  {
    id: 1,
    nombre: 'Labios',
    descripcion: 'Color y cuidado para unos labios que lucen y se sienten increíbles.',
    imagen: categLabios,
  },
  {
    id: 2,
    nombre: 'Ojos',
    descripcion: 'Dale profundidad y expresión a tu mirada con tonos para cada ocasión.',
    imagen: categOjos,
  },
  {
    id: 3,
    nombre: 'Cejas',
    descripcion: 'Define y enmarca tu mirada con un acabado natural y pulido.',
    imagen: categCejas,
  },
  {
    id: 4,
    nombre: 'Rostro / Piel',
    descripcion: 'Un acabado uniforme y luminoso para una piel que se ve y se siente bien.',
    imagen: categRostro,
  },
  {
    id: 5,
    nombre: 'Mejillas',
    descripcion: 'Un toque de color que realza tu rostro con un efecto fresco y natural.',
    imagen: categMejillas,
  },
]

const productosNuevos = ref([]);

onMounted(async () => {
  try {
    const response = await obtenerProductos({
      ordering: '-fecha_creacion'
    });

    productosNuevos.value = (response.results ?? response).slice(0, 4);
  } catch (error) {
    console.log("error al obtener los 4 productos más recientes: ", error)
  }
})

const pasos = [
  {
    numero: '01',
    titulo: 'Explora el Catálogo',
    descripcion:
      'Navega por nuestra selección digital de cosméticos con fotos reales, descripciones detalladas y tonos actualizados.',
  },
  {
    numero: '02',
    titulo: 'Pide por WhatsApp',
    descripcion:
      'Elige tu producto favorito y pulsa el botón de WhatsApp. Responderemos al instante confirmando stock.',
  },
  {
    numero: '03',
    titulo: 'Pago y Entrega',
    descripcion:
      'Coordinamos tu método de pago preferido (efectivo o transferencia por Nequi, Bancolombia u otro) y despachamos de inmediato.',
  },
]

const datosEntrega = [
  {
    icono: 'fa-solid fa-clock',
    titulo: 'Atención WhatsApp',
    detalle: 'Lunes a Domingo: 8:00 AM – 7:00 PM',
  },
  {
    icono: 'fa-solid fa-cube',
    titulo: 'Entregas coordinadas',
    detalle: 'Confirmamos la fecha y la hora de tu entrega por WhatsApp',
  },
]

const contactarPorWhatsAppParaTono = () => window.open(crearWhatsappUrl('Hola, quiero una asesoría de tono por favor'), '_blank', 'noopener,noreferrer')

</script>

<template>
  <div class="home">
    <!-- bienvenida -->
    <section class="hero" aria-labelledby="hero-titulo">
      <img class="hero__fondo" src="/img-bolsa-paulure.jpeg" alt="" fetchpriority="high" />

      <div class="hero__texto">
        <h1 id="hero-titulo" class="hero-titulo-principal" v-revelar>
          Maquillaje que realza tu belleza,
          <br>
          con envíos a toda Colombia
        </h1>

        <p class="hero__descripcion" v-revelar>
          Labios, ojos, cejas, rostro y mejillas. Explora el catálogo y haz
          <br>
          tu pedido directo por WhatsApp
        </p>

        <div class="hero__acciones">
          <BaseButton variant="primary" padding="0 24px" height="48px" :block="false" @click="verCatalogo" v-revelar>
            Explorar Catálogo
            <font-awesome-icon icon="fa-solid fa-arrow-right" aria-hidden="true" />
          </BaseButton>

          <BaseButton variant="tertiary" padding="0 24px" height="48px" :block="false" @click="contactarPorWhatsApp" v-revelar>
            <font-awesome-icon icon="fa-solid fa-message" aria-hidden="true" />
            Consultar por WhatsApp
          </BaseButton>
        </div>
      </div>
    </section>

    <!-- beneficios -->
    <section class="beneficios" aria-labelledby="beneficios-titulo">
      <h2 id="beneficios-titulo" class="sr-only">Por qué comprar en PauLure</h2>

      <ul class="beneficios__lista">
        <li v-for="beneficio in beneficios" :key="beneficio.titulo" class="beneficio" v-revelar>
          <span class="beneficio__icono">
            <font-awesome-icon :icon="beneficio.icono" aria-hidden="true" />
          </span>
          <h3 class="beneficio__titulo">{{ beneficio.titulo }}</h3>
          <p class="beneficio__descripcion">{{ beneficio.descripcion }}</p>
        </li>
      </ul>
    </section>

    <!-- categorías -->
    <section class="categorias" aria-labelledby="categorias-titulo">
      <header class="categorias__encabezado">
        <h2 id="categorias-titulo" class="categorias__titulo" v-revelar>Explora por Categoría</h2>

        <div class="contai">
          <router-link to="/catalogo" class="categorias__enlace enlace-animado">
            Ver catálogo completo
          </router-link>
          <font-awesome-icon icon="fa-solid fa-arrow-right" aria-hidden="true" />
        </div>
      </header>

      <div class="categorias__lista">
        <TargetaCategoria v-for="categoria in categorias" :key="categoria.id" :categoria="categoria" v-revelar />
      </div>
    </section>

    <!-- productos más recientes -->
    <section class="nuevos" aria-labelledby="nuevos-titulo">
      <header class="nuevos__encabezado">
        <h2 id="nuevos-titulo" class="nuevos__titulo" v-revelar>Lo más nuevo de PauLure</h2>
        <p class="nuevos__subtitulo">Nuestros productos más recientes</p>
      </header>

      <div class="nuevos__lista">
        <TarjetaProducto
          v-for="(producto, index) in productosNuevos"
          :key="producto.id"
          :producto="producto"
          v-revelar="index * 80"
        />
      </div>
    </section>

    <!-- pasos para comprar -->
    <section class="pasos" aria-labelledby="pasos-titulo">
      <header class="pasos__encabezado">
        <h2 id="pasos-titulo" class="pasos__titulo" v-revelar>¿Cómo comprar en PauLure?</h2>
        <p class="pasos__subtitulo">Un proceso rápido y 100% personalizado para ti.</p>
      </header>

      <ul class="pasos__lista">
        <li v-for="paso in pasos" :key="paso.numero" class="paso" v-revelar>
          <span class="paso__numero" aria-hidden="true">{{ paso.numero }}</span>
          <h3 class="paso__titulo">{{ paso.titulo }}</h3>
          <p class="paso__descripcion">{{ paso.descripcion }}</p>
        </li>
      </ul>

      <div class="pasos__cta">
        <BaseButton variant="primary" padding="0 55px" height="48px" :block="false" @click="contactarPorWhatsApp">
          Iniciar pedido ahora por WhatsApp
          <font-awesome-icon icon="fa-solid fa-arrow-right" aria-hidden="true" />
        </BaseButton>
      </div>
    </section>

    <!-- cobertura y entregas -->
    <section class="cobertura" aria-labelledby="cobertura-titulo" v-revelar>
      <div class="cobertura__tarjeta">
        <div class="cobertura__info">
          <h2 id="cobertura-titulo" class="cobertura__titulo">
            Llevamos tu maquillaje a cualquier parte de Colombia
          </h2>

          <p class="cobertura__descripcion">
            Recibe tus productos favoritos directo en tu puerta, realizamos envíos a toda Colombia, con entrega en 30 minutos en Hatonuevo (La Guajira). Cuidamos cada detalle del embalaje para que tu pedido llegue impecable.
          </p>

          <ul class="datos">
            <li v-for="dato in datosEntrega" :key="dato.titulo" class="dato">
              <span class="dato__icono">
                <font-awesome-icon :icon="dato.icono" aria-hidden="true" />
              </span>
              <div>
                <p class="dato__titulo">{{ dato.titulo }}</p>
                <p class="dato__detalle">{{ dato.detalle }}</p>
              </div>
            </li>
          </ul>
        </div>

        <aside class="asesoria" aria-labelledby="asesoria-titulo">
          <span class="asesoria__icono">
            <font-awesome-icon icon="fa-solid fa-headset" aria-hidden="true" />
          </span>
          <h3 id="asesoria-titulo" class="asesoria__titulo">¿Dudas con tu tono?</h3>
          <p class="asesoria__texto">
            Envíanos una foto sin filtro y te orientaramos con el match perfecto.
          </p>
          <BaseButton variant="primary" padding="0 32px" height="38px" :block="false"
            @click="contactarPorWhatsAppParaTono">
            <font-awesome-icon icon="fa-solid fa-heart" aria-hidden="true" />
            Asesoría de Tono Gratis
          </BaseButton>
        </aside>
      </div>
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

/* ---------- hero ---------- */
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  place-items: center;
  min-height: calc(90vh - 80px);
  padding: 64px 30px;
  background: #fff6fb;
  font-family: var(--font-secundaria);
  text-align: center;
}

/* imagen de fondo (decorativa) */
.hero__fondo {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(ellipse at center, rgba(255, 246, 251, 0.5) 0%, rgba(255, 246, 251, 0) 70%),
    linear-gradient(
      180deg,
      rgba(255, 245, 250, 0.85) 0%,
      rgba(255, 240, 247, 0.62) 55%,
      rgba(36, 36, 36, 0.726) 100%
    );
  pointer-events: none;
}

.hero__texto {
  max-width: 52rem;
}

.hero__acciones {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 38px;
}

@media (max-width: 540px) {
  .hero {
    padding: 48px 20px;
  }
}

/* ---------- beneficios ---------- */
.beneficios {
  padding: 40px 20px 48px;
  background: #fff9fc;
  font-family: var(--font-secundaria);
}

.beneficios__lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.beneficio {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 28px 28px;
  border-radius: 20px;
  background: #fff;
  text-align: center;
  box-shadow: 0 4px 24px rgba(123, 40, 72, 0.05);
}

.beneficio__icono {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: #ffdde6;
  font-size: 1.125rem;
  color: var(--color-primario);
}

.beneficio__titulo {
  margin: 16px 0 8px;
  font-family: var(--font-primaria);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-primario);
}

.beneficio__descripcion {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.45;
  color: #4a3a41;
}

/* ---------- categorías ---------- */
.categorias {
  padding: 40px 20px 48px;
  background: #fcf3f8;
  font-family: var(--font-secundaria);
}

.categorias__encabezado {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  margin-bottom: 32px;
}

.categorias__titulo {
  margin: 0;
  font-family: var(--font-primaria);
  font-size: clamp(1.75rem, 3.5vw, 2.25rem);
  font-weight: 600;
  line-height: 1.2;
  color: #5c1238;
}

.categorias__enlace, .contai {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  color: #5c1238;
}

.categorias__lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  align-items: start;
  gap: 21px;
}

/* ---------- productos más nuevos ---------- */
.nuevos {
  padding: 40px 20px 56px;
  background: #fff9fc;
  font-family: var(--font-secundaria);
}

.nuevos__encabezado {
  margin-bottom: 40px;
  text-align: center;
}

.nuevos__titulo {
  margin: 0;
  font-family: var(--font-primaria);
  font-size: clamp(1.75rem, 3.5vw, 2.25rem);
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-primario);
}

.nuevos__subtitulo {
  margin: 8px 0 0;
  font-size: 0.9375rem;
  color: #4a3a41;
}

.nuevos__lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  align-items: start;
  gap: 18px;
  max-width: 1580px;
  margin: 0 auto;
}

/* ---------- Cómo comprar ---------- */
.pasos {
  padding: 40px 20px;
  background: #f7eef3;
  font-family: var(--font-secundaria);
}

.pasos__encabezado {
  margin-bottom: 48px;
  text-align: center;
}

.pasos__titulo {
  margin: 0;
  font-family: var(--font-primaria);
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 600;
  line-height: 1.2;
  color: #5c1238;
}

.pasos__subtitulo {
  margin: 8px 0 0;
  font-size: 0.9375rem;
  color: #4a3a41;
}

.pasos__lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 400px));
  justify-content: center;
  gap: 30px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.paso {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 36px 32px;
  border-radius: 20px;
  background: #fff;
  text-align: center;
  box-shadow: 0 4px 24px rgba(123, 40, 72, 0.05);
}

.paso__numero {
  display: grid;
  place-items: center;
  width: 62px;
  height: 62px;
  border-radius: 14px;
  background: #ffd9e3;
  font-family: var(--font-primaria);
  font-size: 1.5rem;
  font-weight: 600;
  color: #5c1238;
}

.paso__titulo {
  margin: 24px 0 8px;
  font-family: var(--font-primaria);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  color: #5c1238;
}

.paso__descripcion {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: #4a3a41;
}

.pasos__cta {
  display: flex;
  justify-content: center;
  margin-top: 46px;
}

/* ---------- Cobertura y entregas ---------- */
.cobertura {
  padding: 40px 20px;
  background: #fff9fc;
  font-family: var(--font-secundaria);
}

.cobertura__tarjeta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 355px);
  align-items: center;
  gap: 32px 48px;
  padding: 48px;
  border-radius: 28px;
  background: #fff;
  box-shadow: 0 10px 40px rgba(123, 40, 72, 0.08);
}

.cobertura__titulo {
  margin: 0 0 16px;
  font-family: var(--font-primaria);
  font-size: 1.625rem;
  font-weight: 600;
  line-height: 1.25;
  color: #5c1238;
}

.cobertura__descripcion {
  margin: 0;
  font-size: 1rem;
  line-height: 1.55;
  color: #4a3a41;
}

.datos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px 32px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
}

.dato {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dato__icono {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f4e9ee;
  font-size: 0.875rem;
  color: var(--color-primario);
}

.dato__titulo {
  margin: 0;
  font-size: 0.89rem;
  font-weight: 600;
  line-height: 1.4;
  color: #2f2227;
}

.dato__detalle {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.4;
  color: #4a3a41;
}

.asesoria {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
  border-radius: 20px;
  background: #f9eef3;
  text-align: center;
}

.asesoria__icono {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-primario);
  font-size: 1.125rem;
  color: #fff;
}

.asesoria__titulo {
  margin: 12px 0 6px;
  font-family: var(--font-primaria);
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-primario);
}

.asesoria__texto {
  margin: 0 0 16px;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: #4a3a41;
}

@media (max-width: 900px) {
  .cobertura__tarjeta {
    grid-template-columns: 1fr;
    padding: 28px 22px;
  }
}

/* para móviles */

@media (max-width: 540px) {
  /* ---------- Hero ---------- */
  .hero {
    align-items: end;
    justify-items: start;
    min-height: 540px;
    padding: 32px 16px 28px;
    text-align: left;
  }

  .hero__fondo {
    object-position: 70% center;
  }

  .hero::before {
    background: linear-gradient(
      180deg,
      rgba(40, 15, 28, 0) 0%,
      rgba(40, 15, 28, 0.3) 45%,
      rgba(40, 15, 28, 0.88) 100%
    );
  }

  .hero__texto {
    width: 100%;
  }

  .hero__texto br {
    display: none;
  }

  .hero-titulo-principal {
    margin: 0 0 14px;
    padding-bottom: 18px;
    font-size: clamp(1.75rem, 8.5vw, 2.25rem);
    line-height: 1.2;
    text-align: left;
    color: #fff;
  }

  .hero__descripcion {
    display: none;
  }

  .hero__acciones {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin-top: 24px;
  }

  /* ---------- Beneficios ---------- */
  .beneficios {
    padding: 24px 16px 32px;
  }

  .beneficios__lista {
    gap: 12px;
  }

  .beneficio {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-areas:
      'icono titulo'
      'icono descripcion';
    column-gap: 14px;
    align-items: start;
    padding: 16px;
    border-radius: 16px;
    text-align: left;
  }

  .beneficio__icono {
    grid-area: icono;
    align-self: center;
    width: 48px;
    height: 48px;
    border-radius: 14px;
  }

  .beneficio__titulo {
    grid-area: titulo;
    margin: 0 0 2px;
    font-family: var(--font-secundaria);
    font-size: 0.9375rem;
    color: #2f2227;
  }

  .beneficio__descripcion {
    grid-area: descripcion;
    font-size: 0.8125rem;
  }

  /* ---------- Categorías ---------- */
  .categorias {
    padding: 32px 16px 36px;
  }

  .categorias__encabezado {
    flex-wrap: nowrap;
    gap: 12px;
    margin-bottom: 20px;
  }

  .categorias__titulo {
    font-size: 1.125rem;
  }

  .categorias__enlace,
  .contai {
    flex-shrink: 0;
    font-size: 0.8rem;
    white-space: nowrap;
  }

  .categorias__lista {
    grid-template-columns: repeat(2, 1fr);
    align-items: stretch;
    gap: 12px;
  }

  .categorias__lista > :nth-child(n + 5) {
    display: none;
  }

  /* ---------- Lo más nuevo ---------- */
  .nuevos {
    padding: 32px 16px 40px;
  }

  .nuevos__encabezado {
    margin-bottom: 24px;
  }

  .nuevos__titulo {
    font-size: 1.5rem;
  }

  .nuevos__subtitulo {
    font-size: 0.8125rem;
  }

  .nuevos__lista {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  /* ---------- Cómo comprar ---------- */
  .pasos {
    padding: 32px 16px 36px;
  }

  .pasos__encabezado {
    margin-bottom: 24px;
  }

  .pasos__titulo {
    font-size: 1.5rem;
  }

  .pasos__subtitulo {
    font-size: 0.8125rem;
  }

  .pasos__lista {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .paso {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-areas:
      'numero titulo'
      'numero descripcion';
    column-gap: 16px;
    align-items: start;
    padding: 18px 16px;
    border-radius: 16px;
    text-align: left;
  }

  .paso__numero {
    grid-area: numero;
    width: 44px;
    height: 44px;
    border-radius: 12px;
    font-size: 1.125rem;
  }

  .paso__titulo {
    grid-area: titulo;
    margin: 0 0 4px;
    font-size: 1.0625rem;
  }

  .paso__descripcion {
    grid-area: descripcion;
    font-size: 0.8125rem;
    line-height: 1.5;
  }

  .pasos__cta {
    margin-top: 24px;
  }

  .pasos__cta :deep(.btn) {
    width: 100%;
    padding: 0 16px;
  }

  /* ---------- Cobertura ---------- */
  .cobertura {
    padding: 16px 16px 32px;
  }

  .cobertura__tarjeta {
    gap: 16px;
    padding: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }

  .cobertura__info {
    padding: 22px 20px;
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 6px 24px rgba(123, 40, 72, 0.08);
  }

  .cobertura__titulo {
    margin-bottom: 12px;
    font-size: 1.375rem;
  }

  .cobertura__descripcion {
    font-size: 0.875rem;
    line-height: 1.55;
  }

  .datos {
    grid-template-columns: 1fr;
    gap: 10px;
    margin-top: 18px;
    padding-top: 16px;
    border-top: 1px solid rgba(123, 40, 72, 0.1);
  }

  .dato {
    gap: 10px;
  }

  .dato__icono {
    width: auto;
    height: auto;
    background: none;
    font-size: 0.875rem;
  }

  .dato__titulo,
  .dato__detalle {
    display: inline;
    font-size: 0.8125rem;
  }

  .dato__titulo::after {
    content: ': ';
  }

  .asesoria {
    padding: 22px 20px;
    border-radius: 20px;
  }

  .asesoria :deep(.btn) {
    width: 100%;
    padding: 0 16px;
  }
}

</style>
