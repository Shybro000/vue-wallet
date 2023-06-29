<template>
  <view class="content-item">
    <view @click="handleSelectItemI()" class="content-item-l" :class="isEdit ? 'active' : ''">
      <view class="checkbox-group">
        <image v-show="isChecked" class="icon" :src="checkedSrc"></image>
        <image v-show="!isChecked" class="icon" :src="notCheckSrc"></image>
      </view>
    </view>
    <view @click="handleGoDetailI()" class="content-item-r">
      <view class="content-item-top fz16">
        <view class="content-item-top-l">
          <view class="content-item-title fw">【{{ payload.title }}】</view>
          <view class="content-item-data fz12">
            {{ $formatDataTime(payload.publishTime) }}
          </view>
        </view>
        <view class="content-item-top-r" :class="payload.read ? null : 'active'">{{
          payload.read ? "已读" : "未读"
        }}</view>
      </view>
      <view class="content-item-bottom fz14"> 【{{ payload.title }}】 </view></view
    >
  </view>
</template>

<script>
const checkedImg = require("../../../../../static/img/checkbox/select.png");
const notCheckedImg = require("../../../../../static/img/checkbox/not_select.png");
export default {
  props: {
    payload: { type: Object, default: {} },
    index: { type: Number, default: 0 },
    isEdit: { type: Boolean, default: false },
    isChecked: { type: Boolean, default: false },
    handleSelectItem: { type: Function, default: null },
    handleGoDetail: { type: Function, default: null },
  },
  data() {
    return { checkedSrc: checkedImg, notCheckSrc: notCheckedImg };
  },
  methods: {
    handleSelectItemI() {
      this.handleSelectItem(this.index);
      //   console.log(this);
    },
    handleGoDetailI() {
      this.handleGoDetail(this.payload, this.index);
    },
  },
};
</script>

<style scoped lang="scss">
.content-item {
  border-radius: 20upx;
  display: flex;
  flex-shrink: 0;
  width: 100%;
  background-color: $uni-bg-color;
  overflow: hidden;
  .content-item-l {
    transition: linear width 0.25s;
    border-right: 2upx solid rgb(221, 221, 221);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 0;
    overflow: hidden;
    transform: translateX(-2upx);
    .checkbox-group {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      .icon {
        height: 36upx;
        width: 36upx;
      }
    }
    &.active {
      width: 60upx;
    }
  }
  .content-item-r {
    display: flex;
    flex-direction: column;
    flex: 1;
    .content-item-top {
      display: flex;
      padding: 30upx;
      align-items: flex-end;
      // width: 100%;
      padding-right: 0;
      justify-content: space-between;
      .content-item-top-l {
        .content-item-title {
          min-height: 30upx;
          background-color: $uni-bg-color;
        }
        .content-item-data {
          margin-top: 20upx;
          color: rgb(153, 153, 153);
          min-height: 20upx;
          min-width: 200upx;
          background-color: $uni-bg-color;
        }
      }
      .content-item-top-r {
        border-bottom-left-radius: 20upx;
        border-bottom-right-radius: 0;
        border-top-left-radius: 20upx;
        border-top-right-radius: 0;
        color: rgb(255, 255, 255);
        font-size: 24upx;
        line-height: 60upx;
        text-align: center;
        background-color: rgb(221, 221, 221);
        width: 80upx;
        height: 60upx;
        &.active {
          background-color: $uni-color-primary;
        }
      }
    }
    .content-item-bottom {
      box-orient: vertical;
      line-clamp: 2;
      color: rgb(51, 51, 51);
      display: -webkit-box;
      letter-spacing: 0;
      line-height: 48upx;
      min-height: 84upx;
      overflow: hidden;
      padding: 0 30upx;
      min-width: 70upx;
      // background-color: white;
    }
  }
}
.content-item:not(:first-child) {
  margin-top: 20upx;
}
</style>
