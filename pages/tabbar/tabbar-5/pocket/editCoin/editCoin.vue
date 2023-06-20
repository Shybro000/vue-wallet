<template>
  <view class="page-wrap">
    <common-statusbar></common-statusbar>
    <custom-navbar title="我的货币" :isGoBack="false" :isNotice="true">
      <template v-slot:rightTemp>
        <view @click="handleOnSubmit" class="nav-img fz16">完成</view>
      </template>
    </custom-navbar>
    <view class="coins-wrap">
      <view class="coins-list" v-loading="isLoading">
        <view class="coins-list-item list-group-item activeCoin">
          <view class="item-l" :key="activeCoin.currencyCode">
            <view v-if="activeCoin.active || activeCoin.amount != 0" class="del"></view>
            <image
              @click="handleDeleteCoin(activeCoin)"
              v-else
              class="del"
              src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiPjxwYXRoIGQ9Ik01MTIuMDA2IDYzLjk5OEMyNjQuNTcgNjMuOTk4IDY0IDI2NC41NzEgNjQgNTExLjk4OGMwIDI0Ny40MzMgMjAwLjU2OSA0NDguMDE0IDQ0OC4wMDYgNDQ4LjAxNEM3NTkuNDMxIDk2MC4wMDIgOTYwIDc1OS40MjEgOTYwIDUxMS45ODhjMC0yNDcuNDE3LTIwMC41NjktNDQ3Ljk5LTQ0Ny45OTQtNDQ3Ljk5em0wIDg1NS4zMDNjLTIyNC45NTggMC00MDcuMjk3LTE4Mi4zNTktNDA3LjI5Ny00MDcuMzEzIDAtMjI0Ljk0NiAxODIuMzM5LTQwNy4yOTcgNDA3LjI5Ny00MDcuMjk3IDIyNC45NSAwIDQwNy4zMDEgMTgyLjM1IDQwNy4zMDEgNDA3LjI5NyAwIDIyNC45NTQtMTgyLjM1IDQwNy4zMTMtNDA3LjMgNDA3LjMxM3pNMzA4LjIyNCA1NTIuOTZoNDA3LjU1MnYtODEuOTJIMzA4LjIyNHY4MS45MnoiIGZpbGw9IiNiZmJmYmYiLz48L3N2Zz4="
            ></image>
            <image class="item-icon" :src="activeCoin.icon"></image>
            <view class="item-name fz12">
              {{ activeCoin.currencyName }}
              <view v-if="activeCoin.currencyCode" class="item-tip"
                >({{ activeCoin.currencyCode }})</view
              >
            </view>
          </view>
          <view class="item-r handle">
            <view v-if="activeCoin.amount != 0" class="balance fz13">{{ activeCoin.amount }}</view>
            <view class="image"></view>
          </view>
        </view>
        <draggable handle=".handle" key="key" v-model="coinList" :animation="200" itemKey="key">
          <transition-group>
            <view
              class="coins-list-item list-group-item"
              v-for="(child, i) in coinList"
              :key="child.currencyCode"
            >
              <view class="item-l" :key="child.currencyCode">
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
              <view class="item-r handle">
                <view v-if="child.amount != 0" class="balance fz13">{{ child.amount }}</view>
                <image
                  class="image"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0idmlzaWJsZSBtbC1bMTBweF0iPjxwYXRoIGQ9Ik0xOCAxNmExIDEgMCAwMTAgMkgyYTEgMSAwIDAxMC0yem0wLTdhMSAxIDAgMDEwIDJIMmExIDEgMCAwMTAtMnptMC03YTEgMSAwIDAxMCAySDJhMSAxIDAgMTEwLTJ6IiBmaWxsPSIjOTk5IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjwvcGF0aD48L3N2Zz4="
                ></image>
              </view>
            </view>
          </transition-group>
        </draggable>
      </view>
    </view>
    <common-modal type="success" title="更新成功" :show.sync="commonModalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="commonModalShow = false"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import {
  requestUserCoinList,
  requestDeleteCurrentCoin,
  requestOrdinalWallet,
} from "../../../../../api/pocket.js";
import draggable from "vuedraggable";

export default {
  components: {
    draggable,
  },
  data() {
    return {
      coinList: [],
      isLoading: false,
      copyList: [],
      commonModalShow: false,
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    filterList() {
      return this.copyList.filter((item, i) => item.display && i != 0);
    },
    // filterList: {
    //   get() {
    //     return this.copyList.filter((item, i) => item.display && i != 0);
    //   },
    //   set(value) {
    //     this.coinList = value;
    //     this.$nextTick(() => {
    //       this.$forceUpdate();
    //     });
    //   },
    // },
    activeCoin() {
      return this.copyList[0];
    },
    hiddenList() {
      return this.copyList.filter((item) => !item.display);
    },
  },
  onShow() {
    this.handleRequestCoinList();
  },
  methods: {
    handleOnSubmit() {
      this.isLoading = true;
      let array = [this.activeCoin, ...this.coinList, ...this.hiddenList];
      const list = array.map((item, index) => {
        return { currency: item.currencyCode, seq: index + 1 };
      });
      requestOrdinalWallet({ list }).then((res) => {
        console.log(res);
        this.isLoading = false;
        this.commonModalShow = true;
      });
    },
    handleRequestCoinList() {
      requestUserCoinList({ language: this.userInfo.language, userId: this.userInfo.id }).then(
        (res) => {
          const { code, data } = res;
          if (code != 200) return;
          this.copyList = data;
          this.coinList = data.filter((item, i) => item.display && i != 0);
          this.$store.commit("pocket/SET_COIN_LIST", data);
        }
      );
    },
    handleDeleteCoin(payload) {
      this.isLoading = true;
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
      position: relative;
      overflow: hidden;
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
          .image {
            width: 40upx;
            height: 40upx;
          }
        }
      }
      .activeCoin {
        margin-top: 0upx;
      }
    }
  }
}
</style>
