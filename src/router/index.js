import { createRouter, createWebHistory } from 'vue-router'
import index from '../views/home/IndexView.vue'
import login from '../views/login/LoginView.vue'
import register from '../views/register/RegisterView.vue'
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
  ],
})

export default router
