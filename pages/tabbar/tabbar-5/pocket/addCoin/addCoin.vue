<template>
  <view v-loading="isLoading" class="page-wrap">
    <common-statusbar></common-statusbar>
    <custom-navbar title="新增币种" :isGoBack="false" :isNotice="true">
    </custom-navbar>
    <view class="search-wrap">
      <view class="search-content">
        <image
          class="icon"
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0ibXktYXV0byBtci1bMTBweF0iPjxwYXRoIGQ9Ik05LjEyIDBjNS4wMzcgMCA5LjEyIDQuMDQgOS4xMiA5LjAyMmE4Ljk0NCA4Ljk0NCAwIDAxLTIuMTk5IDUuODY2bDMuNzEyIDMuNjcyYy4zMy4zMzIuMzMuODY0IDAgMS4xOTZhLjk3My45NzMgMCAwMS0uNjM0LjI0NC44NTcuODU3IDAgMDEtLjYtLjI0NGwtMy43MDktMy42OWE5LjE1NyA5LjE1NyAwIDAxLTUuNjkgMS45NzhjLTUuMDM3IDAtOS4xMi00LjA0LTkuMTItOS4wMjJDMCA0LjAzOSA0LjA4MyAwIDkuMTIgMHptMCAxLjY4Yy00LjA5Ni4wMTUtNy40MDUgMy4zMDktNy4zOTUgNy4zNi4wMSA0LjA1MiAzLjMzNSA3LjMzIDcuNDMgNy4zMjUgNC4wOTYtLjAwNSA3LjQxNC0zLjI5IDcuNDE0LTcuMzQyYTcuMzA5IDcuMzA5IDAgMDAtMi4xODUtNS4yQTcuNDcgNy40NyAwIDAwOS4xMiAxLjY4eiIgZmlsbD0iIzk5OSIgZmlsbC1ydWxlPSJldmVub2RkIj48L3BhdGg+PC9zdmc+"
        ></image>
        <input class="fz14" type="text" placeholder="搜寻货币" />
      </view>
    </view>
    <view class="coins-wrap">
      <view class="coin-wrap-title fz13">新增币种</view>
      <view class="coins-list">
        <view class="coins-list-item" v-for="(child, i) in filterList" :key="i">
          <view class="item-l">
            <image class="item-icon" :src="child.icon"></image>
            <view class="item-name fz12">
              {{ child.currencyName }}
              <view class="item-tip">({{ child.currencyCode }})</view>
            </view>
          </view>
          <view @click="handleAddCoin(child)" class="item-r">
            <image
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0iY3Vyc29yLXBvaW50ZXIiPjxwYXRoIGQ9Ik0xMCAyYS43NS43NSAwIDAxLjc1Ljc1djYuNWg2LjVhLjc1Ljc1IDAgMTEwIDEuNWgtNi41djYuNWEuNzUuNzUgMCAxMS0xLjUgMHYtNi41MDFsLTYuNS4wMDFhLjc1Ljc1IDAgMTEwLTEuNWw2LjUtLjAwMVYyLjc1QS43NS43NSAwIDAxMTAgMnoiIGZpbGw9IiM0QzlFRUEiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PC9wYXRoPjwvc3ZnPg=="
            ></image>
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
      return this.coinList.filter((item) => !item.display);
    },
  },
  onShow() {
    console.log(3);
    this.handleRequestCoinList();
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
          console.log(res);
          const { code, data } = res;
          if (code != 200) return;
          this.coinList = data;
          this.$store.commit("pocket/SET_COIN_LIST", data);
        }
      );
    },
    handleAddCoin(payload) {
      this.isLoading = true;
      console.log(payload);
      requestAddCurrentCoin({ userId: this.userInfo.id, currency: payload.currencyCode }).then(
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

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding-bottom: 70upx;

  .search-wrap {
    display: flex;
    justify-content: center;
    margin-top: 20upx;
    .search-content {
      width: 90%;
      display: flex;
      align-items: center;
      border-radius: 44upx;
      background-color: $uni-bg-color;
      padding: 0 20upx;
      image {
        width: 40upx;
        height: 40upx;
        margin-right: 20upx;
      }
      input {
        height: 70upx;
      }
    }
  }
  .coins-wrap {
    margin-top: 20upx;
    background-color: $uni-bg-color;
    border-radius: 40upx;
    .coin-wrap-title {
      padding: 40upx 30upx;
    }
    .coins-list {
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
          image {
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
