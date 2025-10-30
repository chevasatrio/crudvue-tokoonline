// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductAddView from '../views/ProductAddView.vue'
import ProductEditView from '../views/ProductEditView.vue'
// 1. Import halaman detail yang baru
import ProductDetailView from '../views/ProductDetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/add',
      name: 'addProduct',
      component: ProductAddView,
    },
    {
      path: '/edit/:id',
      name: 'editProduct',
      component: ProductEditView,
    },
    // 2. Tambahkan route baru ini
    {
      path: '/view/:id', // URL-nya akan jadi /view/id-produk
      name: 'viewProduct',
      component: ProductDetailView,
    },
  ],
})

export default router
