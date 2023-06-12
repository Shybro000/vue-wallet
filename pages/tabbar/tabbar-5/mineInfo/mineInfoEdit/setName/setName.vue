<template>
  <view class="page-wrap">
    <custom-navbar title="设置昵称" :isGoBack="false" :isNotice="true">
    </custom-navbar>
    <view class="card-wrap">
      <custom-input
        autofocus
        title="昵称"
        v-model="nameValue"
        errorTip="再次输入密码-两次输入不一致"
      ></custom-input>
      <common-line></common-line>
      <common-button :disabled="!nameValue" @click="handleSubmitName"> 确认提交 </common-button>
    </view>
    <common-modal type="success" title="已更新您的昵称" :show.sync="modalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="handleGoBack"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestEditName,requestUserInfo } from "../../../../../../api/user.js";
export default {
  data() {
    return { nameValue: "", modalShow: false };
  },
  created() {
    if (!this.$store.state.user.userInfo.nickname) return;
    this.nameValue = this.$store.state.user.userInfo.nickname;
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleSubmitName() {
      requestEditName({ nickname: this.nameValue }).then((res) => {
        const { code } = res;
        if (code != 200) return;
        requestUserInfo().then((res) => {
          const { code, data } = res;
          if (code != 200) return;
          this.$store.commit("user/SET_USERINFO", data);
          this.modalShow = true;
        });
      });
    },
    handleGoBack() {
      this.modalShow = false;
      setTimeout(() => {
        uni.navigateBack({
          delta: 1,
        });
      }, 100);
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
    .input-item {
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 2upx solid rgba(51, 51, 51, 0.1);
      margin-bottom: 30upx;
      .input {
        width: 100%;
        height: 112upx;
        padding: 0 20upx 0 30upx;
        border-radius: 24upx;
        border: 2upx solid rgb(238, 238, 238);
        margin-bottom: 30upx;
      }
    }
  }
}
</style>
