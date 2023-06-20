<template>
  <view class="navbar-wrap">
    <view class="nabbar"></view>
    <view class="nabbar-bar">
      <!-- //手机状态栏 -->
      <view class="status-bar"></view>
      <!-- //导航栏 -->
      <view class="nabbar-box">
        <view :class="['cent-box', isCenter ? 'width-Fix' : '']">
          <slot name="leftTemp"></slot>
          <view @click="onGoBack" v-if="isLeft" class="nav-img">
            <image
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0iY3Vyc29yLXBvaW50ZXIiPjxwYXRoIGQ9Ik05Ljk1IDMuMjU1TDguNjQzIDIgMCAxMWw4LjY0MyA5IDEuMzA3LTEuMjU2TDIuNTEzIDExeiIgZmlsbD0iIzMzMyIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+"
            ></image>
          </view>
        </view>
        <view :class="['cent-box', isCenter ? 'cent-box-search' : '']">
          <slot name="centerTemp"></slot>
          <text class="title" v-if="!isCenter">{{ title }}</text>
        </view>
        <view :class="['cent-box', isCenter ? 'width-Fix' : '']">
          <slot name="rightTemp"></slot>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "Nabbar",
  props: {
    title: "",
    isLeft: { type: Boolean, default: true },
    isCenter: { type: Boolean, default: false },
    isRight: { type: Boolean, default: false },
  },
  data() {
    return {
      statusBarHeight: 0,
      barWidth: null,
    };
  },
  created() {
    //获取手机系统的信息（在这主要是获取状态栏和胶囊的高度）
    let { statusBarHeight, system } = uni.getSystemInfoSync();
    // #ifdef APP-PLUS
    this.statusBarHeight = statusBarHeight / 2;
    // #endif
    // #ifdef H5
    this.statusBarHeight = statusBarHeight;
    // #endif
    // this.barHeight = statusBarHeight + (system.indexOf("iOS") > -1 ? 44 : 48);
  },
  methods: {
    onGoBack() {
      uni.navigateBack();
    },
  },
};
</script>

<style scoped lang="scss">
.navbar-wrap {
  flex-direction: row;
  .nabbar {
    width: 100%;
    overflow: hidden;
    height: calc(var(--status-bar-height) + 88upx);
  }
  .nabbar-bar {
    width: 100%;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    background-color: #ffffff;
    height: var(--status-bar-height);
    z-index: 999;
    min-height: 88upx;
  }
  .status-bar {
    height: var(--status-bar-height);
    width: 100%;
  }

  .nabbar-box {
    background-color: $uni-bg-color;
    width: 100%;
    height: 88upx;
    padding: 0 32upx;
    box-sizing: border-box;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: space-between;
    white-space: nowrap;
    flex-direction: row;
    .cent-box {
      width: 33.333%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: row;
      .left-icon {
        font-size: 36upx;
        color: #000;
        // position: absolute;
        // left: 10upx;
        line-height: 1;
        font-weight: 600;
      }
      .title {
        font-size: 32upx;
        font-family: PingFang SC;
        font-weight: 500;
        color: #313139;
        line-height: 1;
      }
      .notice-icon {
        position: absolute;
        right: 20upx;
        width: 36upx;
        height: 38upx;
      }
    }
    .width-Fix {
      width: fit-content;
    }
    .cent-box-search {
      width: 80%;
    }
    .cent-box:first-of-type {
      justify-content: flex-start;
    }
    .cent-box:last-of-type {
      justify-content: flex-end;
    }
  }
}
</style>
