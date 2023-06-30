<template>
  <view class="page-wrap">
    <custom-navbar :transparent="false" titleBack title="My Wallet">
      <template slot="rightTemp">
        <image class="navIcon" src="../../../../static/img/pocket/refresh.png"></image>
      </template>
    </custom-navbar>
    <view class="top-wrap">
      <view class="top-wrap-charts-warp">
        <view class="title fz14">
          <view>My Wallet</view>
          <image
            @click="eyeShow = !eyeShow"
            :src="
              eyeShow
                ? '../../../../static/img/common/eyeon.png'
                : '../../../../static/img/common/eyeoff.png'
            "
          ></image>
        </view>
        <view class="top-wrap-charts-warp-container">
          <view class="charts">
            <view class="innerRing fz12">
              <image :src="coinList[0].icon"></image>
              100%
            </view>
            <view id="charts" class="chartHolder">
              <qiun-data-charts
                :tooltipShow="false"
                :opts="opts"
                :loadingType="0"
                type="ring"
                :chartData="chartData"
            /></view>
          </view>
          <view class="tips-wrap" v-if="coinList.length > 0">
            <view class="tips-item">
              <view class="tips-top">
                <image :src="coinList[0].icon"></image>
                <view class="tips-top-title fz12">{{ coinList[0].currencyName }}</view>
                <view v-if="coinList[0].currencyCode" class="tips-top-tip fz12"
                  >({{ coinList[0].currencyCode }})</view
                >
              </view>
              <view class="tips-bottom fz14">{{ eyeShow ? coinList[0].amount : "***" }}</view>
            </view>
            <view class="tips-item">
              <view class="tips-top">
                <image
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAKKADAAQAAAABAAAAKAAAAAB65masAAADLUlEQVRYCdWZP0wUQRTGv7kzUQwaKi+hU2hMCIU2xkIlFAoNajB2mlgarbTWaK2dsdNESzQSGtEKbYwNmhhKsRM9K4JGLQ7X75vbPY+93dudnePufORYbnbee7958/9hUFCC5xhBgBkYHKaJ4aaPLK41PgGWWWfBTGNVL1zFuCgEL7EPm7hCsDPUG3PRZd0Vgs6jjHvmJL7l1c0FGCxhEL9xjWDX+RnMazyxnsEPgt7BLtw1E/w7QzIBg0WcxR/cp51Khi3X11WUcNlM4Vk7xVLayyCAIdxNRuwp63QaTm4rsi0f8pXGkfgieIMBrOMRDZxLU+xoucETDOGiOYpfcbstEbStWcfjrsGJSIFgQJIi2QKIF7hBhdl4S7b9uyDlOyZbuthOCI25NmMipt/Zr8Z6nm2eOA1Au5T8xEd63I4J4dKQKnZjNFqC/nWx1rnew6khFbvmhk2yEQx3iFUG2G8RDo16P7SYlzGiHacewRquesMN7AcmvwLTAVDe48eoQGlLpURdfNrL4t5DwMQnYGc4fCc/Ayrzkfp+z92ifirR5CgmAjnyCtgRi1rtO/D2BLDxrphdaRmMlti1M4UtpMHJoIAF7hNJspVIqfOcu7SDi6z5QpJNY1CHTTfJAxdZ9IMcdgd0gfOHLAA4/qB1QkQg7Z6K5PjDdjWS3hEw4E+/Ctk0Sb448X24BNQyT+qtJrXsSNdFyKYxqBtYftl4z/XtmBtk8TVxzR1QTXGBLA4nTwTUvbWIWMjjjCS7Lk384HTSXtYYXEizn1mubUzbWRKkL5yck60U3vhXMmHSKqRB+u7DvOiLTWNQpPNp/nOVC/L1wXrVTV7Mlg74HRJkKWT6Pw6sNleidES/CFmi/E29iwXGXAl/V/uAsRqyWJQGoL1FMVfCvu/d1iffytc0JZUagMK191GDWz2LIn0334ktUxzGph8WMce2dDe7oPzMFM6bWA9uiaAlVoUhXGBXK6vVHZEvJY9icHJul5kkChvJep5GKbjUekm6ucsEpCF1CreT4GQn07HN1/QwgZkJqFb0dQpYgJHYFImyEIAu+mNRec7n9iXRkwC69W+IvwVuGBARqAHRAAAAAElFTkSuQmCC"
                ></image>
                <view class="tips-top-title fz12">Total Bet Credits</view>
                <view class="tips-top-tip fz12"></view>
              </view>
              <view class="tips-bottom fz14">{{ eyeShow ? 0 : "***" }} </view>
            </view>
          </view></view
        >
      </view>
      <view class="top-wrap-btn-wrap">
        <view @click="handleGoCharge" class="top-wrap-btn">
          <image src="../../../../static/img/mine/Deposit.png"></image>
          <view class="top-wrap-btn-text fz10">Deposit</view>
        </view>
        <view @click="handleGoCharge" class="top-wrap-btn">
          <image src="../../../../static/img/mine/Deposit.png"></image>
          <view class="top-wrap-btn-text fz10">Deposit</view>
        </view>
        <view class="top-wrap-btn">
          <image src="../../../../static/img/pocket/Address.png"></image>
          <view class="top-wrap-btn-text fz10">Address</view>
        </view>
        <view class="top-wrap-btn">
          <image src="../../../../static/img/mine/exchange.png"> </image>
          <view class="top-wrap-btn-text fz10">Exchange</view>
        </view>
      </view>
    </view>
    <view class="bottom-wrap">
      <view class="bottom-controll">
        <view class="text fz12">My Currency</view>
        <view @click="handleGoEdit" class="btn">
          <image src="../../../../static/img/pocket/editP.png"></image>
        </view>
      </view>
      <view class="coins-wrap">
        <transition-group>
          <view class="coins-item" v-for="(child, i) in filterList" :key="child.currencyName">
            <view class="coins-item-content">
              <view class="coins-item-content-l">
                <view class="icon_wrap">
                  <image :src="child.icon"></image>
                </view>
                <view class="coins-item-content-l-tip">
                  <view class="tip-top fz14">
                    {{ child.currencyName }}
                    <view v-if="child.currencyCode" class="tip-top-tips fz12"
                      >({{ child.currencyCode }})
                    </view>
                  </view>
                  <view class="tip-bottom fz14">{{ eyeShow ? child.amount : "***" }}</view>
                </view>
              </view>
              <view class="coins-item-content-r">
                <view @click="handleModalShow(i, child)" class="switch-mask"></view>
                <switch :checked="child.active" style="transform: scale(0.6)" />
              </view>
            </view>
          </view>
        </transition-group>
        <view @click="handleGoAdd" class="add-btn fz17">Add Currency</view>
      </view>
    </view>
    <common-modal title="启用货币" :show.sync="modalShow">
      <template v-slot:body>
        <view class="modal-body-text fz17"
          >{{ holderCoin.currencyName
          }}<view class="modal-body-tip">{{
            holderCoin.currencyCode ? `(${holderCoin.currencyCode})` : ""
          }}</view></view
        >
      </template>
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <view @click="handleSetCoin" class="modal-footer-btn fz17">确定</view>
          <view @click="modalShow = false" class="modal-footer-btn op fz17">取消</view>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestUserCoinList, requestUserCurrentCoin } from "../../../../api/pocket.js";
