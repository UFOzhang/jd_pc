<template>
  <div class="search-container">
    <a href="./">
        <img class="logo" src="../../../assets/imgs/search/jd_logo.png" alt="京东logo">
    </a>


    <!-- 将搜索框和热词包裹在一个容器中 -->
    <div class="search-area">
      <div class="search-box">
        <input type="text" placeholder="费列罗巧克力">
        <button class="camera-btn">
          <i class="iconfont icon-xiangji"></i>
        </button>
        <button class="search-btn">搜索</button>
      </div>
      <!-- 热词放在搜索框下方 -->
      <div class="hot-search">

        <a v-for="(item, index) in hotKeywords" :key="index" href="#" @click.prevent="handleHotSearch(item)">
          {{ item }}
        </a>
      </div>
    </div>

    <button class="jd-ai"  @click="handleAiClick">
      <img src="../../../assets/imgs/search/ai_chat.png" alt="">
      <span>京言AI</span>
    </button>
    <a class="promo_lk" @click="goLogin" target="_blank" clstag="h|keycount|head|adbtn_01" aria-label="推广位"
      style="background-image: url(&quot;//m.360buyimg.com/babel/jfs/t1/306335/9/4387/173406/004f0601F093ecfc9/aed6fb3f8a6871b2.gif&quot;); background-size: cover;">
    </a>
    <!-- AI对话框 -->
    <AiDialog v-model="aiDialogVisible"/>
    <!-- 登录对话框 -->
    <LoginDialog v-model="loginDialogVisible" @login-success="onLoginSuccess" />
  </div>
</template>

<script setup>
import router from '@/router';
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth'
// 引入组件
import AiDialog from './AiDialog.vue'
import LoginDialog from '@/components/login/LoginDialog.vue'
const authStore = useAuthStore()
const aiDialogVisible = ref(false)
const loginDialogVisible = ref(false)
const handleAiClick = () => {
  if (authStore.isAuthenticated) {
    // 已登录，直接打开AI对话框
    aiDialogVisible.value = true
  } else {
    // 未登录，弹出登录框
    loginDialogVisible.value = true
  }
}

const onLoginSuccess = () => {
  // 登录成功后自动打开AI对话框
  aiDialogVisible.value = true
}
// 新增热门搜索数据
const hotKeywords = ref(['夏季清仓低至五折', '京东奢品 低至2折', '浪浪山小妖怪']);
const goLogin = () => {
  router.push('/login')
}
const handleHotSearch = (keyword) => {
  console.log('搜索关键词:', keyword);
  // 实际搜索逻辑
};
</script>

<style scoped lang="scss">
.search-container {
  display: flex;
  align-items: flex-start;
  /* 改为顶部对齐 */
  height: auto;
  /* 改为自适应高度 */
  padding: 15px 30px;
  /* 增加上下内边距 */
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  .logo {
    width: 190px;
    height: 60px;
    margin-right: 30px;
  }

  /* 新增搜索区域容器 */
  .search-area {
    flex: 0.8;
    display: flex;
    flex-direction: column;
  }

  .search-box {
    display: flex;
    height: 44px;
    border: 2px solid #e4393c;
    border-radius: 4px;

    input {
      flex: 1;
      padding: 0 15px;
      border: none;
      outline: none;
      font-size: 16px;

      &::placeholder {
        color: #999;
      }
    }

    .search-btn {
      width: 100px;
      background: #e4393c;
      color: white;
      border: none;
      cursor: pointer;
      font-size: 16px;
      transition: all 0.3s;

      &:hover {
        opacity: 0.9;
      }
    }

    .camera-btn {
      width: 50px;
      border: none;
      border-left: 1px solid #ddd;
      cursor: pointer;

      .icon-xiangji {
        font-size: 20px;
      }
    }
  }

  /* 调整热词样式 */
  .hot-search {
    margin-top: 8px;
    font-size: 12px;
    line-height: 1.5;
    white-space: nowrap;
    /* 防止换行 */

    span {
      color: #999;
      margin-right: 5px;
    }

    a {
      color: #666;
      margin-right: 10px;
      text-decoration: none;

      &:hover {
        color: #e4393c;
        text-decoration: underline;
      }
    }
  }

  .jd-ai {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 102px;
    height: 42px;
    margin-left: 15px;
    border-radius: 5px;
    border: 2px solid rgb(254, 158, 188);

    img {
      width: 20px;
      height: 16px;
      margin-right: 5px;
    }
  }

  .promo_lk {
    display: block;
    width: 160px;
    height: 70px;
    margin-left: 80px;
    overflow: hidden;
    background-size: cover;
  }
}
</style>
