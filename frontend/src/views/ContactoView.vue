<!-- src/views/ContactoView.vue -->
<script setup>
import BaseButton from '@/components/BaseButton.vue'
import { whatsappUrl } from '@/config/contacto'

const contactarPorWhatsApp = () => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

const redes = [
  {
    nombre: 'Instagram',
    usuario: '@pauluremakeup',
    href: 'https://www.instagram.com/pauluremakeup?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==',
    icono: 'fa-brands fa-instagram',
  },
  {
    nombre: 'TikTok',
    usuario: '@pauluremakeup',
    href: 'https://www.tiktok.com/@pauluremakeup',
    icono: 'fa-brands fa-tiktok',
  },
]

const preguntas = [
  {
    id: 1,
    pregunta: '¿Cómo hago un pedido si no hay carrito de compras?',
    respuesta:
      'Es muy sencillo y personalizado: exploras nuestro catálogo web, seleccionas los productos de tu agrado y haces clic en el botón “Consultar o Pedir por WhatsApp”. Confirmamos la disponibilidad exacta, resolvemos cualquier inquietud sobre texturas o tonalidades y tomamos tus datos de envío de forma inmediata.',
    abierta: true,
  },
  {
    id: 2,
    pregunta: '¿Qué métodos de pago reciben?',
    respuesta:
      'Coordinamos tu método de pago preferido por WhatsApp: efectivo o transferencia (Nequi, Bancolombia u otro).',
    abierta: false,
  },
  {
    id: 3,
    pregunta: '¿Los productos son 100% originales?',
    respuesta:
      'Si tienes dudas sobre algún producto, escríbenos por WhatsApp y te contamos todos los detalles antes de que decidas tu compra.',
    abierta: false,
  },
]
</script>

