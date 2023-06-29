<template>
  <view v-show="show" class="loading-wrap">
    <image src="../../static/img/common/loading.png"></image>
  </view>
</template>

<script>
export default {
  props: {
    show: { type: Boolean, default: false },
  },
  data() {
    return {};
  },
};
</script>

<style scoped lang="scss">
@keyframes infiniteRotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.loading-wrap {
  position: fixed;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.8);
  top: 0;
  image {
    width: 40upx;
    height: 40upx;
    animation: infiniteRotate 1s linear 0s infinite;
  }
}
</style>
