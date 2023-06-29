<template>
  <view class="page-wrap">
    <custom-navbar :title="'会员列表'" :isCenterTemp="showSearch" :isCenter="CenterState">
      <template v-slot:centerTemp v-if="showSearch">
        <view class="search">
          <image
            class="timeZone-image"
            mode="widthFix"
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNjY2Ij48cGF0aCBkPSJNOS4xMiAwYzUuMDM3IDAgOS4xMiA0LjA0IDkuMTIgOS4wMjJhOC45NDQgOC45NDQgMCAwIDEtMi4xOTkgNS44NjZsMy43MTIgMy42NzJjLjMzLjMzMi4zMy44NjQgMCAxLjE5NmEuOTczLjk3MyAwIDAgMS0uNjM0LjI0NC44NTcuODU3IDAgMCAxLS42LS4yNDRsLTMuNzA5LTMuNjlhOS4xNTcgOS4xNTcgMCAwIDEtNS42OSAxLjk3OGMtNS4wMzcgMC05LjEyLTQuMDQtOS4xMi05LjAyMkMwIDQuMDM5IDQuMDgzIDAgOS4xMiAwem0wIDEuNjhjLTQuMDk2LjAxNS03LjQwNSAzLjMwOS03LjM5NSA3LjM2LjAxIDQuMDUyIDMuMzM1IDcuMzMgNy40MyA3LjMyNSA0LjA5Ni0uMDA1IDcuNDE0LTMuMjkgNy40MTQtNy4zNDJhNy4zMDkgNy4zMDkgMCAwIDAtMi4xODUtNS4yQTcuNDcgNy40NyAwIDAgMCA5LjEyIDEuNjh6Ii8+PC9zdmc+"
          ></image>
          <input
            name="filter"
            placeholder-class="input-placeholder"
            type="text"
            :placeholder="'请输入您要查询的关键字'"
            @input="handleFilterArray"
            v-model="searchValue"
          />
        </view>
      </template>
      <template v-slot:rightTemp>
        <view class="nav-img">
          <image
            @click="onClickLeft(true)"
            v-if="!showSearch"
            mode="widthFix"
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjOTk5Ij48cGF0aCBkPSJNOS4xMiAwYzUuMDM3IDAgOS4xMiA0LjA0IDkuMTIgOS4wMjJhOC45NDQgOC45NDQgMCAwIDEtMi4xOTkgNS44NjZsMy43MTIgMy42NzJjLjMzLjMzMi4zMy44NjQgMCAxLjE5NmEuOTczLjk3MyAwIDAgMS0uNjM0LjI0NC44NTcuODU3IDAgMCAxLS42LS4yNDRsLTMuNzA5LTMuNjlhOS4xNTcgOS4xNTcgMCAwIDEtNS42OSAxLjk3OGMtNS4wMzcgMC05LjEyLTQuMDQtOS4xMi05LjAyMkMwIDQuMDM5IDQuMDgzIDAgOS4xMiAwem0wIDEuNjhjLTQuMDk2LjAxNS03LjQwNSAzLjMwOS03LjM5NSA3LjM2LjAxIDQuMDUyIDMuMzM1IDcuMzMgNy40MyA3LjMyNSA0LjA5Ni0uMDA1IDcuNDE0LTMuMjkgNy40MTQtNy4zNDJhNy4zMDkgNy4zMDkgMCAwIDAtMi4xODUtNS4yQTcuNDcgNy40NyAwIDAgMCA5LjEyIDEuNjh6Ii8+PC9zdmc+"
          ></image>
          <view v-if="showSearch" class="close-right" @click="onClickLeft(false)">取消</view>
        </view>
      </template>
    </custom-navbar>
    <view class="member-menu">
      <view
        v-for="(item, index) in CurrencyList"
        :key="item"
        :class="['header-selection fz14', activeType == item || index == 0 ? 'selected' : '']"
        @click="handleSelection(item)"
        >{{ $t(item) }}</view
      >
    </view>
    <view class="member-content">
      <view class="content" v-show="showCountryList.length == 0">
        <image
          mode="widthFix"
          class="icon"
          src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/empty.2a9ed6e61843593a0520.png"
        />
        <span class="fz18">暂无会员</span>
      </view>
    </view>
  </view>
</template>

<script>
import { requestMember } from "../../../../../api/user";
export default {
  data() {
    return {
      CurrencyList: ["全部会员", "一级会员", "二级会员"],
      activeType: "",
      showSearch: false,
      CenterState: false,
      searchValue: "",
      showCountryList: [],
    };
  },
  created() {},
  methods: {
    handleMemberList(params) {
      requestMember().then((res) => {
        console.log(res);
      });
    },
    handleSelection(params) {
      console.log(params);
      this.activeType = params;
    },
    onClickLeft(payload) {
      this.showSearch = payload;
      this.CenterState = payload;
    },
    handleFilterArray(payload) {
      this.showCountryList = this.handleQuery(this.singleCountryList, payload);
    },
    handleQuery(arr, value) {
      let result = arr.filter((v) => Object.values(v).some((v) => new RegExp(value + "").test(v)));
      return this.handleUnique(result);
    },
    handleUnique(arr) {
      const res = new Map();
      return arr.filter((arr) => !res.has(arr.code) && res.set(arr.code, 1));
    },
  },
  watch: {
    showSearch: {
      handler: function (val) {
        console.log(val);
      },
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  min-height: calc(100vh - 196upx);
  display: flex;
  flex-direction: column;
  .nav-img {
    .close-right {
      align-items: center;
      color: $uni-text-color-title;
      display: flex;
      flex: 1 1;
      height: 100%;
      justify-content: center;
    }
  }
  .search {
    box-sizing: border-box;
    height: 60upx;
    padding: 0 20upx;
    border-radius: 40upx;
    background: #fff;
    display: flex;
    border: 0.5px solid #bbb;
    justify-content: start;
    align-items: center;
    flex: 1;
    input {
      padding-left: 30upx;
      padding-right: 30upx;
      width: 100%;
    }
    .input-placeholder {
      display: flex;
      align-items: center;
      font-size: 28upx;
      opacity: 0.6;
      justify-content: flex-start;
    }
    .timeZone-image {
      width: 40upx;
      height: 40upx;
    }
    .clear-icon {
      width: 50upx;
    }
  }
  .member-menu {
    width: 100%;
    background: $uni-bg-color;
    display: flex;
    height: 90upx;
    flex-wrap: nowrap;
    box-sizing: border-box;
    padding: 0 30upx;
    overflow-x: auto;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20upx;
    .header-selection {
      flex: 1 1 auto;
      align-items: center;
      display: flex;
      justify-content: center;
      transition-duration: 0.15s;
      text-align: center;
      white-space: nowrap;
      box-sizing: border-box;
      padding: 16upx;
      height: 58upx;
      border-radius: 28upx;
    }
    .selected {
      background: $uni-color-primary;
      color: $uni-text-color-inverse;
      font-weight: 600;
    }
  }
  .member-content {
    display: flex;
    flex-direction: column;
    flex: 1 1;
    padding: 0 30upx;
    .content {
      align-items: center;
      display: flex;
      flex: 1 1;
      flex-direction: column;
      justify-content: center;
      width: 100%;
      color: $uni-text-color-grey;
      .icon {
        width: 200upx;
        height: 200upx;
        margin-bottom: 30upx;
      }
      span {
        padding: 0 20upx;
        text-align: center;
      }
    }
  }
}
</style>
