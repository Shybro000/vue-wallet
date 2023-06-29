<template>
  <view class="page-wrap">
    <custom-navbar
      :title="detail.type == 'PROMO' ? '优惠通知' : detail.type == 'NOTICE' ? '平台公告' : '收件箱'"
    >
    </custom-navbar>
    <view class="page-container">
      <view class="page-content">
        <view class="page-title fz18 fw">{{ detail.title }}</view>
        <view class="page-date fz12">{{ $formatDataTime(detail.publishTime) }}</view>
        <view class="page-tipTitle fz14">{{ detail.title }}</view>
        <rich-text class="page-rich fz14" :nodes="detail.content"></rich-text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {};
  },
  computed: {
    detail() {
      console.log(this.$store.state.app.messagePayload);
      return this.$store.state.app.messagePayload;
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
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

  .page-container {
    padding: 20upx;
    .page-content {
      background-color: rgb(255, 255, 255);
      border-radius: 20upx;
      color: rgb(51, 51, 51);
      min-height: calc(100vh - 876upx);
      padding: 40upx;
      box-sizing: border-box;
      .page-title {
        overflow-wrap: break-word;
      }
      .page-date {
        margin-top: 20upx;
        color: rgb(153, 153, 153);
        line-height: 32upx;
      }
      .page-tipTitle {
        margin-top: 40upx;
        line-height: 48upx;
        margin-bottom: 40upx;
      }
      .page-rich {
        letter-spacing: 0;
        line-height: 48upx;
        overflow-wrap: break-word;
        white-space: pre-wrap;
      }
    }
  }
}
</style>
