<template>
  <view class="page-wrap">
    <custom-navbar title="Profile" :isGoBack="false" :isNotice="true"> </custom-navbar>
    <view class="top-wrap">
      <view class="top-l fz12">
        <view class="name fz14">{{ userInfo.loginName }}</view>
        <view class="title">last login</view>
        <view class="date">
          {{ $formatDataTime(userInfo.lastLoginTime) }}
        </view>
      </view>
      <view class="top-r"> </view>
    </view>
    <view class="bottom-wrap">
      <view class="bottom-card">
        <view class="card-title fz16">Banking Information</view>
        <view class="card-item" @click="handleNavToEdit">
          <view class="card-l">
            <image src="../../../../static/img/common/personal.png"></image>
          </view>
          <view class="card-r">
            <view class="text fz14">personal Information</view>
            <view class="handler">
              <view class="text fz12">Modify</view>
              <image src="../../../../static/img/mine/arrow-r.png"></image
            ></view>
          </view>
        </view>
        <view class="card-item" @click="handleNavToPassword">
          <view class="card-l">
            <image src="../../../../static/img/common/Password.png"></image>
          </view>
          <view class="card-r">
            <view class="text fz14">Login Password</view>
            <view class="handler">
              <view class="text fz12">Modify</view>
              <image src="../../../../static/img/mine/arrow-r.png"></image
            ></view>
          </view>
        </view>
      </view>
      <view class="bottom-card">
        <view class="card-title fz16">Security Verification</view>
        <view class="card-item" @click="handleNavToPhone">
          <view class="card-l">
            <image src="../../../../static/img/common/Phone.png"></image>
          </view>
          <view class="card-r">
            <view class="text fz14">Security Phone Number</view>
            <view class="handler">
              <view class="text fz12">Modify</view>
              <image src="../../../../static/img/mine/arrow-r.png"></image
            ></view>
          </view>
        </view>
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
    userInfo() {
      return this.$store.state.user.userInfo;
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleNavToEdit() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/mineInfoEdit",
      });
    },
    handleNavToPassword() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/setPassword/setPassword",
      });
    },
    handleNavToPhone() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/setPhone/setPhone",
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

  .top-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0 40upx;
    padding: 32upx;
    height: 208upx;
    background-color: $uni-bg-color;
    box-sizing: border-box;
    border-radius: 16upx;
    margin-top: 32upx;
    .top-l {
      color: $uni-text-color-grey;
      .name {
        line-height: 40upx;
        color: $uni-text-color;
      }
      .title {
        margin-top: 24upx;
        margin-bottom: 8upx;
        // line-height: 36upx;
      }
      .date {
        line-height: 36upx;
      }
    }
    .top-r {
      image {
        width: 60upx;
        height: 60upx;
      }
    }
  }
  .bottom-wrap {
    display: flex;
    flex-direction: column;
    margin: 0 40upx;
    .bottom-card {
      display: flex;
      flex-direction: column;
      border-radius: 16upx;
      background-color: $uni-bg-color;
      padding: 32upx;
      padding-bottom: 0;
      width: 100%;
      box-sizing: border-box;
      margin-top: 20upx;
      .card-title {
        margin-bottom: 20upx;
      }
      .card-item {
        display: flex;
        align-items: center;
        // justify-content: space-between;
        height: 98upx;
        box-sizing: border-box;
        width: 100%;
        .card-l {
          display: flex;
          align-items: center;
          margin-right: 16upx;
          image {
            width: 48upx;
            height: 48upx;
          }
        }
        .card-r {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex: 1;
          height: 100%;
          image {
            width: 24upx;
            height: 24upx;
            margin-left: 15upx;
          }
          .handler {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            color: $uni-text-color-grey;
          }
        }
      }
    }
  }
}
</style>
