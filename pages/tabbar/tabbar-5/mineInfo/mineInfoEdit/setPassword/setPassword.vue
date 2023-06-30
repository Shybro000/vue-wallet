<template>
  <view class="page-wrap">
    <custom-navbar title="修改登录密码" :isGoBack="false" :isNotice="true"> </custom-navbar>
    <view class="page-container">
      <view class="card-wrap">
        <view class="card_title fz14">Change Password</view>
        <view class="item_title fz12">Login Password</view>
        <custom-input
          title="旧密码"
          eye
          :type="type"
          v-model="formData.oldPassword"
          errorTip="旧密码-此栏位必填"
        ></custom-input>
        <view class="item_title fz12">New Password</view>
        <custom-input
          title="新密码"
          eye
          @focus="inputFocus"
          @blur="inputBlur"
          :type="type"
          v-model="formData.newPassword"
          :error="newPasswordError"
          tip="请妥善保管您的密码，以避免外流产生风险"
          errorTip="顺序数字和字母超过5位"
        >
          <template v-slot:extra>
            <view class="progress-wrap" :class="extraShow ? '' : 'hide'">
              <view class="progress">
                <view
                  class="progress-content"
                  :class="
                    tipDataL == 1
                      ? 'progress-red'
                      : tipDataL == 2
                      ? 'progress-yellow'
                      : tipDataL == 3
                      ? 'progress-green'
                      : ''
                  "
                ></view>
              </view>
              <view class="tips-wrap">
                <view class="tips-item">
                  <image :src="tipData.tip1flag ? checkedImg : notCheckedImg"></image>
                  <view class="tips-text fz12" :class="tipData.tip1flag ? 'active' : null"
                    >至少八个字元</view
                  >
                </view>
                <view class="tips-item">
                  <image :src="tipData.tip2flag ? checkedImg : notCheckedImg"></image>

                  <view class="tips-text fz12" :class="tipData.tip2flag ? 'active' : null"
                    >英数字组合，不含特殊符号</view
                  >
                </view>
                <view class="tips-item">
                  <image :src="tipData.tip3flag ? checkedImg : notCheckedImg"></image>
                  <view class="tips-text fz12" :class="tipData.tip3flag ? 'active' : null"
                    >至少三个不同字符</view
                  >
                </view>
              </view>
            </view>
          </template>
        </custom-input>
        <view class="item_title fz12">Confirm Password</view>
        <custom-input
          title="重复密码"
          eye
          :type="type"
          v-model="formData.confirmPwd"
          :error="confirmPwdError"
          errorTip="再次输入密码-两次输入不一致"
        ></custom-input>
      </view>
      <view class="btn_wrap">
        <common-button :disabled="!submitConfirm" @click="handleSetPassword">
          Submit
        </common-button>
      </view></view
    >

    <common-modal type="success" title="密码更新成功" :show.sync="modalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="handleGoBack()"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestEditPassword } from "../../../../../../api/user.js";
export default {
  data() {
    return {
      formData: { oldPassword: "", newPassword: "", confirmPwd: "" },
      type: "password",
      confirmPwdError: false,
      newPasswordError: false,
      submitConfirm: false,
      tipData: {
        tip1flag: null,
        tip2flag: null,
        tip3flag: null,
      },
      tipDataL: 0,
      extraShow: false,
      checkedImg: require("../../../../../../static/img/checkbox/select.png"),
      notCheckedImg: require("../../../../../../static/img/checkbox/not_select.png"),
      modalShow: false,
    };
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    inputFocus() {
      this.extraShow = true;
    },
    inputBlur() {
      this.extraShow = false;
    },
    countTrueProps(obj) {
      let count = 0;
      for (let prop in obj) {
        if (obj[prop]) {
          count++;
        }
      }
      return count;
    },
    hasConsecutiveChars(str) {
      const regex = /([a-zA-Z0-9]){5,}/g;
      const matches = str.match(regex);
      if (matches) {
        for (let i = 0; i < matches.length; i++) {
          const match = matches[i];
          for (let j = 0; j < match.length - 4; j++) {
            if (match.charCodeAt(j + 4) - match.charCodeAt(j) === 4) {
              return true;
            }
          }
        }
      }
      return false;
    },
    handleSetPassword() {
      requestEditPassword({
        newPassword: this.formData.newPassword,
        oldPassword: this.formData.oldPassword,
      }).then((res) => {
        const { code } = res;
        if (code != 200) return;
        this.modalShow = true;
        console.log(res);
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
  watch: {
    formData: {
      handler(newVal) {
        if (newVal.newPassword.length >= 8) {
          this.tipData.tip1flag = true;
        } else {
          this.tipData.tip1flag = false;
        }
        /* 只有英文和数字，没有特殊符号 */
        const reg1 = /^[a-zA-Z0-9]+$/;
        if (reg1.test(newVal.newPassword) && newVal.newPassword.length > 1) {
          this.tipData.tip2flag = true;
        } else {
          this.tipData.tip2flag = false;
        }
        /* 至少包含三个不同字符 */
        if (newVal.newPassword.length >= 3) {
          let set = new Set(newVal.newPassword);
          if (set.size >= 3) {
            this.tipData.tip3flag = true;
          } else {
            this.tipData.tip3flag = false;
          }
        } else {
          this.tipData.tip3flag = false;
        }
        /* 顺序数字是否超过五位 */
        if (newVal.newPassword.length >= 5) {
          let flag = this.hasConsecutiveChars(newVal.newPassword);
          console.log(flag);
          this.newPasswordError = flag;
        }

        if (newVal.confirmPwd && newVal.newPassword && newVal.confirmPwd.length > 2) {
          if (newVal.confirmPwd != newVal.newPassword) {
            this.confirmPwdError = true;
          } else {
            this.confirmPwdError = false;
          }
        }
        if (
          this.tipDataL == 3 &&
          !this.confirmPwdError &&
          newVal.oldPassword &&
          !this.newPasswordError
        ) {
          this.submitConfirm = true;
        } else {
          this.submitConfirm = false;
        }
      },
      immediate: true,
      deep: true,
    },
    tipData: {
      handler(newVal) {
        let count = this.countTrueProps(newVal);
        this.tipDataL = count;
        if (
          count == 3 &&
          !this.confirmPwdError &&
          this.formData.oldPassword &&
          !this.newPasswordError
        ) {
          this.submitConfirm = true;
        } else {
          this.submitConfirm = false;
        }
      },
      immediate: true,
      deep: true,
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  .page-container {
    margin-top: 32upx;
    flex: 1;
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    .card-wrap {
      padding: 32upx;
      margin: 0 40upx;
      border-radius: 16upx;
      background-color: $uni-bg-color;
      padding-bottom: 0
      ;
      .card_title {
        line-height: 20upx;
      }
      .item_title {
        color: $uni-text-color-grey;
        margin-bottom: 20upx;
        margin-top: 40upx;
      }
    }
    .btn_wrap {
      width: 100%;
      padding: 0 40upx;
      box-sizing: border-box;
      margin-bottom: 40upx;
    }
  }
}
</style>
