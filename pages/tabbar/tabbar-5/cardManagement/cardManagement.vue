<template>
  <view class="page-wrap">
    <custom-navbar title="卡券中心">
      <template v-slot:rightTemp>
        <view @click="handleOpenCurrency" class="nav-img">
          <image :src="currencyCoin.icon"></image>
        </view>
      </template>
    </custom-navbar>
    <view class="tab-wrap">
      <view
        @click="handleSetTab(i)"
        class="tab-item fz14"
        :class="tabIndex == i ? 'active' : null"
        v-for="(child, i) in tabList"
        :key="i"
        >{{ child }}</view
      >
    </view>
    <view class="content-wrap">
      <view class="card">
        <view class="card-l">
          <view class="card-l-t fz13">{{ tabIndex == 0 ? "优惠总金额" : "抵用券总价" }}</view>
          <view class="card-l-n fw fz24">0</view>
        </view>
        <view class="card-r">
          <image v-show="tabIndex == 0" src="../../../../static/img/common/coin.png"></image>
          <image v-show="tabIndex == 1" src="../../../../static/img/common/cert.png"></image>
        </view>
      </view>
      <view class="card-b">
        <view class="card-b-item">
          <view class="card-b-item-t fz12">即将到期</view>
          <view class="card-b-item-n fz16">0{{ tabIndex == 1 ? "张" : "" }}</view>
        </view>
        <view class="card-b-item">
          <view class="card-b-item-t fz12">已省下</view>
          <view class="card-b-item-n fz16">0</view>
        </view>
        <view class="card-b-item">
          <view class="card-b-item-t fz12">已过期</view>
          <view class="card-b-item-n fz16">0{{ tabIndex == 1 ? "张" : "" }}</view>
        </view>
      </view>
    </view>
    <common-popup size="lg" :show.sync="currencyShow" title="筛选币种">
      <view class="currency-wrap">
        <view
          @click="handleSetCurrency(child, i)"
          class="currency-item fz15"
          v-for="(child, i) in coinList"
          :key="i"
          :class="currentCurrencyIndex == i ? 'active' : ''"
        >
          <image class="currency-icon" :src="child.icon"></image>
          {{ child.currencyName }}
        </view>
      </view>
    </common-popup>
  </view>
</template>

<script>
export default {
  data() {
    return {
      currencyShow: false,
      currentCurrencyIndex: 0,
      currencyCoin: {},
      tabList: ["优惠金", "抵用券"],
      tabIndex: 0,
    };
  },
  methods: {
    handleOpenCurrency() {
      this.currencyShow = true;
    },
    handleSetCurrency(child, index) {
      this.currentCurrencyIndex = index;
      this.currencyCoin = this.coinList[index];
      this.currencyShow = false;
    },
    handleSetTab(index) {
      this.tabIndex = index;
    },
  },
  computed: {
    coinList() {
      this.currencyCoin = this.$store.state.pocket.coinList[0];
      return this.$store.state.pocket.coinList.filter((item) => item.display);
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  .nav-img {
    width: 55upx;
    height: 55upx;
    background-color: rgba(238, 238, 238, 1);
    border-radius: 50upx;
    display: flex;
    align-items: center;
    justify-content: center;
    image {
      width: 40upx;
      height: 40upx;
    }
  }
  .currency-wrap {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 40upx;
    overflow: scroll;
    .currency-item {
      display: flex;
      align-items: center;
      margin: 0 48upx 20upx 48upx;
      padding: 32upx 20upx;
      border-radius: 24upx;
      box-shadow: rgba(0, 0, 0, 0.1) 0upx 4upx 8upx;
      transition: linear all 0.1s;
      .currency-icon {
        width: 56upx;
        height: 56upx;
        margin-right: 20upx;
      }
      .currency-tip {
        color: rgb(153, 153, 153);
        margin-left: 10upx;
      }
      &.active {
        background-color: $uni-color-primary;
        color: white;
        .currency-tip {
          color: white;
          margin-left: 10upx;
        }
      }
      .lang-con {
        height: 56upx;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
  .tab-wrap {
    display: flex;
    align-items: center;
    padding: 0 10upx;
    background-color: $uni-bg-color;
    height: 100upx;
    .tab-item {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 20upx;
      flex: 1;
      white-space: nowrap;
      height: 72upx;
      background-color: rgb(238, 238, 238);
      margin: 0 10upx;
      transition: linear all 0.1s;

      &.active {
        background-color: $uni-color-primary;
        color: white;
      }
    }
  }
  .content-wrap {
    display: flex;
    flex-direction: column;
    padding: 20upx;
    padding-bottom: 40upx;
    background-color: white;
    border-bottom-left-radius: 40upx;
    border-bottom-right-radius: 40upx;
    .card {
      border-radius: 24upx;
      box-shadow: 4upx 4upx 12upx 0 rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      justify-content: space-between;
      .card-l {
        padding: 40upx;
        .card-l-t {
          background-color: rgb(245, 245, 245);
          border-radius: 44upx;
          padding: 10upx 20upx;
        }
        .card-l-n {
          line-height: 64upx;
          margin-top: 8upx;
          height: 64upx;
          color: $uni-color-primary;
        }
      }
      .card-r {
        image {
          width: 280upx;
          height: 196upx;
        }
      }
    }
    .card-b {
      display: flex;
      align-items: center;
      width: 100%;
      justify-content: space-between;
      margin-top: 40upx;
      .card-b-item {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        .card-b-item-t {
          margin-bottom: 20upx;
        }
      }
    }
  }
}
</style>
