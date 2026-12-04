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
    icono: 'fa-solid fa-truck-arrow-right',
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

    productosNuevos.value = response.results.slice(0, 4) ?? response.slice(0, 4);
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
      <div class="hero__texto">
        <h1 id="hero-titulo" class="hero__titulo">Realza tu belleza auténtica con PauLure</h1>

        <p class="hero__descripcion">
          Descubre nuestra selecta colección de labiales, pestañas y cosméticos en tendencia.
          Consulta disponibilidad y haz tu pedido directo por WhatsApp sin complicaciones.
        </p>

        <div class="hero__acciones">
          <BaseButton variant="primary" padding="0 24px" height="48px" :block="false" @click="verCatalogo">
            Explorar Catálogo
            <font-awesome-icon icon="fa-solid fa-arrow-right" aria-hidden="true" />
          </BaseButton>

          <BaseButton variant="tertiary" padding="0 24px" height="48px" :block="false" @click="contactarPorWhatsApp">
            <font-awesome-icon icon="fa-solid fa-message" aria-hidden="true" />
            Consultar por WhatsApp
          </BaseButton>
        </div>
      </div>

      <figure class="hero__figura">
        <img
          class="hero__imagen"
          src="/img-bolsa-paulure.jpg"
          alt="Bolsa PauLure sobre una mesa con distintos productos al rededor"
          fetchpriority="high"
        />
      </figure>
    </section>

    <!-- beneficios -->
    <section class="beneficios" aria-labelledby="beneficios-titulo">
      <h2 id="beneficios-titulo" class="sr-only">Por qué comprar en PauLure</h2>

      <ul class="beneficios__lista">
          <li v-for="beneficio in beneficios" :key="beneficio.titulo" class="beneficio">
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
        <h2 id="categorias-titulo" class="categorias__titulo">Explora por Categoría</h2>
        
        <div class="contai">
          <router-link to="/catalogo" class="categorias__enlace enlace-animado">
            Ver catálogo completo
          </router-link>
          <font-awesome-icon icon="fa-solid fa-arrow-right" aria-hidden="true" />
        </div>
      </header>

      <div class="categorias__lista">
        <TargetaCategoria
          v-for="categoria in categorias"
          :key="categoria.id"
          :categoria="categoria"
        />
      </div>
    </section>

    <!-- productos más recientes -->
    <section class="nuevos" aria-labelledby="nuevos-titulo">
      <header class="nuevos__encabezado">
        <h2 id="nuevos-titulo" class="nuevos__titulo">Lo más nuevo de PauLure</h2>
        <p class="nuevos__subtitulo">Nuestros productos más recientes</p>
      </header>

      <div class="nuevos__lista">
        <TarjetaProducto
          v-for="producto in productosNuevos"
          :key="producto.id"
          :producto="producto"
        />
      </div>
    </section>

    <!-- pasos para comprar -->
    <section class="pasos" aria-labelledby="pasos-titulo">
      <header class="pasos__encabezado">
        <p class="pasos__etiqueta">Experiencia sin fricción</p>
        <h2 id="pasos-titulo" class="pasos__titulo">¿Cómo comprar en PauLure?</h2>
        <p class="pasos__subtitulo">Un proceso rápido, transparente y 100% personalizado para ti.</p>
      </header>

      <ul class="pasos__lista">
          <li v-for="paso in pasos" :key="paso.numero" class="paso">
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
    <section class="cobertura" aria-labelledby="cobertura-titulo">
      <div class="cobertura__tarjeta">
        <div class="cobertura__info">
          <p class="cobertura__etiqueta">
            <font-awesome-icon icon="fa-solid fa-truck" aria-hidden="true" />
            Entregas en Hatonuevo (La Guajira) y Valledupar (Cesar)
          </p>

          <h2 id="cobertura-titulo" class="cobertura__titulo">
            Llevamos tu maquillaje a Hatonuevo y Valledupar
          </h2>

          <p class="cobertura__descripcion">
            Recibe tus productos favoritos directo en tu puerta en Hatonuevo y Valledupar.
            Escríbenos por WhatsApp, elige lo que más te guste y coordinamos contigo la fecha y la
            hora de tu entrega. Cuidamos cada detalle del embalaje para que tu pedido llegue
            impecable.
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
          <BaseButton variant="primary" padding="0 32px" height="38px" :block="false" @click="contactarPorWhatsAppParaTono">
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

.hero {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 464px);
  align-items: center;
  gap: 48px 64px;
  min-height: calc(90vh - 80px);
  padding: 0px 30px;
  background: #fff6fb;
  font-family: var(--font-secundaria);
}

/* manchas difuminadas del fondo */
.hero::before,
.hero::after {
  content: '';
  position: absolute;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 227, 236, 1) 0%, rgba(255, 227, 236, 0) 70%);
  pointer-events: none;
}

.hero::before {
  top: -170px;
  right: -160px;
}

.hero::after {
  bottom: -154px;
  left: -160px;
}

.hero__texto,
.hero__figura {
  position: relative;
  z-index: 1;
}

.hero__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 32px;
}

.hero__figura {
  justify-self: end;
  width: 100%;
  max-width: 464px;
  margin: 0;
}

.hero__imagen {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: 28px;
  background: #f3e8ee;
  object-fit: cover;
  box-shadow: 0 20px 50px rgba(92, 18, 56, 0.18);
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero__figura {
    justify-self: center;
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

.pasos__etiqueta {
  margin: 0 0 8px;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #9a4a6c;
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

.cobertura__etiqueta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 18px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #ffd9e3;
  font-size: 0.75rem;
  font-weight: 500;
  color: #5c1238;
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
  align-items: flex-start;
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

</style>