export default {
  data() {
    return {
      eyeShow: true,
      chartData: {},
      opts: {
        background: "rgba(5,5,255,0.5)",
        tooltip: { showBox: false },
        rotate: false,
        rotateLock: false,
        color: [
          "#1890FF",
          "#91CB74",
          "#FAC858",
          "#EE6666",
          "#73C0DE",
          "#3CA272",
          "#FC8452",
          "#9A60B4",
          "#ea7ccc",
        ],
        padding: [0, 0, 0, 0],
        dataLabel: false,
        enableScroll: false,
        legend: {
          show: false,
          position: "top",
          lineHeight: 35,
        },
        title: { show: false, name: "", fontSize: 15, color: "#666666" },
        subtitle: {
          show: false,
          name: "",
          fontSize: 25,
          color: "#7cb5ec",
        },
        extra: {
          ring: {
            ringWidth: 10,
            activeOpacity: 0,
            activeRadius: 0,
            offsetAngle: 0,
            labelWidth: 0,
            border: true,
            borderWidth: 1,
            borderColor: "#FFFFFF",
          },
        },
      },
      modalShow: false,
      holderCoin: {},
      coinList: [{ icon: null }],
      isLoading: false,
    };
  },
  mounted() {
    // this.getServerData();
    // this.handleInitCoin();
  },
  onShow() {
    this.handleRequestCoinList();
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    filterList() {
      return this.coinList.filter((item) => item.display);
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleRequestCoinList() {
      requestUserCoinList({ language: this.userInfo.language, userId: this.userInfo.id }).then(
        (res) => {
          const { code, data } = res;
          if (code != 200) return;
          this.coinList = data;
          const filterArray = data.filter((item) => item.amount != "0");

          this.handlerSetChart(filterArray);
          this.$store.commit("pocket/SET_COIN_LIST", data);
        }
      );
    },
    handlerSetChart(payload) {
      payload.map((item) => {
        item.name = item.currencyName;
        item.value = Number(item.amount);
        item.labelShow = false;
      });
      let res = {
        series: [
          {
            data: payload,
          },
        ],
      };
      this.chartData = JSON.parse(JSON.stringify(res));
    },
    handleModalShow(index, payload) {
      if (index == 0) return;
      this.holderCoin = this.coinList[index];
      this.modalShow = true;
    },
    handleSetCoin() {
      this.isLoading = true;
      requestUserCurrentCoin({ currency: this.holderCoin.currencyCode }).then((res) => {
        this.isLoading = false;
        this.modalShow = false;
        const { code } = res;
        if (code != 200) return;
        this.handleRequestCoinList();
      });
    },
    handleGoAdd() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/addCoin/addCoin",
      });
    },
    handleGoEdit() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/editCoin/editCoin",
      });
    },
    handleGoCharge() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/chargeCoin/chargeCoin",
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
  .navIcon {
    width: 56upx;
    height: 56upx;
  }
  .hold {
    height: 400upx;
    width: 100%;
  }

  .top-wrap {
    display: flex;
    flex-direction: column;
    background-color: $uni-bg-color;
    width: 100%;
    padding-bottom: 28upx;
    border-bottom-left-radius: 30upx;
    border-bottom-right-radius: 30upx;
    padding-top: 32upx;
    .top-wrap-charts-warp {
      width: 670upx;
      height: 352upx;
      display: flex;
      padding: 32upx;
      box-sizing: border-box;
      margin: 0 40upx;
      // align-items: center;
      background-image: url("../../../../static/img/pocket/wallet_bg.png");
      background-size: cover;
      border-radius: 16upx;
      background-position: center;
      margin: 0 auto;
      flex-direction: column;
      .title {
        display: flex;
        align-items: center;
        image {
          margin-left: 20upx;
          width: 40upx;
          height: 40upx;
        }
      }
      .top-wrap-charts-warp-container {
        margin-top: 40upx;
        display: flex;
        justify-content: space-between;
        .charts {
          margin-left: 33upx;
          width: 190upx;
          height: 190upx;
          background-color: white;
          border-radius: 190upx;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1upx solid #eaeaea;
          position: relative;
          .innerRing {
            bottom: 0;
            position: absolute;
            width: 122upx;
            height: 40upx;
            background-color: white;
            border: 1upx solid #eaeaea;
            border-radius: 22upx;
            z-index: 1;
            display: flex;
            align-items: center;
            padding: 6upx;
            box-sizing: border-box;
            image {
              width: 28upx;
              height: 28upx;
              margin-right: 7upx;
            }
          }
          .chartHolder {
            width: 162upx;
            height: 162upx;
          }
        }
        .tips-wrap {
          display: flex;
          flex-direction: column;
          // margin-left: 115upx;
          justify-content: space-around;
          .tips-item {
            display: flex;
            flex-direction: column;
            .tips-top {
              display: flex;
              align-items: center;
              image {
                width: 32upx;
                height: 32upx;
              }
              .tips-top-title {
                color: $uni-text-color-grey;

                margin-left: 12upx;
              }
              .tips-top-tip {
                color: $uni-text-color-grey;
                margin-left: 12upx;
              }
            }
            .tips-bottom {
              margin-top: 10upx;
              padding-left: 50upx;
            }
          }
          .tips-item:last-of-type {
            margin-top: 8upx;
          }
        }
      }
    }
    .top-wrap-btn-wrap {
      display: flex;
      align-items: center;
      justify-content: space-around;
      margin-top: 32upx;
      .top-wrap-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        image {
          background-color: #f7f7f7;
          border-radius: 78upx;
          width: 78upx;
          height: 78upx;
          margin-bottom: 15upx;
        }
      }
    }
  }
  .bottom-wrap {
    display: flex;
    border-radius: 30upx;
    background-color: $uni-bg-color;
    // margin: 20upx;
    padding: 23upx 40upx;
    margin-top: 34upx;
    flex-direction: column;
    .bottom-controll {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 90upx;
      justify-content: space-between;
      box-sizing: border-box;
      .text {
        font-weight: bolder;
      }
      .btn {
        height: 100%;
        padding: 0 20upx;
        padding-right: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        image {
          width: 56upx;
          height: 56upx;
        }
      }
    }
    .coins-wrap {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding-bottom: 60upx;
      .coins-item {
        position: relative;
        height: 122upx;
        display: flex;
        align-items: center;
        width: 100%;
        .coins-item-content {
          width: 100%;
          display: flex;
          justify-content: space-between;

          box-sizing: border-box;
          .coins-item-content-l {
            display: flex;
            align-items: center;
            .icon_wrap {
              width: 48upx;
              height: 48upx;
              border-radius: 8upx;
              background-color: #f7f7f7;
              display: flex;
              align-items: center;
              justify-content: center;
              image {
                width: 36upx;
                height: 36upx;
              }
            }

            .coins-item-content-l-tip {
              margin-left: 20upx;
              display: flex;
              flex-direction: column;
              .tip-top {
                display: flex;
                align-items: center;
                .tip-top-tips {
                  margin-left: 8upx;
                  color: rgba(153, 153, 153, 1);
                }
              }
              .tip-bottom {
                margin-top: 6upx;
              }
            }
          }
          .coins-item-content-r {
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            .switch-mask {
              width: 100%;
              height: 100%;
              position: absolute;
              left: 0;
              top: 0;
              z-index: 99;
            }
          }
        }
      }
      .add-btn {
        background-color: #4c9eea;
        color: white;
        text-align: center;
        border-radius: 20upx;
        padding: 20upx 0;
        width: 95%;
        margin: 0 auto;
        margin-top: 50upx;
      }
    }
  }
}
.v-move {
  transition: all 0.3s ease;
}
</style>
