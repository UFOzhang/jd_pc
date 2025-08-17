<template>
  <div class="product-sorts">
    <div class="left-section">
      <div class="sorts">
        <img src="../../../assets/imgs/product_sorts/un_hold.png" alt="分类图标" class="category-icon">
        <ul class="category-list">
          <li v-for="category in categories" :key="category.id" :class="{ active: activeCategory === category.id }"
            @click="selectCategory(category.id)">
            {{ category.name }}
            <span class="expand-icon" v-if="category.children">›</span>
          </li>
        </ul>
      </div>
    </div>
    <div class="center-section">
      <div class="icon-sorts-container">
        <div class="icon-sorts" v-for="item in iconSorts" :key="item.id">
          <i :class="['iconfont', item.icon]"></i>
          <span>{{ item.sorts }}</span>
        </div>
      </div>
      <div class="coursel-container">
        <div class="item1" style="background-color: #fff;">
          <!-- 轮播图 -->
          <el-carousel height="130px">
            <el-carousel-item v-for="(item, index) in courselImgs" :key="index">
              <div class="carousel-content">
                <img :src="item.url" alt="">
                <div class="carousel-text">
                  <h3>{{ item.title || '默认标题' }}</h3>
                  <p>{{ item.desc || '默认描述文字' }}</p>
                </div>
              </div>
            </el-carousel-item>
          </el-carousel>
        </div>
        <div class="item2">
          <div class="top-header">
            <h4>国家补贴 × 百亿补贴</h4>
            <span>官方限时补</span>
          </div>

          <div class="items" v-for="(item, index) in item2s" :key="index">
            <img :src="item.url" alt="">
            <p class="maintitle">{{ item.title }}</p>
            <span class="subtitle">{{ item.subtitle }}</span>
          </div>
        </div>
        <div class="item3">
          <div class="items" v-for="(item, index) in item3s" :key="index">

            <div class="item3-2"></div>
            <h4>{{ item.title }}</h4>
            <img :src="item.url" alt="">
            <p>{{ item.text }}</p>
          </div>
        </div>
        <div class="item4">
          <div class="items" v-for="(item, index) in item4s" :key="index">

            <div class="group">
              <h3>{{ item.title }}</h3>
              <img :src="item.url" alt="">
              <p class="price">￥{{ item.price }}</p>
            </div>

          </div>
        </div>
      </div>
    </div>
    <div class="right-section">
      <div class="login-form">
        <img src="../../../assets/imgs/product_sorts/jd_avator.png" alt="">
        <h2 class="title">Hi~晚上好</h2>
        <span class="text">登录京东后享受更多优惠</span>
        <button class="btn-login" @click.prevent="handleLoginClick">立即登录</button>
        <span class="register">注册></span>
        <LoginDialog v-model="dialogVisible" />
      </div>
      <div class="others">
        <div class="promo-section">
          <div class="promo-item" v-for="item in promoItems" :key="item.id">

            <div class="promo-text">
              <div class="main-text">{{ item.mainText }}</div>
              <div class="sub-text">{{ item.subText }}</div>
            </div>
          </div>
        </div>
        <div class="quick-access">
          <div class="access-item" v-for="(item, index) in gridItems" :key="index">
            <div class="icon">{{ item.icon }}</div>
            <div class="text">{{ item.text }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import LoginDialog from '@/components/login/LoginDialog.vue';

const dialogVisible = ref(false);
const activeCategory = ref(3); // 默认选中家用电器

const handleLoginClick = () => {
  dialogVisible.value = true;
};
// 轮播图
import climg1 from '../../../assets/imgs/product_sorts/coursels/img1.png'
import climg2 from '../../../assets/imgs/product_sorts/coursels/img2.png'

const courselImgs = [
  {
    url: climg1,
    title: "热门促销",
    desc: "限时5折起",
    textPosition: "left" // 控制文字位置
  },
  {
    url: climg2,
    title: "新品上市",
    desc: "抢先体验",
    textPosition: "right"
  }
]
const categories = ref([
  { id: 1, name: '手机 / 运营商 / 数码' },
  { id: 2, name: '电脑 / 办公 / 文具用品' },
  { id: 3, name: '家用电器' },
  { id: 4, name: '家居 / 家具 / 家装 / 厨具' },
  { id: 5, name: '男装 / 女装 / 童装 / 内衣' },
  { id: 6, name: '美妆 / 个护清洁 / 宠物' },
  { id: 7, name: '女鞋 / 箱包 / 钟表 / 珠宝' },
  { id: 8, name: '男鞋 / 运动 / 户外' },
  { id: 9, name: '房产 / 汽车 / 汽车用品' },
  { id: 10, name: '母婴 / 玩具乐器' },
  { id: 11, name: '食品 / 酒类 / 生鲜 / 特产' }
]);

const iconSorts = ref([
  { id: 1, icon: 'icon-cellular-phone-replenishing', sorts: '手机馆' },
  { id: 2, icon: 'icon-cellular-phone-replenishing', sorts: '手机馆' },
  { id: 3, icon: 'icon-cellular-phone-replenishing', sorts: '手机馆' },
  { id: 4, icon: 'icon-cellular-phone-replenishing', sorts: '手机馆' },
  { id: 5, icon: 'icon-cellular-phone-replenishing', sorts: '手机馆' },
  { id: 6, icon: 'icon-cellular-phone-replenishing', sorts: '手机馆' },
  { id: 7, icon: 'icon-cellular-phone-replenishing', sorts: '手机馆' },
  { id: 8, icon: 'icon-cellular-phone-replenishing', sorts: '手机馆' }
]);

const promoItems = [
  { id: 1, mainText: '享优惠', subText: '优惠券' },
  { id: 2, mainText: '赚京豆', subText: '京豆' },
  { id: 3, mainText: '抽¥50', subText: '红包' },
  { id: 4, mainText: '购卡返', subText: '京东E卡' }
];

const gridItems = [
  { icon: '🎀', text: '天天领好礼' },
  { icon: '♻️', text: '爱回收' },
  { icon: '🏦', text: '京东联名卡' },
  { icon: '💉', text: '护士上门' },
  { icon: '🛒', text: '优惠券' },
  { icon: '🟠', text: '京豆' },
  { icon: '💰', text: '红包' },
  { icon: '🎫', text: '京东E卡' }
];
// 引入图片
import bimg1 from '../../../assets/imgs/product_sorts/img1.png'
const item2s = [
  { url: bimg1, title: '￥568.9', subtitle: '已补26.55元' },
  { url: bimg1, title: '￥568.9', subtitle: '已补26.55元' },
  { url: bimg1, title: '￥568.9', subtitle: '已补26.55元' },
]
import live_house from '../../../assets/imgs/product_sorts/live_house.png'
import new_product from '../../../assets/imgs/product_sorts/new_product.png'
const item3s = [
  { url: new_product, text: '京东直播', title: '主播精选' },
  { url: live_house, text: '抢先体验', title: '￥1999' }
]
// const item3_1 = [
//   { icon: 'icon-gou', text: '重磅新品' },
//   { icon: 'icon-gou', text: '重磅新品' },
//   { icon: 'icon-gou', text: '重磅新品' },
// ]
import nimg1 from '../../../assets/imgs/product_sorts/shop_product1.png'
import nimg2 from '../../../assets/imgs/product_sorts/shop_product2.png'
const item4s = [
  { url: nimg1, title: '京东秒杀', price: '40.5 秒杀价' },
  { url: nimg2, title: '9.9包邮', price: '17.9' },

]
const selectCategory = (id) => {
  activeCategory.value = id;
};
</script>

<style scoped lang="scss">
.product-sorts {
  display: flex;
  width: 100%;
  margin: 0 auto;
  padding-right: 30px;

  .left-section {
    flex: 0.2;
    min-width: 300px;

    .sorts {
      display: flex;
      height: 250px;
      align-items: flex-start;
      background: rgb(247, 248, 252);
      border-radius: 4px;
      padding: 5px;
      font-size: 14px;

      .category-icon {
        width: 80px;
        height: auto;
        margin-right: 15px;
        object-fit: contain;
      }

      .category-list {
        flex: 1;
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;

        li {
          padding: 5px 8px;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.2s;
          border-left: 3px solid transparent;
          font-size: 14px;

          &:hover {
            background: #f5f5f5;
            color: #e4393c;
          }

          &.active {
            border-left-color: #e4393c;
            background: #fdf2f2;
            color: #e4393c;
            font-weight: bold;
          }

          .expand-icon {
            color: #999;
            font-weight: bold;
            margin-left: 10px;
          }
        }
      }
    }
  }



  .center-section {
    flex: 0.6;
    display: flex;
    gap: 15px;
    flex-direction: column;
    border-radius: 4px;

    .icon-sorts-container {
      display: flex;
      flex-wrap: nowrap;
      gap: 0x; // 设置间距
      background-color: rgb(247, 248, 252);
    }

    .icon-sorts {
      display: flex;
      align-items: center; // 垂直居中
      cursor: pointer;
      padding: 5px 10px;
      border-radius: 4px;

      // .iconfont {
      //   font-size: 20px;
      //   color: #e4393c; // 京东红
      // }

      span {
        font-size: 14px;
        color: #333;
        white-space: nowrap; // 防止文字换行
      }
    }

    .coursel-container {
      display: grid;
      grid-template-columns: 300px 300px;
      grid-template-rows: 130px 130px;
      gap: 10px;

      .item1 {

        .carousel-content {
          position: relative;
          width: 100%;
          height: 100%;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 5px;
          }

          .carousel-text {
            position: absolute;
            bottom: 30px;
            left: 30px;
            color: white;
            max-width: 60%;
            text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.8);

            &[data-position="right"] {
              left: auto;
              right: 30px;
              text-align: right;
            }

            &[data-position="center"] {
              left: 50%;
              transform: translateX(-50%);
              text-align: center;
              width: 80%;
            }

            h3 {
              font-size: 22px;
              font-weight: bold;
              margin-bottom: 10px;
            }

            p {
              font-size: 16px;
              margin-bottom: 15px;
            }

            .carousel-btn {
              padding: 6px 15px;
              background: rgba(255, 255, 255, 0.2);
              border: 1px solid white;
              color: white;
              border-radius: 20px;
              cursor: pointer;
              transition: all 0.3s;

              &:hover {
                background: rgba(255, 255, 255, 0.4);
              }
            }
          }
        }
      }

      .item2 {
        display: grid;
        grid-template-columns: 33% 33% 33%;
        grid-template-rows: 33% 33% 33%;
        background-color: rgb(247, 248, 252);
        border-radius: 5px;

        .top-header {
          grid-column: span 3;
          display: flex;
          justify-content: space-between; // 左右两端对齐
          align-items: center;
          padding: 5px;
          margin-top: -10px;

        }

        h4 {
          font-size: 16px;
          font-weight: 700;
        }

        span {
          font-size: 14px;
          color: #85691a;

        }

        .items {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          gap: 5px;

          img {
            width: 56px;
            height: 56px;
            margin-top: 45px;
          }

          .maintitle {
            font-size: 16px;
            color: #ff0f23;
            margin-bottom: 0 !important; // 确保没有额外间距
          }

          .subtitle {
            font-size: 12px;
            color: #ff0f23;
            margin-top: -10px; // 调整这个值控制间距
          }
        }
      }

      .item3 {
        display: grid;
        grid-template-columns: 70% 30%;
        grid-template-rows: 100%;
        background-color: rgb(247, 248, 252);
        border-radius: 5px;

        // .item3-1 {
        //   // background-color: #866161;
        // }

        .top-header {
          grid-column: span 3;
          display: flex;
          justify-content: space-between; // 左右两端对齐
          align-items: center;
          padding: 5px;
          margin-top: -10px;

        }

        h4 {
          font-size: 16px;
          font-weight: 700;
        }

        span {
          font-size: 14px;
          color: #85691a;

        }

        .items {
          gap: 5px;

          img {
            width: 56px;
            height: 56px;
            margin-top: -12px;
          }

          .maintitle {
            font-size: 16px;
            color: #ff0f23;
            margin-bottom: 0 !important; // 确保没有额外间距
          }

          .subtitle {
            font-size: 12px;
            color: #ff0f23;
            margin-top: 5px; // 调整这个值控制间距
          }
        }
      }

      .item4 {
        display: grid;
        grid-template-columns: 60% 40%;
        grid-template-rows: 100%;
        background-color: rgb(247, 248, 252);
        border-radius: 5px;
        grid-auto-columns: 10px;

        .items {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;

          .group {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;

            h3 {
              font-weight: 700;
              font-size: 16px;
            }

            img {
              width: 56px;
              height: 56px;
            }

            .price {
              color: #ff0f23;
            }
          }

        }
      }
    }
  }

  .right-section {
    flex: 0.2;
    background: rgb(255, 247, 248);
    border-radius: 5px;
    min-width: 230px; // 设置最小宽度防止内容挤压
    max-width: 280px; // 设置最大宽度防止过宽
    padding: 10px;
    width: 100%;

    .login-form {
      display: flex;
      align-items: center;
      flex-direction: column;
      height: auto;


      .title {
        font-weight: bold;
        font-size: 14px;
      }

      img {
        width: 60px;
        height: 60px;
      }

      .text {
        font-size: 10px;
      }

      button {
        background-color: rgb(255, 15, 35);
        width: 180px;
        height: 30px;
        color: #fff;
        border-radius: 8px;
        border: none;
        cursor: pointer;
        margin-top: 10px;
      }

      .register {
        font-size: 12px;
        margin-top: 5px;
        cursor: pointer;
      }
    }

    .others {
      display: flex;
      flex-direction: column;
      gap: 5px;
      padding: 10px;
      background: rgb(247, 248, 252);
      border-radius: 4px;

      .promo-section {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        padding-bottom: 10px;
        border-bottom: 1px solid #f0f0f0;

        .promo-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          cursor: pointer;
          width: 20px;

          .main-text {
            font-size: 14px;
            font-weight: bold;
            color: #333;
            width: 55px;
          }

          .sub-text {
            font-size: 10px;
            color: #666;
          }
        }
      }

      .quick-access {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 5px;

        .access-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;

          .icon {
            font-size: 18px;
            margin-bottom: 5px;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #fff9f9;
            border-radius: 50%;
            color: #e4393c;
          }

          .text {
            font-size: 10px;
            color: #333;
            text-align: center;
          }
        }
      }
    }
  }
}
</style>
