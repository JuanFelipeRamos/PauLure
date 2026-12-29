<!-- src/views/admin/DashboardView.vue -->
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/axios'
import BaseButton from '@/components/BaseButton.vue'
import AdminProductosRecientes from '@/components/admin/AdminProductosRecientes.vue'
import { obtenerProductos } from '@/services/productos'
import { obtenerCategorias } from '@/services/categorias'

const router = useRouter();
const usuario = ref("");
const productos = ref([]);
const productosDisp = ref(0);
const productosAgot = ref(0);
const cantidadCateg = ref(0);

onMounted(async () => {
    // obtener el usuario administrador actual y lista de productos y categorías (para métricas)
    try {
        const [usuarioData, productosData, categoriasData] = await Promise.all([
            api.get("/admins/me/"),
            obtenerProductos(),
            obtenerCategorias()
        ])

        usuario.value = usuarioData.data;
        productos.value = productosData.results ?? productosData;
        cantidadCateg.value = categoriasData.results.length ?? categoriasData.length;

        for(let i = 0; i < productos.value.length; i++) {
            if (productos.value[i].stock_total > 0) {
                productosDisp.value++
            } else if (productos.value[i].stock_total == 0) {
                productosAgot.value++
            }
        }
    } catch (error) {
        console.log("error: ", error);
    }
})

const registrarProducto = () => router.push('/adminlayout/AdminProductos')
const gestionarCategorias = () => router.push('/adminlayout/AdminCategorias')

</script>

<template>
    <div class="container">
        <section class="bienvenida" aria-labelledby="bienvenida-titulo">
            <header class="bienvenida__texto">
                <h1 id="bienvenida-titulo" class="bienvenida__titulo">Bienvenid@ {{ usuario.username }}</h1>
                <p class="bienvenida__descripcion">
                    Resumen general del catálogo y estado de disponibilidad en tiempo real para
                    <span class="bienvenida__marca">PauLure</span>.
                </p>
            </header>
          
            <div class="bienvenida__acciones">
                <BaseButton
                    variant="primary"
                    height="45px"
                    class="bienvenida__boton-principal"
                    :block="false"
                    @click="registrarProducto"
                >
                    Registrar Nuevo Producto
                </BaseButton>
              
                <BaseButton
                    variant="secondary"
                    height="45px"
                    :block="false"
                    @click="gestionarCategorias">
                        Gestionar Categorías
                </BaseButton>
            </div>
        </section>
    
        <section class="metricas" aria-label="Métricas del catálogo" v-revelar>
            <article class="metrica metrica--disponibles">
                <header class="metrica__encabezado">
                    <p class="metrica__titulo">Productos disponibles</p>
                    <span class="metrica__icono">
                        <font-awesome-icon icon="fa-regular fa-circle-check" aria-hidden="true" />
                    </span>
                </header>

                <p class="metrica__valor">{{ productosDisp }}</p>
            </article>

            <article class="metrica metrica--agotados">
                <header class="metrica__encabezado">
                    <p class="metrica__titulo">Productos agotados</p>
                    <span class="metrica__icono">
                        <font-awesome-icon icon="fa-solid fa-cart-shopping" aria-hidden="true" />
                    </span>
                </header>

                <p class="metrica__valor">{{ productosAgot }}</p>
                <p class="metrica__nota">Requieren reposición</p>
            </article>

            <article class="metrica metrica--categorias">
                <header class="metrica__encabezado">
                    <p class="metrica__titulo">Categorías activas</p>
                    <span class="metrica__icono">
                        <font-awesome-icon icon="fa-solid fa-table-cells-large" aria-hidden="true" />
                    </span>
                </header>

                <p class="metrica__valor">{{ cantidadCateg }}</p>
            </article>
        </section>

        <AdminProductosRecientes />
    </div>
</template>

<style scoped>

.bienvenida {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 24px 64px;
    margin-bottom: 46px;
    padding: 44px 46px;
    border-radius: 24px;
    background:
        radial-gradient(circle at 10% 70%, rgba(255, 214, 227, 0.9) 0, rgba(255, 214, 227, 0) 38%),
        radial-gradient(circle at 92% 25%, rgba(255, 228, 237, 0.85) 0, rgba(255, 228, 237, 0) 42%),
        var(--color-superficie, #fff);
    box-shadow: 0 10px 40px rgba(123, 40, 72, 0.06);
}

.bienvenida__titulo {
    margin: 0 0 4px;
    font-family: var(--font-primaria);
    font-size: 2.3rem;
    font-weight: 600;
    line-height: 1.2;
    color: var(--color-primario-oscuro, #5c1238);
}

.bienvenida__descripcion {
    font-family: var(--font-secundaria);
    max-width: 590px;
    margin: 0;
    font-size: 1.08rem;
    line-height: 1.6;
    color: #6b5560;
}

.bienvenida__marca {
    color: var(--color-primario, #7b2848);
}

.bienvenida__acciones {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
}

.metricas {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 256px));
    justify-content: start;
    gap: 18px;
    margin-bottom: 45px;
}

.metrica {
    display: flex;
    flex-direction: column;
    min-height: 184px;
    padding: 26px 24px;
    border-radius: 20px;
    background: var(--color-superficie, #fff);
    box-shadow: 0 4px 24px rgba(123, 40, 72, 0.05);
}

.metrica__encabezado {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
}

.metrica__titulo {
    margin: 0;
    font-size: 0.78rem;
    font-weight: 500;
    line-height: 1.9;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-texto-suave, #8a6b79);
}

.metrica__icono {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 48px;
    height: 54px;
    border-radius: 14px;
    font-size: 1.25rem;
}

.metrica__valor {
    margin: 12px 0 0;
    font-family: var(--fuente-titulo, 'Playfair Display', Georgia, serif);
    font-size: 3rem;
    font-weight: 600;
    line-height: 1.1;
}

.metrica__nota {
    margin: 20px 0 0;
    font-size: 0.79rem;
    letter-spacing: 0.02em;
    color: var(--color-texto-suave, #8a6b79);
}

.metrica__titulo, .metrica__nota {
    font-family: var(--font-secundaria);
}

.metrica--disponibles .metrica__icono {
    background: #f7eef2;
    color: var(--color-primario, #7b2848);
}
.metrica--disponibles .metrica__valor {
    color: #2f2227;
}

.metrica--agotados .metrica__icono {
    background: #ece4e8;
    color: #3a2a30;
}
.metrica--agotados .metrica__valor {
    color: #6b5560;
}

.metrica--categorias .metrica__icono {
    background: #ffd9e3;
    color: var(--color-primario-oscuro, #5c1238);
}
.metrica--categorias .metrica__valor {
    color: var(--color-primario-oscuro, #5c1238);
}

</style>
