<template>
  <view v-if="show" class="my-skeleton">
    <view v-show="isDefault" class="List-Item" v-for="(item, index) in new Array(3)" :key="index">
      <view class="content">
        <view class="left"></view>
        <view class="title"></view>
      </view>
      <view class="right"></view>
    </view>
    <slot></slot>
  </view>
</template>

<script>
export default {
  props: { show: Boolean, isDefault: Boolean },
  data() {
    return {};
  },
};
</script>

<style scoped lang="scss">
.my-skeleton {
  .List-Item {
    width: auto;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    overflow: hidden;
    padding: 36upx 30upx;
    .content {
      width: 40%;
      height: 60upx;
      display: flex;
      justify-content: space-between;
      animation: mybgcolor 2s linear 0s infinite normal;
      align-items: center;
    }
    view {
      border-radius: 8upx;
      border-bottom: 2upx solid rgb(229, 231, 235);
      box-shadow: unset;
      border: #c0c0c0;
      background-image: unset;
      animation: mybgcolor 2s linear 0s infinite normal;
    }
    .right {
      height: 40upx;
      width: 120upx;
    }
   
    @keyframes mybgcolor {
      0% {
        background-color: $uni-bg-color;
      }
      50% {
        background-color: rgba(0, 0, 0, 0.2);
      }
      100% {
        background-color: $uni-bg-color;
      }
    }
  }
}
</style>
