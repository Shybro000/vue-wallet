<template>
  <uni-popup :duration="duration" ref="popup" type="bottom" @change="changeShow">
    <view class="page-wrap">
      <view class="mask" @click="closePopup"></view>
      <transition name="slide">
        <view class="page-content" :class="size == 'lg' ? 'lg' : size == 'sm' ? 'sm' : 'ls'">
          <view v-if="line" class="head-line"></view>
          <view class="head" v-if="title">
            <!-- <view @click="closePopup" class="head-item handler fz15">取消</view> -->
            <view class="head-item title fz17">{{ title }}</view>
          </view>
          <slot></slot>
        </view>
      </transition>
    </view>
  </uni-popup>
</template>

<script>
export default {
  props: {
    show: { type: Boolean, default: false },
    line: { type: Boolean, default: true },
    title: String,
    size: { type: String, default: "lg" },
    duration: { type: Number, default: 200 },
  },
  data() {
    return {};
  },
  methods: {
    closePopup() {
      this.$refs.popup.close();
      this.$emit("update:show", false);
    },
    changeShow(e) {
      const { show } = e;
      if (!show) {
        this.$emit("update:show", false);
      }
    },
  },
  watch: {
    show: {
      handler: function (newNum, oldNum) {
        if (!this.$refs.popup) return;
        if (newNum) {
          this.$refs.popup.open();
        } else {
          this.$refs.popup.close();
        }
      },
      immediate: true,
      deep: true,
    },
  },
};
</script>

<style scoped lang="scss">
@keyframes move {
  0% {
    transform: translateY(1000upx);
  }

  100% {
    transform: translateY(0upx);
  }
}
// @keyframes opacity {
//   0% {
//     opacity: 0;
//   }

//   100% {
//     opacity: 1;
//   }
// }
// .fade-enter-active,
// .fade-leave-active {
//   transition: opacity 0.5s ease;
// }
// .fade-enter,
// .fade-leave-to {
//   opacity: 0;
// }
.slide-enter-active {
  animation: move 0.1s linear;
}
.slide-leave {
  animation: move 0.1s linear reverse;
}
.page-wrap {
  width: 100%;
  min-height: initial;
  display: flex;
  justify-content: flex-end;
  flex-direction: column;
  background: inherit;
  .page-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: white;
    width: 100%;
    z-index: 1000;
    border-top-left-radius: 60upx;
    border-top-right-radius: 60upx;
    padding-top: 30upx;
    box-shadow: rgba(0, 0, 0, 0.3) 0px -4upx 32upx;
    overflow: hidden;
    padding-bottom: 50upx;
    &.lg {
      max-height: 80vh;

    }
    &.sm {
      min-height: 50vh;
      max-height: 85%;
    }
    &.ls {
      // min-height: 30vh;
      max-height: 85%;
    }
    .head-line {
      height: 8upx;
      background-color: rgba(0, 0, 0, 0.2);
      width: 100upx;
      border-radius: 5upx;
    }
    .head {
      height: 116upx;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(51, 51, 51, 1);
      width: 100%;
      .head-item {
        width: 33.3333%;
      }
      .handler {
        padding-left: 30upx;
        box-sizing: border-box;
      }
      .title {
        text-align: center;
      }
    }
  }
}
</style>
