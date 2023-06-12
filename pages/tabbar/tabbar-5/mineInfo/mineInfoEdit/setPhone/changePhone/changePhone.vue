<template>
  <view class="page-wrap">
    <custom-navbar title="输入验证码" :isGoBack="false" :isNotice="true">
    </custom-navbar>
    <view class="card-wrap">
      <view class="code-item">
        <custom-input
          title="验证码"
          v-model="formData.phone"
          errorTip="再次输入密码-两次输入不一致"
        ></custom-input>
      </view>
      <view class="code-item">
        <custom-input
          title="新手机号"
          v-model="formData.phone"
          errorTip="再次输入密码-两次输入不一致"
        ></custom-input>
      </view>
      <common-line></common-line>
      <common-button :disabled="!formData.phone" @click="handleGetCode"> 确认提交 </common-button>
    </view>
    <common-modal type="success" title="手机号更新成功" :show.sync="modalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="modalShow = false"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestEditPhoneNumber } from "../../../../../../../api/user.js";
export default {
  data() {
    return {
      formData: { phone: "", code: "" },
      modalShow: false,
    };
  },
  mounted() {},
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },

    handleGetCode() {
      requestPhoneCode({ code: this.formData.code }).then((res) => {
        console.log(res);
      });
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;

  .card-wrap {
    padding: 0 30upx;
    padding-top: 60upx;
    margin: 20upx;
    border-radius: 20upx;
    box-sizing: border-box;
    background-color: $uni-bg-color;
    .code-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .code-wrap {
        padding: 0 20upx 0 30upx;
        border-radius: 24upx;
        height: 112upx;
        border: 2upx solid rgba(238, 238, 238, 1);
        display: flex;
        align-items: center;
        margin-right: 40upx;
        .num {
          width: 100upx;
        }
        .icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        image {
          width: 36upx;
          height: 36upx;
        }
      }
      /deep/ .input-container {
        // margin-bottom: 0;
        width: 100%;
      }
    }
  }
}
</style>
