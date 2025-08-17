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
          <div class="grid-container">
            <div class="grid-item" v-for="(item, index) in items" :key="index" @click="goToDetail(item)">
              <!-- {{ index + 1 }} -->
              <img :src="item.url" alt="">
              <p>{{ item.title }}</p>
              <div class="group_type">
                <span class="cityType">{{ item.cityType }}</span>
                <span class="fromType">{{ item.fromType }}</span>
              </div>
              <div class="group_add">
                <div class="price">￥{{ item.price }}</div>
                <div class="add" @click="addToCart(item, $event)" :class="{ 'animate': item.animating }">+</div>
              </div>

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
import { ElMessage } from 'element-plus'
import { useCartStore } from '@/stores/cart'
const activeTab = ref(1);
// 路由
import { useRouter } from 'vue-router'
const router = useRouter()
import proCard1 from '@/assets/imgs/product_sorts/pro_img1.png'
import proCard2 from '@/assets/imgs/product_sorts/pro_img2.png'
import proCard3 from '@/assets/imgs/product_sorts/pro_img3.png'
import proCard4 from '@/assets/imgs/product_sorts/pro_img4.png'
const items = [
  { id: 1, url: proCard1, title: '倍内菲全价狗粮鸭肉梨配方黑金贝内菲蓓培雷冻干金标主厨金毛边牧通用犬  经典鸭肉梨犬粮12kg', price: '599.00', cityType: '京东物流', fromType: '京东超市', },
  { id: 2, url: proCard2, title: '言觉板栗蜜薯10斤红薯西瓜红 新鲜现挖沙地蜜薯小香薯河南地瓜山芋 红薯 精选5斤装', price: '20.80', cityType: '京东物流', fromType: '京东超市', },
  { id: 3, url: proCard3, title: '兰蔻【返30元券】小黑瓶滤镜水尝鲜盒', price: '79.00', cityType: '京东物流', fromType: '京东超市', },
  { id: 4, url: proCard4, title: '兰蔻全新超修小黑瓶精华115ml抗老维稳护肤品套装七夕情人节礼物', price: '1049.00', cityType: '京东物流', fromType: '京东超市', },
  { id: 5, url: proCard1, title: '倍内菲全价狗粮鸭肉梨配方黑金贝内菲蓓培雷冻干金标主厨金毛边牧通用犬  经典鸭肉梨犬粮12kg', price: '25.50', cityType: '京东物流', fromType: '京东超市', },
  { id: 6, url: proCard1, title: '倍内菲全价狗粮鸭肉梨配方黑金贝内菲蓓培雷冻干金标主厨金毛边牧通用犬  经典鸭肉梨犬粮12kg', price: '599.00', cityType: '京东物流', fromType: '京东超市', },
  { id: 7, url: proCard2, title: '倍内菲全价狗粮鸭肉梨配方黑金贝内菲蓓培雷冻干金标主厨金毛边牧通用犬  经典鸭肉梨犬粮12kg', price: '20.80', cityType: '京东物流', fromType: '京东超市', },
  { id: 8, url: proCard1, title: '倍内菲全价狗粮鸭肉梨配方黑金贝内菲蓓培雷冻干金标主厨金毛边牧通用犬  经典鸭肉梨犬粮12kg', price: '20.80', cityType: '京东物流', fromType: '京东超市', },
  { id: 9, url: proCard1, title: '倍内菲全价狗粮鸭肉梨配方黑金贝内菲蓓培雷冻干金标主厨金毛边牧通用犬  经典鸭肉梨犬粮12kg', price: '1049.00', cityType: '京东物流', fromType: '京东超市', },
  { id: 10, url: proCard1, title: '倍内菲全价狗粮鸭肉梨配方黑金贝内菲蓓培雷冻干金标主厨金毛边牧通用犬  经典鸭肉梨犬粮12kg', price: '25.50', cityType: '京东物流', fromType: '京东超市', },
]
const tabs = [
  { id: 1, name: '心选秒杀', tag: 'HOT' },
  { id: 2, name: '进口好物', tag: 'NEW' },
  { id: 3, name: '其他推荐' }
];
// 查看详情页


const goToDetail = (item) => {
  router.push({
    name: 'DetailProduct',
    params: { id: item.id }, // 确保item有id属性
    query: {
      title: item.title,
      price: item.price,
      image: item.url,
      cityType: item.cityType,
      fromType: item.fromType
    }
  })
}

const addToCart = (product, event) => {
  if (event) {
    event.stopPropagation() // 阻止事件冒泡
  }

  // 使用store添加商品
  cartStore.addItem(product)

  ElMessage.success({
    message: '已加入购物车',
    duration: 1000,
    customClass: 'jd-message'
  });

  if (event && event.target) {
    event.target.classList.add('animate');
    setTimeout(() => {
      event.target.classList.remove('animate');
    }, 500);
  }
}
const handleTabChange = (tabId) => {
  activeTab.value = tabId;
};
// 使用购物车store
const cartStore = useCartStore()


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
      grid-template-columns: repeat(5, 1fr);
      /* 5列 */
      grid-auto-rows: 380px;
      /* 自动行高 */
      gap: 15px;

      /* 间距 */
      .grid-item {
        background: #f8f8f8;
        border-radius: 6px;
        padding: 15px;
        // text-align: center;
        height: 300px;
        /* 固定高度 */
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        margin-top: 20px;

        img {
          width: 240px;
          height: 240px;
        }

        p {
          /* 核心省略号样式 */
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;

          /* 尺寸控制 */
          width: 100%;
          /* 必须设置 */
          min-height: 3em;
          /* 改用min-height代替固定height */
          line-height: 1.5em;
          /* 行高 */

          /* 布局修正 */
          margin: 8px 0;
          word-break: break-word;
          /* 更合理的换行方式 */

          /* 视觉样式 */
          font-size: 16px;
          color: #333;
        }

        .group_type {
          display: flex;
          justify-content: flex-start;
          width: 100%;
          gap: 10px;

          .cityType {
            color: #e4393c;
            border: 1px solid lightcoral;
          }

          .fromType {
            color: rgb(76, 200, 161);
            border: 1px solid rgb(76, 200, 161);
          }

        }

        .group_add {
          display: flex;
          justify-content: space-between;
          align-items: center;
          /* 垂直居中 */
          width: 100%;

          .price {
            font-size: 24px;
            color: rgb(255, 33, 51);
            font-weight: bold;
          }

          .add {
            color: rgb(255, 82, 98);
            width: 30px;
            height: 30px;
            border-radius: 100px;
            text-align: center;
            background-color: rgb(255, 235, 241);
            cursor: pointer;
          }
        }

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
