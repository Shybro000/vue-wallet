<template>
  <view
    @click="handleClick"
    class="button-wrap"
    :class="[`button-wrap-${type}`, { disabled: disabled }]"
  >
    <!-- <view v-show="!loading"> -->
    <slot></slot>

    <view v-show="loading" class="loading-wrap">
      <image src="../../static/img/common/loading_white.png"></image>
    </view>
  </view>
</template>
<script>
export default {
  props: {
    color: { type: String, default: "text" },
    type: { type: String, default: "primary" },
    color: { type: String, default: "text" },
    disabled: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
  },
  data() {
    return {};
  },
  methods: {
    handleClick(e) {
      if (this.disabled || this.loading) return;
      this.$emit("click", e);
    },
  },
};
</script>

<style lang="scss">
.button-wrap {
  width: 100%;
  height: 100upx;
  font-size: 32upx;
  text-align: center;
  line-height: 100upx;
  margin-bottom: 30upx;
  border-radius: 20upx;
  overflow: hidden;
  position: relative;
  transition: background-color 0.2s linear, border 0.2 s linear;
  &.disabled {
    background-color: rgb(221, 221, 221);
  }
  &:after {
    content: "";
    display: block;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    pointer-events: none;
    background-image: radial-gradient(
      circle,
      white 10%,
      rgba(0, 0, 0, 0) 10.01%
    );
    background-repeat: no-repeat;
    background-position: 50%;
    transform: scale(10);
    opacity: 0;
    transition: transform 0.5s, opacity 1s;
  }
  &:active:after {
    transform: scale(0);
    opacity: 0.7;
    transition: 0s;
  }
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
    top: 0;
    align-items: center;
    justify-content: center;
    background-color: $uni-color-primary;
    transition: linear all 0.2s;
    image {
      transition: linear all 0.2s;
      width: 60upx;
      height: 60upx;
      animation: infiniteRotate 1s linear 0s infinite;
    }
  }
}
.button-wrap-info {
  background-color: rgb(237, 241, 249);
  color: rgb(51, 51, 51);
}
.button-wrap-primary {
  background-color: $uni-color-primary;
  color: #fff;
}
.button-wrap-text {
  background-color: $uni-bg-color;
  border: 2upx solid $uni-border-color-grey;
  color: $uni-text-color-grey;
}
.button-wrap-default {
  background-color: $uni-bg-color;
  font-weight: 400;
  color: $uni-text-color;
  border-radius: 16upx;
}
</style>
