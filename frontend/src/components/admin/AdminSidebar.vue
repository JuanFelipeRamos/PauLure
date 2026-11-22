<script setup>
</script>


<template>
    <aside class="sidebar">
        <div class="sidebar__logo">
            <img src="/logo-paulure-color.png" alt="Logo de PauLure" />
            <span>PauLure</span>
        </div>

        <nav aria-label="Navegación del panel">
            <ul>
                <li>
                    <router-link to="/adminlayout" exact-active-class="activo">
                        <font-awesome-icon icon="fa-solid fa-sliders" class="icon" />
                        Panel principal
                    </router-link>
                </li>
                <li>
                    <router-link to="/adminlayout/adminproductos" active-class="activo">
                        <font-awesome-icon icon="fa-solid fa-book-open" class="icon" />
                        Productos
                    </router-link>
                </li>
                <li>
                    <router-link to="/adminlayout/admincategorias" active-class="activo">
                        <font-awesome-icon icon="fa-solid fa-shapes" class="icon" />
                        Categorías
                    </router-link>
                </li>
            </ul>
        </nav>
    </aside>
</template>

<style scoped>

.sidebar {
  position: sticky;
  align-self: start;
  top: 0;
  box-sizing: border-box;
  height: 100vh;
  overflow-y: auto;
  padding: 24px 16px;
  background-color: rgb(248, 248, 248);
}

.sidebar__logo {
    display: flex;
    align-items: center;
}

img {
  width: 32px;
  height: 32px;
  margin-right: 8px;
  border-radius: 50%;
}

.activo {
  background: var(--color-primario);
  color: #fff;
}

.activo .icon {
  color: #fff;
  padding-left: 7px
}

span {
    font-family: var(--font-primaria);
    font-size: 20px;
    color: var(--color-primario);
}

ul {
    padding-left: 0;
    margin-left: 0;
    margin-top: 26px;
}

li {
    font-family: var(--font-secundaria);
    font-size: 14px;
    list-style-type: none;
    text-align: left;
    margin: 5px 0;
    cursor: pointer;
}

.icon {
    width: 16px;
    height: 16px;
    color: rgb(90, 90, 90);
}

li a {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 8px 7px;
    color: rgb(66, 66, 66);
    border-radius: 10px;
    transition: 0.5s;
}

a {
    text-decoration: none;
}

li:hover a {
    background: var(--color-primario);
    padding: 8px 12px;
}

li:hover .icon, li:hover a {
    color: white;
}

</style>