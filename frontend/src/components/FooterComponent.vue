<script setup>
const anioActual = new Date().getFullYear()

const redes = [
  {
    nombre: 'Instagram',
    icono: 'fa-brands fa-instagram',
    href: 'https://www.instagram.com/pauluremakeup?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==',
    externo: true,
  },
  {
    nombre: 'TikTok',
    icono: 'fa-brands fa-tiktok',
    href: 'https://www.tiktok.com/@pauluremakeup',
    externo: true,
  },
  {
    nombre: 'Facebook',
    icono: 'fa-brands fa-facebook',
    href: 'https://www.facebook.com/pauluremakeup',
    externo: true,
  },
  {
    nombre: 'Correo electrónico',
    icono: 'fa-solid fa-envelope',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=paulure1127@gmail.com',
    externo: true,
  },
]
</script>

<template>
    <footer class="footer">
        <div class="footer__principal">
            <div class="footer__logo">
                <img class="footer__logo-imagen" src="/logo-paulure.png" alt="PauLure" />
            </div>

            <nav aria-labelledby="footer-navegacion">
                <h2 id="footer-navegacion" class="footer__titulo">Navegación</h2>
                <ul class="footer__lista">
                    <li>
                        <router-link to="/" class="footer__enlace enlace-animado">Inicio</router-link>
                    </li>
                    <li>
                        <router-link to="/catalogo" class="footer__enlace enlace-animado">Catálogo</router-link>
                    </li>
                    <li>
                        <router-link to="/contacto" class="footer__enlace enlace-animado">Información y Contacto</router-link>
                    </li>
                </ul>
            </nav>

            <section aria-labelledby="footer-atencion">
                <h2 id="footer-atencion" class="footer__titulo">Atención &amp; Envíos</h2>
                <ul class="footer__lista footer__lista--info">
                    <li class="info">
                        <font-awesome-icon class="info__icono" icon="fa-solid fa-clock" aria-hidden="true" />
                        <span>Lunes a Domingo: 8:00 AM - 7:00 PM</span>
                    </li>
                    <li class="info">
                        <font-awesome-icon class="info__icono" icon="fa-solid fa-truck" aria-hidden="true" />
                        <span>Envíos nacionales, entrega rápida en Hatonuevo (La Guajira)</span>
                    </li>
                </ul>
            </section>

            <section aria-labelledby="footer-redes">
                <h2 id="footer-redes" class="footer__titulo">Síguenos</h2>
                <p class="footer__texto">
                    Conoce nuestros últimos productos e interactúa más con nosotros.
                </p>

                <ul class="redes">
                    <li v-for="red in redes" :key="red.nombre">
                        <a
                        class="red"
                        :href="red.href"
                        :target="red.externo ? '_blank' : undefined"
                        :rel="red.externo ? 'noopener noreferrer' : undefined"
                        :aria-label="red.externo ? `${red.nombre} de PauLure (se abre en una pestaña nueva)` : red.nombre"
                        >
                            <font-awesome-icon :icon="red.icono" aria-hidden="true" />
                        </a>
                    </li>
                </ul>
            </section>
        </div>

        <div class="footer__legal">
            <p class="footer__copyright">© {{ anioActual }} PauLure. Todos los derechos reservados.</p>

            <nav aria-label="Información legal">
                    <ul class="legal">
                        <li><router-link to="/terminos" class="legal__enlace enlace-animado">Términos y Condiciones</router-link></li>
                        <li><router-link to="/privacidad" class="legal__enlace enlace-animado">Aviso de Privacidad</router-link></li>
                        <li><router-link to="/devoluciones" class="legal__enlace enlace-animado">Devoluciones</router-link></li>
                    </ul>
            </nav>
        </div>
    </footer>
</template>

<style scoped>

.footer {
  background: #f4e8ee;
  border-top: 1px solid rgba(123, 40, 72, 0.08);
  font-family: var(--font-secundaria);
  color: #4a3a41;
}

.footer__principal {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 32px;
  padding: 50px 24px 45px;
}

.footer__logo {
  align-self: start;
  justify-self: center;
}

.footer__logo-imagen {
  display: block;
  width: 90px;
  height: auto;
}

.footer__titulo {
  margin: 0 0 16px;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #2f2227;
}

.footer__lista {
  display: grid;
  gap: 3px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__lista--info {
  gap: 10px;
}

.footer__enlace {
  display: inline-block;
  padding: 1px 0;
  font-size: 0.875rem;
  line-height: 1.5;
  text-decoration: none;
  color: #4a3a41;
  transition: color 0.2s;
}

.info {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.875rem;
  line-height: 1.4;
}

.info__icono {
  flex-shrink: 0;
  margin-top: 3px;
  font-size: 0.8125rem;
  color: var(--color-primario);
}

.footer__texto {
  margin: 0 0 12px;
  font-size: 0.875rem;
  line-height: 1.4;
}

.redes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.red {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f0cdd3;
  font-size: 0.875rem;
  color: var(--color-primario);
  transition: background 0.2s;
}

.red:hover {
  background: #e8b9c2;
}

.footer__legal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  padding: 20px 24px;
  border-top: 1px solid rgba(123, 40, 72, 0.08);
  font-size: 0.75rem;
}

.footer__copyright {
  margin: 0;
}

.legal {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.legal__enlace {
  text-decoration: none;
  color: #4a3a41;
}

@media (max-width: 540px) {
  .footer__logo {
    justify-self: left;
  }

  .footer__texto {
    display: none;
  }

  .legal {
    margin: 14px 0;
    flex-direction: column;
    gap: 12px;
  }
}

</style>
