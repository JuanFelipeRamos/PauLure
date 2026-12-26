import { createRouter, createWebHistory } from 'vue-router'
import NavbarComponent from '../components/NavbarComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'
import PublicLayout from '@/layouts/PublicLayout.vue'
import TargetaCategoria from '@/components/TargetaCategoria.vue'
import TarjetaProducto from '@/components/TarjetaProducto.vue'
import MenuMovil from '@/components/MenuMovil.vue'

import LoginAdmin from '@/views/admin/LoginAdmin.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import BaseButton from '@/components/BaseButton.vue'
import AdminSidebar from '@/components/admin/AdminSidebar.vue'
import AdminTopbar from '@/components/admin/AdminTopbar.vue'
import AdminProductosRecientes from '@/components/admin/AdminProductosRecientes.vue'
import AdminFiltrosModal from '@/components/admin/AdminFiltrosModal.vue'

import { haySesion } from '@/services/axios'

const routes = [
  {
    path: '/navbar',
    name: 'navbar',
    component: NavbarComponent
  },
  {
    path: '/footer',
    name: 'footer',
    component: FooterComponent
  },
  {
    path: '/basebutton',
    name: 'basebutton',
    component: BaseButton
  },
  {
    path: '/',
    name: 'publiclayout',
    component: PublicLayout,
    children: [
      {
        path: '',
        name: 'homeview',
        component: () => import('@/views/HomeView.vue') 
      },
      {
        path: 'catalogo',
        name: 'catalogo',
        component: () => import('@/views/CatalogoView.vue') 
      },
      {
        path: 'contacto',
        name: 'contacto',
        component: () => import('@/views/ContactoView.vue') 
      },
      {
        path: 'resultadosbusqueda',
        name: 'resultadosbusqueda',
        component: () => import('@/views/ResultadosBusquedaView.vue')
      },
      {
        path: 'detallesproducto/:id',
        name: 'detallesproducto',
        component: () => import('@/views/DetallesProductoView.vue')
      }
    ],
  },
  {
    path: '/targetacategoria',
    name: 'targetacategoria',
    component: TargetaCategoria
  },
  {
    path: '/targetaproducto',
    name: 'targetaproducto',
    component: TarjetaProducto
  },
  
  //--------------------------------------------
  
  {
    path: '/login-admin',
    name: 'loginadmin',
    component: LoginAdmin,
  },
  {
    path: '/adminlayout',
    name: 'adminlayout',
    component: AdminLayout,
    meta: { requiereSesion: true },
    children: [
      {
        path: '',
        name: 'admindashboard',
        component: () => import('@/views/admin/AdminDashboard.vue') 
      },
      {
        path: 'adminproductos',
        name: 'adminproductos',
        component: () => import('@/views/admin/AdminProductos.vue')
      },
      {
        path: 'admincategorias',
        name: 'admincategorias',
        component: () => import('@/views/admin/AdminCategorias.vue')
      },
    ],
  },
  {
    path: '/adminsidebar',
    name: 'adminsidebar',
    component: AdminSidebar
  },
  {
    path: '/admintopbar',
    name: 'admintopbar',
    component: AdminTopbar
  },
  {
    path: '/adminproductospopulares',
    name: 'adminproductospopulares',
    component: AdminProductosRecientes
  },
  {
    path: '/adminfiltrosmodal',
    name: 'adminfiltrosmodal',
    component: AdminFiltrosModal
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // botón atrás/adelante del navegador: vuelve a donde estaba el usuario
    if (savedPosition) return savedPosition

    // enlaces con ancla (/#contacto): baja hasta esa sección
    if (to.hash) return { el: to.hash, behavior: 'smooth' }

    // cualquier otra navegación: arriba de la página
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  if (to.meta.requiereSesion && !haySesion()) return '/login-admin'
})

export default router
