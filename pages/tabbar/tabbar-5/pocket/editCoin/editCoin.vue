<template>
  <view class="page-wrap">
    <custom-navbar title="My Currency" :isGoBack="false" :isNotice="true">
      <template v-slot:rightTemp>
        <view @click="handleOnSubmit" class="nav-img fz12">Done</view>
      </template>
    </custom-navbar>
    <view class="coins-wrap">
      <view class="coins-list">
        <view class="activeCoin">
          <view class="item-l">
            <view class="del"></view>
            <image class="item-icon" :src="activeCoin.icon"></image>
            <view class="item-name fz12">
              {{ activeCoin.currencyName }}
              <view v-if="activeCoin.currencyCode" class="item-tip"
                >({{ activeCoin.currencyCode }})</view
              >
            </view>
          </view>
          <view class="item-r">
            <view v-if="activeCoin.amount != 0" class="balance fz13">{{ activeCoin.amount }}</view>
            <view class="image"></view>
          </view>
        </view>
        <HM-dragSorts
          ref="dragSorts"
          :list="coinList"
          :autoScroll="true"
          :feedbackGenerator="true"
          :listHeight="300"
          :rowHeight="55"
          @change="handleChange"
          @confirm="handleConfirm"
          @=""
        ></HM-dragSorts>

        <!-- <basic-drag
          v-model="coinList"
          :animation="200"
          itemKey="currencyCode"
          :column="1"
          itemHeight="70"
        >
        
          <template #item="{ element }">
            <view class="coins-list-item">
              <view class="item-l" :key="element.currencyCode">
                <view v-if="element.active || element.amount != 0" class="del"></view>
                <image
                  @click="handleDeleteCoin(element)"
                  v-else
                  class="del"
                  src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiPjxwYXRoIGQ9Ik01MTIuMDA2IDYzLjk5OEMyNjQuNTcgNjMuOTk4IDY0IDI2NC41NzEgNjQgNTExLjk4OGMwIDI0Ny40MzMgMjAwLjU2OSA0NDguMDE0IDQ0OC4wMDYgNDQ4LjAxNEM3NTkuNDMxIDk2MC4wMDIgOTYwIDc1OS40MjEgOTYwIDUxMS45ODhjMC0yNDcuNDE3LTIwMC41NjktNDQ3Ljk5LTQ0Ny45OTQtNDQ3Ljk5em0wIDg1NS4zMDNjLTIyNC45NTggMC00MDcuMjk3LTE4Mi4zNTktNDA3LjI5Ny00MDcuMzEzIDAtMjI0Ljk0NiAxODIuMzM5LTQwNy4yOTcgNDA3LjI5Ny00MDcuMjk3IDIyNC45NSAwIDQwNy4zMDEgMTgyLjM1IDQwNy4zMDEgNDA3LjI5NyAwIDIyNC45NTQtMTgyLjM1IDQwNy4zMTMtNDA3LjMgNDA3LjMxM3pNMzA4LjIyNCA1NTIuOTZoNDA3LjU1MnYtODEuOTJIMzA4LjIyNHY4MS45MnoiIGZpbGw9IiNiZmJmYmYiLz48L3N2Zz4="
                ></image>
                <image class="item-icon" :src="element.icon"></image>
                <view class="item-name fz12">
                  {{ element.currencyName }}
                  <view v-if="element.currencyCode" class="item-tip"
                    >({{ element.currencyCode }})</view
                  >
                </view>
              </view>
              <view class="item-r handle">
                <view v-if="element.amount != 0" class="balance fz13">{{ element.amount }}</view>
                <image
                  class="image"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0idmlzaWJsZSBtbC1bMTBweF0iPjxwYXRoIGQ9Ik0xOCAxNmExIDEgMCAwMTAgMkgyYTEgMSAwIDAxMC0yem0wLTdhMSAxIDAgMDEwIDJIMmExIDEgMCAwMTAtMnptMC03YTEgMSAwIDAxMCAySDJhMSAxIDAgMTEwLTJ6IiBmaWxsPSIjOTk5IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjwvcGF0aD48L3N2Zz4="
                ></image>
              </view>
            </view>
          </template>
        
        </basic-drag> -->
      </view>
    </view>
    <common-modal type="success" title="更新成功" :show.sync="commonModalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="handleGoback"> 确定 </common-button>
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
// import draggable from "vuedraggable";

export default {
  data() {
    return {
      coinList: [],
      isLoading: false,
      copyList: [],
      commonModalShow: false,
      isDragging: false,
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    filterList() {
      return this.copyList.filter((item, i) => item.display && i != 0);
    },
    dragOptions() {
      return {
        animation: 0,
        group: "description",
        disabled: false,
        ghostClass: "ghost",
        handle: ".handle",
      };
    },
    activeCoin() {
      console.log(this.copyList[0]);
      return this.copyList[0] || {};
    },
    hiddenList() {
      return this.copyList.filter((item) => !item.display);
    },
  },
  onShow() {
    this.handleRequestCoinList();
  },
  methods: {
    handleGoback() {
      this.commonModalShow = false;
      uni.navigateBack();
    },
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
    handleChange(e) {},
    handleConfirm(e) {},
  },
};
</script>

<style lang="scss" scoped>
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding-bottom: 70upx;

  .coins-wrap {
    margin-top: 32px;
    padding: 0 40upx;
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
  .ghost {
    // opacity: 0.5;
    box-shadow: rgba(0, 0, 0, 0.2) 0 -2upx 22upx;
    // background-color: $uni-color-primary;
    border-radius: 20upx;
    // padding: 10upx 0;
  }
}
</style>
