<template>
  <el-dialog v-model="dialogVisible"  width="700px" height="550px">
    <div class="login-container">
      <!-- 左侧扫码登录 -->
      <div class="left-section">
        <div class="qcode">
          <h2>京东APP扫码登录</h2>
          <span>打开<a class="jd-app">京东APP</a>点左上角扫一扫 <a class="find">查看教程</a></span>
          <img src="../../assets/imgs/login/qcode.png" alt="">
        </div>
      </div>

      <!-- 右侧表单登录 -->
      <div class="right-section">
        <div class="login-form">
          <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
            <!-- 密码登录 -->
            <el-tab-pane label="密码登录" name="first">
              <el-input v-model="phone" placeholder="请输入手机号/用户名/邮箱">
                <template #append>.com</template>
              </el-input>
              <el-input v-model="code" placeholder="请输入密码" type="password" show-password>
                <template #prepend>Http://</template>
              </el-input>
              <button class="login-btn">登录</button>
            </el-tab-pane>

            <!-- 短信登录 -->
            <el-tab-pane label="短信登录" name="second">
              <el-input v-model="phone" placeholder="请输入手机号">
                <template #append>.com</template>
              </el-input>
              <el-input v-model="code" placeholder="请输入验证码">
                <template #prepend>Http://</template>
                <template #append>
                  <el-button type="primary" size="small">获取验证码</el-button>
                </template>
              </el-input>
              <button class="login-btn">登录</button>
            </el-tab-pane>
          </el-tabs>

          <!-- 四种登录方式 -->
          <div class="login-ways-container">
            <div class="login-way" v-for="item in loginWays" :key="item.type">
              <i :class="['iconfont', item.icon]"></i>
              <span>{{ item.text }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

  </el-dialog>
</template>

<script setup>
import { computed, ref } from 'vue';

const phone = ref('');
const code = ref('');
const activeName = ref('first');
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['update:modelValue']);

const dialogVisible = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit('update:modelValue', value);
  }
});

// 四种登录方式数据
const loginWays = ref([
  { type: 'wechat', icon: 'icon-weixin', text: '微信登录' },
  { type: 'qq', icon: 'icon-QQ', text: 'QQ登录' },
  { type: 'weibo', icon: 'icon-weibo', text: '微博登录' },
  { type: 'alipay', icon: 'icon-zhifubao', text: '支付宝登录' }
]);


</script>

<style scoped lang="scss">
.login-container {
  display: flex;
  height: 100%;

  /* 左侧扫码区域 */
  .left-section {
    flex: 0.5;
    display: flex;
    justify-content: center;
    align-items: center;
    border-right: 1px solid #f0f0f0;

    .qcode {
      text-align: center;
      padding: 20px;

      h2 {
        font-size: 20px;
        font-weight: 700;
        color: #333;
        margin-bottom: 15px;
      }

      img {
        width: 160px;
        height: 160px;
        margin: 15px 0;
      }

      span {
        font-size: 14px;
        color: #666;

        .jd-app {
          color: #e4393c;
          margin: 0 3px;
        }

        .find {
          color: #999;
          margin-left: 10px;
          text-decoration: underline;
          cursor: pointer;
        }
      }
    }
  }

  /* 右侧表单区域 */
  .right-section {
    flex: 0.5;
    padding: 20px;

    .login-form {
      width: 100%;
      max-width: 300px;
      margin: 0 auto;

      /* 输入框样式 */
      .el-input {
        margin-bottom: 15px;
      }

      /* 登录按钮 */
      .login-btn {
        width: 100%;
        height: 40px;
        background: #e4393c;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 16px;
        cursor: pointer;
        margin-top: 10px;

        &:hover {
          opacity: 0.9;
        }
      }

      /* Tabs样式 */
      :deep(.el-tabs) {
        .el-tabs__item {
          font-size: 16px;
          font-weight: 600;
          padding: 0 15px;
          height: 40px;
          line-height: 40px;

          &.is-active {
            color: #e4393c;
          }
        }

        .el-tabs__active-bar {
          background-color: #e4393c;
        }

        .el-tabs__nav-wrap::after {
          height: 1px;
          background-color: #f0f0f0;
        }
      }

      /* 四种登录方式容器 */
      .login-ways-container {
        display: flex;
        justify-content: space-between;
        margin-top: 30px;
        padding: 0 5px;

        .login-way {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          padding: 5px;
          border-radius: 4px;
          transition: all 0.3s;
          width: 60px;

          &:hover {
            background-color: #f5f5f5;
          }

          .iconfont {
            font-size: 24px;
            margin-bottom: 5px;
          }

          span {
            font-size: 12px;
            color: #666;
          }

          /* 不同平台图标颜色 */
          .icon-weixin { color: #07C160; }
          .icon-QQ { color: #12B7F5; }
          .icon-weibo { color: #E6162D; }
          .icon-zhifubao { color: #1296DB; }
        }
      }
    }
  }
}

</style>
