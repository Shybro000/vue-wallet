<template>
  <view class="page-wrap">
    <common-statusbar></common-statusbar>
    <custom-navbar title="充值" :isGoBack="false" :isNotice="true">
    </custom-navbar>

    <view class="coins-wrap">
      <view class="title fz17">加密货币</view>
      <view class="coins-list" v-show="isLoading">
        <view class="coins-list-item my-skeleton" v-for="(child, i) in coinList" :key="i">
          <view class="item-name fz13">
            <view v-if="child.tip" class="item-tip fz12"></view>
          </view>
        </view>
      </view>
      <view class="coins-list" v-show="!isLoading">
        <view
          @click="handleNavToIng(child)"
          class="coins-list-item"
          v-for="(child, i) in coinList"
          :key="i"
        >
          <image class="item-icon" :src="child.icon"></image>
          <view class="item-name fz13">
            {{ child.currencyName }}
            <view v-if="child.tip" class="item-tip fz12">({{ child.tip }})</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { requestUserCoinList, requestAddCurrentCoin } from "../../../../../api/pocket.js";

export default {
  data() {
    return {
      coinList: [],
      isLoading: false,
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    filterList() {
      return this.coinList.filter((item) => item.display);
    },
  },
  onShow() {
    this.handleRequestCoinList();
  },

  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleRequestCoinList() {
      this.isLoading = true;
      requestUserCoinList({ language: this.userInfo.language, userId: this.userInfo.id }).then(
        (res) => {
          console.log(res);
          const { code, data } = res;
          if (code != 200) return;
          this.isLoading = false;
          this.coinList = data;
          this.$store.commit("pocket/SET_COIN_LIST", data);
        }
      );
    },
    handleNavToIng(coin) {
      this.$store.commit("pocket/SET_CURRENT_COIN", coin);
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/chargeCoin/chargeIng/chargeIng",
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
  padding-bottom: 70upx;


  .coins-wrap {
    margin-top: 30upx;
    padding: 0 30upx;
    box-sizing: border-box;
    .title {
      box-sizing: border-box;
      width: 100%;
      background-color: $uni-bg-color;
      padding: 20upx;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 20upx;
      margin-bottom: 30upx;
    }
    .coins-list {
      border-radius: 40upx;
      display: flex;
      //   flex-direction: column;
      flex-wrap: wrap;
      padding-bottom: 40upx;
      justify-content: space-between;
      .coins-list-item {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 20upx;
        background-color: $uni-bg-color;
        min-height: 180upx;
        width: 48%;
        margin-bottom: 30upx;
        box-shadow: 4upx 4upx 12upx 0 rgba(0, 0, 0, 0.1);
        .item-icon {
          width: 80upx;
          height: 80upx;
          margin-left: 40upx;
          margin-right: 30upx;
        }
        .item-name {
          font-weight: bold;
          flex: 1;
          .item-tip {
            font-weight: 500;
            color: rgb(153, 153, 153);
          }
        }
      }
    }
  }
}
</style>
