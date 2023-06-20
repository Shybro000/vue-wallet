<template>
  <view v-show="visible" class="loading-wrap">
    <image src="../../static/img/common/loading.png"></image>
  </view>
</template>

<script>
export default {
  data() {
    return {
      visible: true,
    };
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
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.6);
  top: 0;
  image {
    width: 40upx;
    height: 40upx;
    animation: infiniteRotate 1s linear 0s infinite;
  }
}
</style>
