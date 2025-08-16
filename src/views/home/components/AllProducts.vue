<template>
  <div class="tab-nav-container">
    <div class="tab-nav-header">
      <div v-for="tab in tabs" :key="tab.id" :class="['tab-item', { 'is-active': activeTab === tab.id }]"
        @click="handleTabChange(tab.id)">
        <span class="tab-label">{{ tab.name }}</span>
        <span v-if="tab.tag" class="tab-tag">{{ tab.tag }}</span>
      </div>
    </div>

    <div class="tab-content">
      <transition name="fade" mode="out-in">
        <div v-show="activeTab === 1" class="content-section">
          <h3>心选秒杀专区</h3>
          <!-- 修正后的网格布局 -->
          <div class="grid-container">
            <div class="grid-item" v-for="(item, index) in 15" :key="index">
              {{ index + 1 }}
            </div>
          </div>
        </div>
      </transition>

      <transition name="fade" mode="out-in">
        <div v-show="activeTab === 2" class="content-section">
          <h3>进口好物专区</h3>
          <!-- 进口商品列表 -->
        </div>
      </transition>

      <transition name="fade" mode="out-in">
        <div v-show="activeTab === 3" class="content-section">
          <h3>其他推荐</h3>
          <!-- 其他内容 -->
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const activeTab = ref(1);

const tabs = [
  { id: 1, name: '心选秒杀', tag: 'HOT' },
  { id: 2, name: '进口好物', tag: 'NEW' },
  { id: 3, name: '其他推荐' }
];

const handleTabChange = (tabId) => {
  activeTab.value = tabId;
};
</script>

<style lang="scss" scoped>
.tab-nav-container {
  $primary-color: #e4393c;
  $text-color: #333;
  $text-light: #666;
  $border-color: #f0f0f0;
  $tag-bg: #fff0f0;
padding: 30px;
  width: 100%;
  margin: 0 auto;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
  border-radius: 8px;
  overflow: hidden;

  .tab-nav-header {
    display: flex;
    background: #fff;
    border-bottom: 1px solid $border-color;
    padding: 0 20px;

    .tab-item {
      position: relative;
      padding: 0 24px;
      height: 56px;
      display: flex;
      align-items: center;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        color: $primary-color;

        .tab-label {
          color: $primary-color;
        }
      }

      &.is-active {
        .tab-label {
          color: $primary-color;
          font-weight: 600;
        }

        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: $primary-color;
          animation: scaleIn 0.3s ease;
        }
      }

      .tab-label {
        font-size: 16px;
        color: $text-color;
        transition: color 0.3s;
      }

      .tab-tag {
        margin-left: 8px;
        padding: 2px 6px;
        font-size: 12px;
        background: $tag-bg;
        color: $primary-color;
        border-radius: 10px;
        transform: scale(0.9);
        line-height: 1;
      }
    }
  }

  .tab-content {
    padding: 20px;
    background: #fff;


    .grid-container {
      display: grid;
      grid-template-columns: repeat(5, 1fr); /* 5列 */
      grid-auto-rows: 250px; /* 自动行高 */
      gap: 15px; /* 间距 */
    .grid-item {
      background: #f8f8f8;
      border-radius: 6px;
      padding: 15px;
      text-align: center;
      height: 250px;
      /* 固定高度 */
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
    }
  }
    .content-section {
      min-height: 300px;

      h3 {
        margin-bottom: 20px;
        font-size: 18px;
        color: $text-color;
      }

    }
  }

  // // 过渡动画
  // .fade-enter-active,
  // .fade-leave-active {
  //   transition: opacity 0.3s ease;
  // }

  // .fade-enter-from,
  // .fade-leave-to {
  //   opacity: 0;
  // }

  // 动画效果
  // @keyframes scaleIn {
  //   0% {
  //     transform: scaleX(0);
  //   }
  //   100% {
  //     transform: scaleX(1);
  //   }
  // }

}
</style>
