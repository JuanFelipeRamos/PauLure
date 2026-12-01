<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: { type: String, default: 'button' },
  // estilo del botón: primary (relleno) | secondary (fondo suave)
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'tertiary'].includes(v),
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v),
  },
  color: { type: String, default: '' },
  // true = ocupa todo el ancho del contenedor | false = ancho según el contenido
  block: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  padding: { type: String, default: '' }, // ej: '0 48px'
  height: { type: String, default: '' },  // ej: '44px'
})

const clases = computed(() => [
  `btn--${props.variant}`,
  `btn--${props.size}`,
  { 'btn--block': props.block },
])

const estilo = computed(() => {
  const vars = {}
  if (props.color) vars['--btn-color'] = props.color
  if (props.padding) vars['--btn-padding'] = props.padding
  if (props.height) vars['--btn-height'] = props.height
  return vars
})

</script>

<template>
  <button class="btn" :class="clases" :style="estilo" :type="type" :disabled="disabled">
    <slot />
  </button>
</template>

<style scoped>

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  font-family: var(--font-secundaria);
  font-weight: 500;
  cursor: pointer;
  transition: 0.5s;
  gap: 10px;
}

.btn--block {
  width: 100%;
}

.btn--sm {
  height: var(--btn-height, 40px);
  padding: var(--btn-padding, 0 16px);
  border-radius: 10px;
  font-size: 0.8125rem;
}

.btn--md {
  height: var(--btn-height, 52px);
  padding: var(--btn-padding, 0 24px);
  border-radius: 12px;
  font-size: 0.875rem;
}

.btn--lg {
  height: var(--btn-height, 60px);
  padding: var(--btn-padding, 0 32px);
  border-radius: 14px;
  font-size: 1rem;
}

.btn--primary {
  background: var(--btn-color, var(--color-primario));
  color: #fff;
}

.btn--secondary {
  background: var(--color-campo-fondo, #e6e4e4);
  color: black;
}

.btn--tertiary {
  background: white;
  color: var(--color-primario);
  border: solid 1px rgb(236, 236, 236);
}

.btn:hover:not(:disabled) {
  filter: brightness(0.9);
  box-shadow: 2px 3px 8px rgba(0, 0, 0, 0.233);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn:focus-visible {
  outline: 3px solid rgba(123, 40, 72, 0.35);
  outline-offset: 2px;
}

</style>