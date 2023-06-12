<template>
  <transition name="slide" mode="out-in">
    <view v-show="show" class="page-content">
      <slot></slot>
    </view>
  </transition>
</template>

<script>
export default {
  props: {
    show: { type: Boolean, default: false },
    duration: { type: Number, default: 200 },
  },
  data() {
    return {};
  },
  methods: {},
};
</script>

<style scoped lang="scss">
@keyframes move {
  0% {
    transform: translateY(300upx);
  }

  100% {
    transform: translateY(0upx);
  }
}

.slide-enter-active {
  animation: move 0.25s linear;
}
.slide-leave-active {
  animation: move 0.2s linear reverse;
}

.page-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: $uni-bg-color;
  width: 100%;
  z-index: 1000;
  border-top-left-radius: 10upx;
  border-top-right-radius: 10upx;
  box-shadow: rgba(0, 0, 0, 0.1) 0 -2upx 22upx;
  position: fixed;
  bottom: 0;
}
</style>
