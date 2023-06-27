<template>
  <view class="page-wrap">
    <view class="body">
      <custom-navbar :title="$t('mine.Affiliate')"> </custom-navbar>
      <view class="push-content">
        <view class="step-bar">
          <view :class="state >= 0 ? 'isStep' : ''"></view>
          <view :class="state >= 1 ? 'isStep' : ''"></view>
          <view :class="state >= 2 ? 'isStep' : ''"></view>
        </view>
        <view class="content">
          <view class="tips">
            <view class="title fz12"> SMS Verification </view>
            <view class="tips-input">
              <view class="selected"></view>
              <input
                class="input"
                placeholder="Phone number"
                placeholder-class="number fz14"
                v-model="formData.number"
              />
            </view>
          </view>
          <view class="tips">
            <view class="title fz12"> Verification Code </view>
            <view class="tips-input">
              <input
                class="input"
                placeholder="Verification Code"
                placeholder-class="number fz14"
                v-model="formData.code"
              />
              <common-button class="input-btn fz12" @click="handleSendCode"
                >Send</common-button
              >
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="btn">
      <common-button @click="handleCopy" :disabled="isDisabled"
        >Next</common-button
      >
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      state: 0,
      formData: {
        number: "",
        code: "",
      },
      isDisabled: true,
    };
  },
  watch: {
    formData: {
      handler(newVal) {
        const state = Object.values(newVal).every((v) => v !== "");
        this.isDisabled = !state;
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    handleSendCode() {},
    handleCopy() {
      this.state += 1;
      console.log(this.formData);
    },
  },
};
</script>

<style lang="scss">
.page-wrap {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 0 40upx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  .body {
    width: 100%;
    .push-content {
      .step-bar {
        width: 100%;
        height: 72upx;
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        view {
          width: 208upx;
          height: 8upx;
          border-radius: 4upx;
          background-color: $uni-color-primary;
          opacity: 0.1;
        }
        .isStep {
          opacity: 1;
        }
      }
      .content {
        width: 100%;
        box-sizing: border-box;
        border-radius: 16upx;
        background: $uni-bg-color;
        padding: 32upx;
        .tips {
          &:nth-of-type(2n + 1) {
            margin-bottom: 40upx;
          }
          .title {
            line-height: 36upx;
            color: $uni-text-color-grey;
            font-weight: 400;
            margin-bottom: 20upx;
          }
          .selected {
            flex: 1;
          }
          .tips-input {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            height: 92upx;
            border-radius: 16upx;
            border: 1upx solid #cccccc;
            .input {
              width: 450upx;
              height: 40upx;
              border-left: 2upx solid #cccccc;
              box-sizing: border-box;
              padding: 0 23upx;
            }
            .number {
              color: $uni-text-color-grey;
              line-height: 40upx;
              font-weight: 400;
            }
            .input-btn {
              width: 104upx;
              height: 60upx;
              margin: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              margin-right: 24upx;
            }
          }
        }

        .tips:last-of-type {
          .tips-input {
            justify-content: space-between;
          }
          .input {
            border-left: 0;
          }
        }
      }
    }
  }
  .btn {
    width: 100%;
    margin-bottom: 40upx;
  }
}
</style>
