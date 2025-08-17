<template>
  <div class="register-container">
    <!-- 顶部导航 -->
     <TopNav/>
     <!-- 注册表单 -->
      <RegisterForm/>
  </div>
</template>

<script setup>
// 在这里写 Composition API 代码
import TopNav from './components/TopNav.vue'
import RegisterForm from './components/RegisterForm.vue'
</script>

<style scoped lang="scss">
// 在这里写 SCSS 样式
.register-container{
height: 100vh;
// padding: 30px;
}
</style>
