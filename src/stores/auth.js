import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = computed(() => !!user.value)

  // 模拟用户数据
  const mockUser = {
    username: 'admin',
    token: 'mock-jwt-token'
  }

  function login(username, password) {
    return new Promise((resolve, reject) => {
      // 模拟API请求延迟
      setTimeout(() => {
        if (username === 'admin' && password === 'admin') {
          user.value = mockUser
          localStorage.setItem('user', JSON.stringify(mockUser))
          resolve(mockUser)
        } else {
          reject(new Error('用户名或密码错误'))
        }
      }, 800)
    })
  }

  function logout() {
    user.value = null
    localStorage.removeItem('user')
  }

  // 初始化时从localStorage加载用户信息
  function initialize() {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
    }
  }

  return { user, isAuthenticated, login, logout, initialize }
})
