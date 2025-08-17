<template>
  <div class="home-container">
<!-- 顶部导航 -->
 <TopNav/>
 <!-- 搜索部分 -->
  <SearchView/>
  <!-- 商品分类 -->
   <ProductSorts/>
   <!-- 全部商品 -->
    <AllProducts/>
  </div>
</template>

<script setup>
// 在这里写 Composition API 代码
import TopNav from './components/TopNav.vue'
import SearchView from './components/SearchView.vue';
import ProductSorts from './components/ProductSorts.vue'
import AllProducts from './components/AllProducts.vue'
</script>

<style scoped lang="scss">
// 在这里写 SCSS 样式
.home-container{
  height: 100vh;
//   .left-section{

//   }
// .right-section{

// }
}
</style>
