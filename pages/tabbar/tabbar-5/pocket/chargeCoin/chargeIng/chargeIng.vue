<template>
  <view class="page-wrap">
    <common-statusbar></common-statusbar>
    <custom-navbar title="充值进行中" :isGoBack="false" :isNotice="true">

    </custom-navbar>
    <view class="coins-wrap">
      <view class="title fz14 fw">打开并登录交易网站，复制充值讯息，完成转账</view>
      <view class="charge-wrap">
        <image class="coin_icon" :src="currentCoin.icon"></image>
        <view class="coin_name fz18 fw">{{ currentCoin.currencyCode }}</view>
        <view class="coin_code"></view>
        <view class="coin_tip fz13"
          >{{ currentCoin.currencyCode }},若币种类型错误，则款项无法找回</view
        >
        <view class="coin_low fz16">最低存款：0.01</view>
        <view class="coin_qrcode">
          <!-- <custom-skeleton :show="isLoading"> -->
          <view v-if="isLoading" class="hold my-skeleton"></view>
          <!-- </custom-skeleton> -->
          <uqrcode
            h5SaveIsDownload
            ref="uqrcode"
            h5DownloadName="address"
            canvas-id="qrcode"
            value="wfaklfjwiqlkdjadsd220"
            size="128"
            v-show="!isLoading"
          >
            <template v-slot:loading>
              <custom-skeleton>
                <view style=""></view>
              </custom-skeleton>
            </template>
          </uqrcode>
          <view @click="handleSaveQrcode" class="btn fz14">保存图片</view>
        </view>
        <view class="charge_title fz18 fw">充值地址</view>
        <view class="coin_address">
          <view class="address fz13 my-skeleton" v-show="isLoading"></view>
          <view class="address fz13" v-show="!isLoading"
            >0x7d7386b94dd9b82064f8da6c0aecf0155f94061d</view
          >
          <image class="btn" src="../../../../../../static/img/common/copy.png"></image>
        </view>

        <view class="tip_wrap">
          <view class="tip_title fw fz13">注意</view>
          <view class="tip_item fz13">
            <view class="tip_icon">
              <view class="icon"></view>
            </view>
            <view class="tip_text"> 请勿向上述地址支付任何非 ETH (ERC20) 资产，否则无法找回。</view>
          </view>
          <view class="tip_item fz13">
            <view class="tip_icon"> <view class="icon"></view></view>
            <view class="tip_text">
              您支付至上述地址后，需要整个网路节点的加密安全确认，请耐心等待</view
            >
          </view>
          <view class="tip_item fz13">
            <view class="tip_icon"> <view class="icon"></view></view>
            <view class="tip_text"> 每个地址仅可充值一次，如需再次充值请重新索取。</view>
          </view>
          <view class="tip_item fz13">
            <view class="tip_icon"> <view class="icon"></view></view>
            <view class="tip_text">
              地址有效期限为24小时，时效到期地址自动失效，切勿储存地址进行充值。</view
            >
          </view>
        </view>
      </view>
    </view>
    <view class="footer">
      <common-button @click="onClickLeft"> 返回 </common-button>
    </view>
  </view>
</template>

<script>
import customSkeleton from "../../../../../../component/custom-skeleton/custom-skeleton.vue";
export default {
  components: { customSkeleton },
  data() {
    return {
      isLoading: true,
    };
  },
  onShow() {},
  computed: {
    currentCoin() {
      console.log(this.$store.state.pocket.currentChargeCoin);
      return this.$store.state.pocket.currentChargeCoin;
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleSaveQrcode() {
      this.$refs.uqrcode.save({
        success: () => {
          uni.showToast({
            icon: "success",
            title: "保存成功",
          });
        },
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
  padding-bottom: 250upx;


  .coins-wrap {
    margin: 20upx;
    box-sizing: border-box;
    .title {
      box-sizing: border-box;
      width: 100%;
      background-color: $uni-bg-color;
      padding: 20upx;
      display: flex;
      align-items: center;
      // justify-content: center;
      border-radius: 20upx;
      margin-bottom: 20upx;
    }
    .charge-wrap {
      width: 100%;
      border-radius: 20upx;
      background-color: $uni-bg-color;
      padding: 30upx;
      display: flex;
      align-items: center;
      // justify-content: center;
      flex-direction: column;
      box-sizing: border-box;
      .coin_icon {
        width: 72upx;
        height: 72upx;
        margin-top: 30upx;
      }
      .coin_name {
        margin-top: 20upx;
      }
      .coin_tip {
        width: 100%;
        color: rgb(203, 2, 2);
        margin-top: 60upx;
      }
      .coin_low {
        margin-top: 20upx;
        width: 100%;
        color: rgb(51, 51, 51);
      }
      .coin_qrcode {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 40upx;
        justify-content: center;
        .btn {
          margin-top: 56upx;
          height: 60upx;
          // width: 125upx;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 60upx;
          border-radius: 20upx;
          box-shadow: 4upx 4upx 12upx 0 rgba(0, 0, 0, 0.1);
        }
        .hold {
          background-color: aqua;
          width: 256upx;
          height: 256upx;
        }
      }
      .charge_title {
        margin: 60upx 0;
      }
      .coin_address {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        .address {
          color: rgb(51, 51, 51);
          flex: 1;
          height: 24upx;
        }
        .btn {
          width: 40upx;
          height: 40upx;
        }
      }
      .tip_wrap {
        display: flex;
        flex-direction: column;
        margin-top: 40upx;
        .tip_item {
          display: flex;
          align-items: flex-start;
          margin-top: 20upx;
          .tip_icon {
            height: 40upx;
            display: flex;
            align-items: center;
            justify-content: center;
            .icon {
              width: 8upx;
              height: 8upx;
              background-color: rgb(102, 102, 102);
              border-radius: 20upx;
            }
          }
          .tip_text {
            color: rgb(102, 102, 102);
            padding-left: 30upx;
            line-height: 40upx;
          }
        }
      }
    }
  }
  .footer {
    width: 100%;
    // height: 260upx;
    border-radius: 60upx 60upx 0 0;
    padding: 32upx 24upx 0;
    box-sizing: border-box;
    background-color: $uni-bg-color;
    box-shadow: 0 0 20upx rgba(0, 0, 0, 0.1);
    position: fixed;
    bottom: 0;
  }
}
</style>