<template>
  <div class="contacto">
    <header class="encabezado">
      <h1 class="hero__titulo">Sobre PauLure y Canales de Contacto</h1>
      <p class="hero__descripcion">
        Una historia forjada en el amor por la belleza y la certeza de que el maquillaje siempre debe ser una experiencia accesible.
      </p>
    </header>

    <section class="esencia" aria-labelledby="esencia-titulo">
      <figure class="esencia__figura">
        <img
          class="esencia__imagen"
          src="@/assets/images/info-paulure.webp"
          alt="Labial sobre una tela suave, junto a muestras de color y joyería"
          fetchpriority="high"
        />
      </figure>

      <div class="esencia__texto">
        <p class="esencia__etiqueta">
          <font-awesome-icon icon="fa-regular fa-circle-check" aria-hidden="true" />
          Nuestra esencia y origen
        </p>

        <h2 id="esencia-titulo" class="esencia__titulo">
          De una idea entre dos, a una marca con grandes sueños
        </h2>

        <p class="esencia__parrafo">
          PauLure nació de la idea de emprender juntos y crear un espacio para encontrar productos
          de maquillaje que hacen parte del día a día: opciones accesibles, versátiles y pensadas
          para realzar la belleza de cada persona.
        </p>
        <p class="esencia__parrafo">
          Comenzamos con la ilusión de construir algo propio, aprendiendo y creciendo paso a paso
          junto a quienes confían en nosotros. Hoy nuestro objetivo va mucho más allá de vender
          maquillaje: queremos convertir a PauLure en una marca reconocida, con presencia en
          diferentes lugares y, algún día, crear nuestros propios productos y fórmulas bajo nuestra
          marca.
        </p>
        <p class="esencia__parrafo">
          Este es apenas el comienzo. Cada producto, cada pedido y cada persona que elige PauLure
          hace parte de una historia que queremos seguir construyendo.
        </p>
      </div>
    </section>

    <section class="canales" aria-labelledby="canales-titulo">
      <header class="seccion__encabezado">
        <h2 id="canales-titulo" class="seccion__titulo">Contacto</h2>
        <p class="seccion__subtitulo">
          Respuestas ágiles y una atención humana para que tu experiencia PauLure sea impecable
          desde el primer mensaje.
        </p>
      </header>

      <div class="canales__rejilla">
        <!-- WhatsApp -->
        <article class="canal">
          <div class="canal__cabecera">
            <span class="canal__icono">
              <font-awesome-icon icon="fa-solid fa-message" aria-hidden="true" />
            </span>
            <p class="canal__etiqueta">&lt; 10 min respuesta</p>
          </div>

          <h3 class="canal__titulo">Atención por WhatsApp</h3>
          <p class="canal__texto">
            Resolvemos dudas sobre tonos, compatibilidad con tu piel y formalizamos tus pedidos en
            tiempo real con la asesora experta de belleza.
          </p>

          <address class="linea">
            <span class="linea__etiqueta">Línea oficial PauLure</span>
            <span class="linea__numero">+57 310 5985538</span>
          </address>

          <BaseButton @click="contactarPorWhatsApp" size="sm">
            Chatear por WhatsApp
          </BaseButton>
        </article>

        <!-- redes sociales -->
        <article class="canal" style="#fde4ea">
          <div class="canal__cabecera">
            <span class="canal__icono">
              <font-awesome-icon icon="fa-solid fa-heart" aria-hidden="true" />
            </span>
          </div>

          <h3 class="canal__titulo">Redes Sociales</h3>
          <p class="canal__texto">
            Mira nuestras publicaciones, historias e interacciones con nuestros clientes en
            nuestras redes sociales.
          </p>

          <ul class="redes">
            <li v-for="red in redes" :key="red.nombre">
              <a class="red" :href="red.href" target="_blank" rel="noopener noreferrer">
                <font-awesome-icon class="red__icono" :icon="red.icono" aria-hidden="true" />
                <span class="red__texto">
                  <span class="red__nombre">{{ red.nombre }}</span>
                  <span class="red__usuario">{{ red.usuario }}</span>
                </span>
                <font-awesome-icon class="red__flecha" icon="fa-solid fa-arrow-right" aria-hidden="true" />
                <span class="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            </li>
          </ul>
        </article>

        <!-- horarios -->
        <article class="canal canal--suave" style="--decoracion: #f7eaf0; --icono-fondo: #8a4a68">
          <div class="canal__cabecera">
            <span class="canal__icono">
              <font-awesome-icon icon="fa-solid fa-clock" aria-hidden="true" />
            </span>
          </div>

          <h3 class="canal__titulo">Horarios de Atención</h3>
          <p class="canal__texto">
            Disponibilidad continua para consultas y coordinación de entregas a través de nuestros
            canales digitales.
          </p>

          <dl class="horario">
            <div class="horario__fila">
              <dt class="horario__dias">Lunes a Domingo</dt>
              <dd class="horario__horas">8:00 AM - 7:00 PM</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>

    <!-- ---------- preguntas frecuentes ---------- -->
    <section class="faq" aria-labelledby="faq-titulo">
      <header class="seccion__encabezado">
        <h2 id="faq-titulo" class="seccion__titulo seccion__titulo--grande">Preguntas Frecuentes</h2>
        <p class="seccion__subtitulo">Todo lo que necesitas saber para comprar con total tranquilidad.</p>
      </header>

      <div class="faq__lista">
        <details
          v-for="item in preguntas"
          :key="item.id"
          class="pregunta"
          name="preguntas-frecuentes"
          :open="item.abierta"
        >
          <summary class="pregunta__resumen">
            <h3 class="pregunta__titulo">{{ item.pregunta }}</h3>
            <font-awesome-icon class="pregunta__icono" icon="fa-solid fa-chevron-down" aria-hidden="true" />
          </summary>
          <p class="pregunta__respuesta">{{ item.respuesta }}</p>
        </details>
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

.contacto {
  background: #fff6fb;
  font-family: var(--font-secundaria);
  color: #4a3a41;
}

.encabezado {
  padding: 40px 20px 48px;
  background:
    radial-gradient(ellipse at 95% 50%, rgba(251, 213, 226, 1) 0, rgba(251, 213, 226, 0) 45%),
    radial-gradient(circle at 8% 100%, rgba(255, 228, 237, 0.9) 0, rgba(255, 228, 237, 0) 40%),
    #fff3f8;
}

/* ---------- nuestra esencia ---------- */
.esencia {
  display: grid;
  grid-template-columns: minmax(260px, 450px) minmax(0, 1fr);
  align-items: center;
  gap: 32px 52px;
  padding: 40px 20px 56px;
  background: #fef4f9;
}

.esencia__figura {
  margin: 0;
}

.esencia__imagen {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: 24px;
  background: #f3e8ee;
  object-fit: cover;
  box-shadow: 0 20px 50px rgba(92, 18, 56, 0.18);
}

.esencia__etiqueta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 8px;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #9a4a6c;
}

.esencia__titulo {
  margin: 0 0 14px;
  font-family: var(--font-primaria);
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 600;
  line-height: 1.25;
  color: var(--color-primario);
}

.esencia__parrafo {
  margin: 0 0 12px;
  font-size: 1rem;
  line-height: 1.55;
}

.seccion__encabezado {
  margin-bottom: 40px;
  text-align: center;
}

