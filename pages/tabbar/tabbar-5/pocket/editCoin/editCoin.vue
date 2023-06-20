<template>
  <view v-loading="isLoading" class="page-wrap">
    <common-statusbar></common-statusbar>
    <custom-navbar title="我的货币" :isGoBack="false" :isNotice="true">
      <template v-slot:rightTemp>
        <view @click="onClickLeft" class="nav-img fz16">完成</view>
      </template>
    </custom-navbar>
    <view class="coins-wrap">
      <view class="coins-list">
       
        <draggable
          class="list-group"
          handle=".handle"
          key="key"
          @update="filterList"
          :animation="200"
          itemKey="key"
        >
          <transition-group>
            <view
              class="coins-list-item list-group-item"
              v-for="child in filterList"
              :key="child.currencyCode"
            >
              
              <view class="item-l"  :key="child.currencyCode">
                <view v-if="child.active || child.amount != 0" class="del"></view>
                <image
                  @click="handleDeleteCoin(child)"
                  v-else
                  class="del"
                  src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiPjxwYXRoIGQ9Ik01MTIuMDA2IDYzLjk5OEMyNjQuNTcgNjMuOTk4IDY0IDI2NC41NzEgNjQgNTExLjk4OGMwIDI0Ny40MzMgMjAwLjU2OSA0NDguMDE0IDQ0OC4wMDYgNDQ4LjAxNEM3NTkuNDMxIDk2MC4wMDIgOTYwIDc1OS40MjEgOTYwIDUxMS45ODhjMC0yNDcuNDE3LTIwMC41NjktNDQ3Ljk5LTQ0Ny45OTQtNDQ3Ljk5em0wIDg1NS4zMDNjLTIyNC45NTggMC00MDcuMjk3LTE4Mi4zNTktNDA3LjI5Ny00MDcuMzEzIDAtMjI0Ljk0NiAxODIuMzM5LTQwNy4yOTcgNDA3LjI5Ny00MDcuMjk3IDIyNC45NSAwIDQwNy4zMDEgMTgyLjM1IDQwNy4zMDEgNDA3LjI5NyAwIDIyNC45NTQtMTgyLjM1IDQwNy4zMTMtNDA3LjMgNDA3LjMxM3pNMzA4LjIyNCA1NTIuOTZoNDA3LjU1MnYtODEuOTJIMzA4LjIyNHY4MS45MnoiIGZpbGw9IiNiZmJmYmYiLz48L3N2Zz4="
                ></image>
                <image class="item-icon" :src="child.icon"></image>
                <view class="item-name fz12">
                  {{ child.currencyName }}
                  <view v-if="child.currencyCode" class="item-tip">({{ child.currencyCode }})</view>
                </view>
              </view>
              <view class="item-r handle" >
                <view v-if="child.amount != 0" class="balance fz13">{{ child.amount }}</view>
                <image
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0idmlzaWJsZSBtbC1bMTBweF0iPjxwYXRoIGQ9Ik0xOCAxNmExIDEgMCAwMTAgMkgyYTEgMSAwIDAxMC0yem0wLTdhMSAxIDAgMDEwIDJIMmExIDEgMCAwMTAtMnptMC03YTEgMSAwIDAxMCAySDJhMSAxIDAgMTEwLTJ6IiBmaWxsPSIjOTk5IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjwvcGF0aD48L3N2Zz4="
                ></image>
              </view>
            </view>
          </transition-group>
        </draggable>
      </view>
    </view>
  </view>
</template>

<script>
import { requestUserCoinList, requestDeleteCurrentCoin } from "../../../../../api/pocket.js";
import draggable from "vuedraggable";

export default {
  components: {
    draggable,
  },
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
    filterList: {
      get() {
        return [
          {
            active: true,
            display: true,
            currencyCode: "USDT_TRC20",
            currencyName: "USDT(TRC20)",
            amount: "1000",
            icon: "https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/USDT_TRC20.png",
            seq: 1,
            id: 1,
          },
          {
            active: false,
            display: true,
            currencyCode: "BTC",
            currencyName: "比特币",
            amount: "22.805",
            icon: "https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/BTC.png",
            seq: 2,
            id: 2,
          },
          {
            active: false,
            display: true,
            currencyCode: "ETH",
            currencyName: "以太坊",
            amount: "0.2",
            icon: "https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/ETH.png",
            seq: 3,
            id: 3,
          },
          {
            active: false,
            display: true,
            currencyCode: "LTC",
            currencyName: "莱特币",
            amount: "0",
            icon: "https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/LTC.png",
            seq: 4,
            id: 4,
          },
          {
            active: false,
            display: true,
            currencyCode: "DOGE",
            currencyName: "狗狗币",
            amount: "0",
            icon: "https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/BTC.png",
            seq: 5,
            id: 5,
          },
        ];
        // console.log(this.coinList.filter((item) => item.display));
        // return this.coinList.filter((item) => item.display);
      },
      set(value) {
        console.log(33);
        this.coinList = value;
      },
    },
  },
  onShow() {
    this.handleRequestCoinList();
  },
  methods: {
    onClickLeft() {
      console.log(this.filterList);
      // uni.navigateBack({
      //   delta: 1,
      // });
    },
    handleRequestCoinList() {
      requestUserCoinList({ language: this.userInfo.language, userId: this.userInfo.id }).then(
        (res) => {
          console.log(res);
          const { code, data } = res;
          if (code != 200) return;
          this.coinList = data;
          this.$store.commit("pocket/SET_COIN_LIST", data);
        }
      );
    },
    handleDeleteCoin(payload) {
      this.isLoading = true;
      console.log(payload);
      requestDeleteCurrentCoin({ userId: this.userInfo.id, currency: payload.currencyCode }).then(
        (res) => {
          console.log(res);
          const { code } = res;
          this.isLoading = false;
          if (code != 200) return;
          this.handleRequestCoinList();
        }
      );
    },
  },
};
</script>

<style lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding-bottom: 70upx;
  overflow: hidden;
  .coins-wrap {
    margin-top: 30upx;

    padding: 0 20upx;
    .coins-list {
      padding-top: 70upx;
      background-color: $uni-bg-color;
      border-radius: 40upx;
      display: flex;
      flex-direction: column;
      padding-bottom: 40upx;

      .coins-list-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-right: 60upx;
        padding-left: 40upx;
        margin-top: 80upx;
        .item-l {
          display: flex;
          align-items: center;
          .del {
            width: 40upx;
            height: 40upx;
            margin-right: 20upx;
          }
          .item-icon {
            height: 60upx;
            width: 60upx;
            margin-right: 16upx;
          }
          .item-name {
            display: flex;
            align-items: center;
            .item-tip {
              margin-left: 10upx;
              font-weight: 600;
              color: rgba(153, 153, 153, 1);
            }
          }
        }
        .item-r {
          display: flex;
          align-items: center;
          justify-content: center;
          .balance {
            margin-right: 20upx;
          }
          image {
            width: 40upx;
            height: 40upx;
          }
        }
      }
      .coins-list-item:first-of-type {
        margin-top: 20upx;
      }
    }
  }
}
</style>
