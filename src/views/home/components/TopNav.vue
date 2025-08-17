<template>
  <div class="top-navigation">
    <!-- 左侧区域 -->
    <div class="left-section">
      <span class="welcome-text">中国大陆版 - by |</span>
      <a href="#" class="auth-link" @click.prevent="handleLoginClick">你好，<span>请登录</span></a>
      <span class="divider">|</span>
      <a href="#" class="auth-link" @click="goRegister">免费注册</a>
      <a href="#" class="enterprise-link"> | 切换至企业版</a>
    </div>

    <!-- 右侧导航 -->
    <div class="right-section">
      <a v-for="item in navItems" :key="item.text" :href="item.link" class="nav-item" @click="handleNavClick(item)">
        <i v-if="item.icon" :class="item.icon"></i>
        <span v-if="item.isCart">购物车({{ cartStore.totalCount }})</span>
        <span v-else>{{ item.text }}</span>
      </a>
    </div>
    <!-- 登录弹窗组件 -->
    <LoginDialog v-model="dialogVisible" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import LoginDialog from '@/components/login/LoginDialog.vue';
import router from '@/router';
import { useCartStore } from '@/stores/cart';
const dialogVisible = ref(false);

const handleLoginClick = () => {
  dialogVisible.value = true;
};

//注册
const goRegister=()=>{
  router.push('./register')
}

// 处理导航点击
const handleNavClick = (item) => {
  if (item.link && item.link !== '#') {
    router.push(item.link)
  }
}

// 使用购物车store
const cartStore = useCartStore()

const navItems = ref([
  { text: '购物车', link: '/cart', icon: 'iconfont icon-cart', isCart: true },
  { text: '我的订单', link: '#' },
  { text: '我的京东', link: '#' },
  { text: '企业采购', link: '#' },
  { text: '商家服务', link: '#' },
  { text: '网站导航', link: '#' },
  { text: '手机京东', link: '#' },
  { text: '网站无障碍', link: '#' }
]);
</script>

<style lang="scss" scoped>
.top-navigation {
  background-color: #f2f2f2;
  height: 36px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  font-size: 12px;
  color: #999;
  border-bottom: 1px solid #e5e5e5;

  .left-section {
    display: flex;
    align-items: center;
    gap: 10px;

    .welcome-text {
      color: #999;
    }

    .welcome-text:hover {
      color: rgb(255, 15, 35);
    }

    .auth-link {
      color: rgb(80, 82, 89);
      text-decoration: none;

      span {
        color: rgb(241, 29, 45)
      }

      &:hover {
        text-decoration: underline;
        color: rgb(241, 29, 45)
      }
    }

    .divider {
      color: #ccc;
    }

    .enterprise-link {
      color: #666;
      text-decoration: none;

      &:hover {
        color: #e4393c;
      }
    }
  }

  .right-section {
    display: flex;
    align-items: center;
    gap: 15px;

    .nav-item {
      color: #666;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 4px;

      &:hover {
        color: #e4393c;
      }

      .iconfont {
        font-size: 14px;
      }
    }
  }
}
</style>
