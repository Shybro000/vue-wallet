<template>
  <view class="card-wrap">
    <view class="card-content">
      <view class="card-head">
        <view class="head-value">
          <view class="fz12">{{ title }}</view>
          <view class="fz10 tips">{{ tips }}</view>
        </view>
        <slot name="cardHead"></slot>
      </view>
      <slot></slot>
    </view>
  </view>
</template>
<script>
export default {
  props: {
    title: { type: String, default: null },
    tips: { type: String, default: null },
  },
  data() {
    return {};
  },
};
</script>

<style scoped lang="scss">
.card-wrap {
  width: 100%;
  padding: 0 40upx;
  box-sizing: border-box;
  .card-content {
    width: 100%;
    background: $uni-bg-color;
    border-radius: 16upx;
    padding: 30upx;
    box-sizing: border-box;
    .card-head {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $uni-text-color;
      letter-spacing: 0;
      text-align: center;
      line-height: 40upx;
      font-weight: 400;
      padding: 15upx 0;
      .head-value {
        & :first-child {
          line-height: 40upx;
        }
        .tips {
          text-align: left;
          color: $uni-text-color-grey;
          letter-spacing: 0;
          line-height: 28upx;
          font-weight: 400;
        }
      }
    }
  }
}
</style>
