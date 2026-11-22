<!-- src/components/admin/FiltrosModal.vue -->
<script setup>
import { computed, onMounted, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'

const props = defineProps({
    categorias: { type: Array, default: () => [] },
    seleccionada: { type: String, default: null },
})

const emit = defineEmits(['aplicar', 'cerrar'])

const dialogo = ref(null)
const seleccion = ref(props.seleccionada)

const grupos = computed(() =>
    [
        {
        titulo: 'Ordenar',
        opciones: [{ id: 'recientes', etiqueta: 'Más recientes', params: { orden: 'recientes' } }],
        },
        {
        titulo: 'Estado',
        opciones: [
            { id: 'disponible', etiqueta: 'Disponibles', params: { estado: 'disponible' } },
            { id: 'agotado', etiqueta: 'Agotados', params: { estado: 'agotado' } },
        ],
        },
        {
        titulo: 'Categoría',
        opciones: props.categorias.map((c) => ({
            id: `categoria-${c.id}`,
            etiqueta: c.nombre,
            params: { categoria: c.id },
        })),
        },
    ].filter((grupo) => grupo.opciones.length > 0),
)

const todasLasOpciones = computed(() => grupos.value.flatMap((g) => g.opciones))

onMounted(() => dialogo.value.showModal())

const aplicar = () => {
    const opcion = todasLasOpciones.value.find((o) => o.id === seleccion.value)
    if (!opcion) return
    emit('aplicar', { id: opcion.id, params: opcion.params })
    dialogo.value.close()
}

const limpiar = () => {
    emit('aplicar', null)
    dialogo.value.close()
}

const clickFuera = (evento) => {
    if (evento.target === dialogo.value) dialogo.value.close()
}

</script>

<template>
    <dialog
        ref="dialogo"
        class="modal"
        aria-labelledby="filtros-titulo"
        @close="emit('cerrar')"
        @click="clickFuera"
    >
        <form class="modal__contenido" @submit.prevent="aplicar">
            <header class="modal__encabezado">
                <h2 id="filtros-titulo" class="modal__titulo">Filtrar productos</h2>
                <button class="modal__cerrar" type="button" aria-label="Cerrar" @click="dialogo.close()">
                    <font-awesome-icon icon="fa-solid fa-xmark" aria-hidden="true" />
                </button>
            </header>
          
            <fieldset v-for="grupo in grupos" :key="grupo.titulo" class="grupo">
                <legend class="grupo__titulo">{{ grupo.titulo }}</legend>

                <div class="grupo__opciones">
                    <label v-for="opcion in grupo.opciones" :key="opcion.id" class="opcion">
                        <input
                            v-model="seleccion"
                            class="opcion__radio"
                            type="radio"
                            name="filtro"
                            :value="opcion.id"
                        />
                        <span class="opcion__texto">{{ opcion.etiqueta }}</span>
                    </label>
                </div>
            </fieldset>
          
            <footer class="modal__pie">
                <BaseButton variant="secondary" size="sm" color="#2f2227" :block="false" @click="limpiar">
                    Limpiar
                </BaseButton>
                <BaseButton type="submit" size="sm" :block="false" :disabled="!seleccion">
                    Aplicar
                </BaseButton>
            </footer>
        </form>
    </dialog>
</template>

<style scoped>

.modal {
  width: min(440px, calc(100vw - 32px));
  padding: 0;
  border: 0;
  border-radius: 24px;
  background: var(--color-superficie, #fff);
  box-shadow: 0 24px 60px rgba(92, 18, 56, 0.25);
  font-family: var(--fuente-texto, 'Plus Jakarta Sans', system-ui, sans-serif);
  color: #2f2227;
}

.modal::backdrop {
  background: rgba(47, 34, 39, 0.45);
  backdrop-filter: blur(2px);
}

.modal__contenido {
  display: flex;
  flex-direction: column;
  gap: 22px;
  max-height: calc(100vh - 48px);
  padding: 24px;
  overflow-y: auto;
}

.modal__encabezado {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.modal__titulo {
  margin: 0;
  font-family: var(--fuente-titulo, 'Playfair Display', Georgia, serif);
  font-size: 1.5rem;
  font-weight: 500;
  color: #2f2227;
}

.modal__cerrar {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  font-size: 1rem;
  color: #4a3a41;
  cursor: pointer;
  transition: background 0.2s;
}

.modal__cerrar:hover {
  background: #f4e9ee;
}

.modal__cerrar:focus-visible {
  outline: 2px solid var(--color-primario, #7b2848);
}

.grupo {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.grupo__titulo {
  display: block;
  margin-bottom: 10px;
  padding: 0;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-texto-suave, #8a6b79);
}

.grupo__opciones {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.opcion {
  position: relative;
  cursor: pointer;
}

.opcion__radio {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.opcion__texto {
  display: inline-block;
  padding: 8px 14px;
  border-radius: 999px;
  background: #f4e9ee;
  font-size: 0.875rem;
  font-weight: 500;
  color: #4a3a41;
  transition: background 0.2s, color 0.2s;
}

.opcion__radio:hover + .opcion__texto {
  background: #ecdce4;
}

.opcion__radio:checked + .opcion__texto {
  background: var(--color-primario-oscuro, #5c1238);
  color: #fff;
}

.opcion__radio:focus-visible + .opcion__texto {
  outline: 3px solid var(--color-foco, rgba(123, 40, 72, 0.35));
  outline-offset: 2px;
}

.modal__pie {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
