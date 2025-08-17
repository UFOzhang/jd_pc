import { createRouter, createWebHistory } from 'vue-router'
import index from '../views/home/IndexView.vue'
import login from '../views/login/LoginView.vue'
import register from '../views/register/RegisterView.vue'
import DetailProduct from '@/views/detail/DetailProducts.vue'
import CartView from '@/views/cart/CartView.vue'
import BuyOrders from '@/views/orders/BuyOrders.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: index,
    },
    {
      path: '/login',
      name: 'login',
     component:login
    },
      {
      path: '/register',
      name: 'register',
     component:register
    },
      {
    path: '/product/:id',
    name: 'DetailProduct',
    component: DetailProduct,
    props: true
  },
      {
    path: '/cart',
    name: 'cart',
    component: CartView
  },
    {
    path: '/order',
    name: 'order',
    component: BuyOrders
  }

  ],
})

export default router
