<template>
  <view class="page-wrap">
    <custom-navbar title="Nickname Settings" :isGoBack="false" :isNotice="true"> </custom-navbar>
    <view class="card-wrap">
      <custom-input
        autofocus
        title="Nickname"
        v-model="nameValue"
        errorTip="再次输入密码-两次输入不一致"
      ></custom-input>
      <common-button :disabled="!nameValue" @click="handleSubmitName"> Submit </common-button>
    </view>
    <common-modal type="success" title="已更新您的昵称" :show.sync="modalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="handleGoBack"> Confirm </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestEditName, requestUserInfo } from "../../../../../../api/user.js";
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
    margin: 40upx;
    box-sizing: border-box;
    margin-top: 32upx;
    flex: 1;
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    padding-bottom: 40upx;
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