.seccion__titulo {
  margin: 0 0 8px;
  font-family: var(--font-primaria);
  font-size: clamp(1.75rem, 3.5vw, 2.25rem);
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-primario);
}

.seccion__titulo--grande {
  font-size: clamp(2rem, 4vw, 2.5rem);
}

.seccion__subtitulo {
  max-width: 32rem;
  margin: 0 auto;
  font-size: 0.9375rem;
  line-height: 1.5;
}

/* ---------- canales de contacto ---------- */
.canales {
  padding: 48px 20px 88px;
  background: #fff8fc;
}

.canales__rejilla {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.canal {
  position: relative;
  overflow: hidden;
  padding: 24px;
  border-radius: 20px;
  background: #fdf3f8;
  box-shadow: 0 4px 24px rgba(123, 40, 72, 0.08);
}

.canal::before {
  content: '';
  position: absolute;
  top: -50px;
  right: -50px;
  width: 130px;
  height: 130px;
  border-radius: 50%;
  background: #fde3ec;
  pointer-events: none;
}

.canal > * {
  position: relative;
}

.canal__cabecera {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.canal__icono {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--color-primario);
  font-size: 1.125rem;
  color: #fff;
}

.canal__etiqueta {
  margin: 0;
  padding: 4px 10px;
  border-radius: 999px;
  background: #fbd9e3;
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--color-primario);
}

.canal__titulo {
  margin: 16px 0 6px;
  font-family: var(--font-primaria);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-primario);
}

.canal__texto {
  margin: 0 0 16px;
  font-size: 0.9375rem;
  line-height: 1.5;
}

.icono-boton {
  margin-right: 8px;
}

.linea {
  display: block;
  margin-bottom: 16px;
  padding: 12px 16px;
  border-radius: 12px;
  background: #fbeaf1;
  font-style: normal;
}

.linea__etiqueta {
  display: block;
  font-size: 0.6875rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #8a6b79;
}

.linea__numero {
  display: block;
  font-family: var(--font-primaria);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-primario);
}

/* redes sociales */
.redes {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.red {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #fbeaf1;
  text-decoration: none;
  transition: background 0.2s;
}

.red:hover {
  background: #f8dce8;
}

.red:focus-visible {
  outline: 3px solid rgba(123, 40, 72, 0.35);
  outline-offset: 2px;
}

.red__icono {
  font-size: 1.125rem;
  color: #4a3a41;
}

.red__texto {
  display: grid;
  flex: 1;
}

.red__nombre {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #2f2227;
}

.red__usuario {
  font-size: 0.8125rem;
  color: #9a4a6c;
}

.red__flecha {
  color: #6b5560;
}

/* Horario */
.horario {
  margin: 0;
}

.horario__fila {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 16px;
  border-radius: 10px;
  background: #fbeaf1;
}

.horario__dias {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #2f2227;
}

.horario__horas {
  margin: 0;
  font-size: 0.875rem;
}

/* ---------- preguntas frecuentes ---------- */
.faq {
  padding: 56px 20px 72px;
  background: #fdf2f7;
}

.faq__lista {
  display: grid;
  gap: 24px;
  max-width: 56rem;
  margin: 0 auto;
}

.pregunta {
  padding: 24px 28px;
  border-radius: 20px;
  background: #fff6fb;
  box-shadow: 0 2px 16px rgba(123, 40, 72, 0.05);
}

.pregunta__resumen {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  list-style: none;
  cursor: pointer;
}

.pregunta__resumen::-webkit-details-marker {
  display: none;
}

.pregunta__resumen:focus-visible {
  outline: 3px solid rgba(123, 40, 72, 0.35);
  outline-offset: 6px;
  border-radius: 8px;
}

.pregunta__titulo {
  margin: 0;
  font-family: var(--font-primaria);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-primario);
}

.pregunta__icono {
  flex-shrink: 0;
  font-size: 0.875rem;
  color: #6b5560;
  transition: transform 0.2s;
}

.pregunta[open] .pregunta__icono {
  transform: rotate(180deg);
}

.pregunta__respuesta {
  margin: 16px 0 0;
  font-size: 1rem;
  line-height: 1.6;
}

/* ---------- pantallas pequeñas ---------- */
@media (max-width: 860px) {
  .esencia {
    grid-template-columns: 1fr;
  }

  .esencia__figura {
    max-width: 450px;
  }
}

@media (max-width: 760px) {
  .canales__rejilla {
    grid-template-columns: 1fr;
  }

  .pregunta {
    padding: 20px;
  }
}

</style>
