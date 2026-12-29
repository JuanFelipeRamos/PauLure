const duracion = 550
const estadoRevelar = Symbol('estadoRevelar')

const obtenerRetraso = (valor) =>
  typeof valor === 'number' && Number.isFinite(valor) && valor > 0 ? valor : 0

const guardarPropiedadInline = (elemento, propiedad) => ({
  valor: elemento.style.getPropertyValue(propiedad),
  prioridad: elemento.style.getPropertyPriority(propiedad),
})

const restaurarPropiedadInline = (elemento, propiedad, guardado) => {
  if (guardado.valor) {
    elemento.style.setProperty(propiedad, guardado.valor, guardado.prioridad)
  } else {
    elemento.style.removeProperty(propiedad)
  }
}

const limpiar = (elemento, estado) => {
  estado.observador.disconnect()
  estado.preferencia.removeEventListener('change', estado.alCambiarPreferencia)

  if (estado.animacion) {
    estado.animacion.onfinish = null
    estado.animacion.cancel()
  }

  restaurarPropiedadInline(elemento, 'opacity', estado.opacityOriginal)
  restaurarPropiedadInline(elemento, 'transform', estado.transformOriginal)

  if (elemento[estadoRevelar] === estado) {
    delete elemento[estadoRevelar]
  }
}

const revelar = {
  mounted(elemento, binding) {
    if (
      !window.matchMedia ||
      !window.IntersectionObserver ||
      typeof elemento.animate !== 'function'
    ) {
      return
    }

    const preferencia = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (preferencia.matches) {
      return
    }

    const estilo = window.getComputedStyle(elemento)
    const estado = {
      preferencia,
      opacityOriginal: guardarPropiedadInline(elemento, 'opacity'),
      transformOriginal: guardarPropiedadInline(elemento, 'transform'),
      opacityFinal: estilo.opacity,
      transformFinal: estilo.transform,
      retraso: obtenerRetraso(binding.value),
      observador: null,
      animacion: null,
      alCambiarPreferencia: null,
    }

    estado.observador = new IntersectionObserver((entradas) => {
      if (!entradas.some((entrada) => entrada.isIntersecting)) {
        return
      }

      estado.observador.unobserve(elemento)
      estado.animacion = elemento.animate(
        [
          { opacity: 0, transform: 'translateY(20px)' },
          { opacity: estado.opacityFinal, transform: estado.transformFinal },
        ],
        {
          duration: duracion,
          delay: estado.retraso,
          easing: 'ease-out',
          fill: 'both',
        },
      )
      estado.animacion.onfinish = () => limpiar(elemento, estado)
    })

    estado.alCambiarPreferencia = (evento) => {
      if (evento.matches) {
        limpiar(elemento, estado)
      }
    }

    elemento[estadoRevelar] = estado
    preferencia.addEventListener('change', estado.alCambiarPreferencia)
    elemento.style.setProperty('opacity', '0')
    elemento.style.setProperty('transform', 'translateY(20px)')
    estado.observador.observe(elemento)
  },

  updated(elemento, binding) {
    const estado = elemento[estadoRevelar]

    if (estado) {
      estado.retraso = obtenerRetraso(binding.value)
    }
  },

  unmounted(elemento) {
    const estado = elemento[estadoRevelar]

    if (estado) {
      limpiar(elemento, estado)
    }
  },
}

export default revelar