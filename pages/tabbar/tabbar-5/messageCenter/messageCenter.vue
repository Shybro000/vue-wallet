<template>
  <view class="page-wrap">
    <custom-navbar title="消息列表" :isGoBack="false" :isNotice="true">
      <template v-slot:rightTemp>
        <view @click="handleOpenEdit" class="nav-img fz15">{{ isEdit ? "取消" : "编辑" }} </view>
      </template>
    </custom-navbar>
    <view class="tab-wrap">
      <view
        @click="handleSelectTab(i)"
        class="tab-item fz14"
        v-for="(child, i) in tabList"
        :key="i"
        :class="tabActiveIndex == i ? 'active' : null"
      >
        {{ child.title }}{{ child.count != 0 ? `(${child.count})` : null }}</view
      >
    </view>
    <view v-show="isLoading" class="content-wrap">
      <view class="content-item my-skeleton" v-for="(child, i) in new Array(4)" :key="i">
        <view class="content-item-l"></view>
        <view class="content-item-r">
          <view class="content-item-top fz16">
            <view class="content-item-top-l">
              <view class="content-item-title fw"></view>
              <view class="content-item-data fz12"></view>
            </view>
            <view class="content-item-top-r"></view>
          </view>
          <view class="content-item-bottom fz14"></view>
        </view>
      </view>
    </view>
    <view class="content-wrap" v-show="!isLoading">
      <messageItem
        v-for="(child, i) in messageList"
        :key="i"
        :payload="child"
        :index="i"
        :isEdit="isEdit"
        :handleGoDetail="handleGoDetail"
        :handleSelectItem="handleSelectItem"
        :isChecked="child.checked"
      ></messageItem>
      <!-- <view class="content-item" v-for="(child, i) in messageList" :key="i">
        <view @click="handleSelectItem(i)" class="content-item-l" :class="isEdit ? 'active' : ''">
          <view class="checkbox-group">
            <image v-show="child.checked" class="icon" :src="checkedSrc"></image>
            <image v-show="!child.checked" class="icon" :src="notCheckSrc"></image>
          </view>
        </view>
        <view @click="handleGoDetail(child, i)" class="content-item-r">
          <view class="content-item-top fz16">
            <view class="content-item-top-l">
              <view class="content-item-title fw">【{{ child.title }}】</view>
              <view class="content-item-data fz12">
                {{ $formatDataTime(child.publishTime) }}
              </view>
            </view>
            <view class="content-item-top-r" :class="child.read ? null : 'active'">{{
              child.read ? "已读" : "未读"
            }}</view>
          </view>
          <view class="content-item-bottom fz14"> 【{{ child.title }}】 </view></view
        >
      </view> -->
    </view>
    <common-bottom-popup :show="isEdit">
      <view class="bottom-handler">
        <view @click="handleAllSelect" class="handler-l">
          <view class="checkbox-group">
            <image v-show="allChecked" class="icon" :src="checkedSrc"></image>
            <image v-show="!allChecked" class="icon" :src="notCheckSrc"></image>
          </view>
          <view class="text fz14">全选</view>
        </view>
        <view class="handler-r">
          <view @click="handleUpdateMes" class="handler-item fz14">已读</view>
          <view @click="handleDeleteMes" class="handler-item fz14">删除</view>
        </view>
      </view>
    </common-bottom-popup>
  </view>
</template>

<script>
const checkedImg = require("../../../../static/img/checkbox/select.png");
const notCheckedImg = require("../../../../static/img/checkbox/not_select.png");
import {
  handleRequestMessageCount,
  handleRequestDeleteMessage,
  handleRequestMessagePage,
  handleRequestUpdateMessage,
} from "../../../../api/message.js";
import messageItem from "./messageItem/messageItem.vue";
export default {
  components: { messageItem },
  data() {
    return {
      tabList: [
        { title: "优惠通知", count: null },
        { title: "平台公告", count: null },
        { title: "收件箱", count: null },
      ],
      tabActiveIndex: 0,
      messageList: [],
      promo: null,
      notice: null,
      userMessage: null,
      isLoading: false,
      pageIndex: 0,
      isEdit: false,
      checkedSrc: checkedImg,
      notCheckSrc: notCheckedImg,
      allChecked: false,
    };
  },
  onShow() {
    this.isLoading = true;
    this.handleRequestMessage();
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    filterList() {
      return this.coinList.filter((item) => item.display);
    },
  },
  watch: {
    isEdit: {
      handler: function (newVal) {
        this.$nextTick(() => {
          if (newVal) return this.$refs.popup?.open();
          this.$refs.popup?.close();
        });
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleOpenEdit() {
      this.isEdit = !this.isEdit;
    },
    handleSelectTab(index) {
      this.pageIndex = 0;
      this.tabActiveIndex = index;
      this.isLoading = true;
      this.messageList = [];
      this.handleRequestMessage();
    },
    handleRequestMesCount() {
      handleRequestMessageCount({
        language: this.userInfo.language,
        userId: this.userInfo.id,
      }).then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        this.tabList.map((item, index) => {
          switch (index) {
            case 0:
              item.count = data.promo;
              break;
            case 1:
              item.count = data.notice;
              break;
            case 2:
              item.count = data.userMessage;
              break;
          }
        });
      });
    },
    handleRequestMessage() {
      handleRequestMessagePage({
        language: this.userInfo.language,
        userId: this.userInfo.id,
        pageIndex: this.pageIndex,
        pageSize: 10,
        type: this.tabActiveIndex == 0 ? "PROMO" : this.tabActiveIndex == 1 ? "NOTICE" : "PRIVATE",
      }).then((res) => {
        const {
          code,
          data: { list, summary },
        } = res;
        if (code != 200) return;
        this.messageList.push(...list);
        this.$set(this.messageList);
        this.tabList.map((item, index) => {
          switch (index) {
            case 0:
              item.count = summary.promo;
              break;
            case 1:
              item.count = summary.notice;
              break;
            case 2:
              item.count = summary.userMessage;
              break;
          }
        });
        this.isLoading = false;
      });
    },
    onReachBottom() {
      this.pageIndex += 1;
      this.handleRequestMessage();
      console.log("bottom");
    },
    handleSelectItem(index) {
      const array = [...this.messageList];
      array[index].checked = !array[index].checked;
      this.messageList = array;
    },
    handleAllSelect() {
      if (this.allChecked) {
        this.messageList.map((item) => (item.checked = false));
        this.allChecked = false;
      } else {
        this.messageList.map((item) => (item.checked = true));
        this.allChecked = true;
      }
    },
    handleUpdateMes() {
      const array = [];
      this.messageList.map((item) => {
        if (item.checked) array.push(item.messageId);
      });

      handleRequestUpdateMessage({
        messageIds: array,
        userId: this.userInfo.id,
        type: this.tabActiveIndex == 0 ? "PROMO" : this.tabActiveIndex == 1 ? "NOTICE" : "PRIVATE",
      }).then((res) => {
        const { code } = res;
        if (code != 200) return;
        this.handleRequestMesCount();
        array.forEach((id) => {
          let obj = this.messageList.find((item) => item.messageId === id);
          if (obj) {
            obj.read = true;
            obj.checked = false;
          }
        });
      });
    },
    handleDeleteMes() {
      const array = [];
      this.messageList.map((item) => {
        if (item.checked) array.push(item.messageId);
      });
      handleRequestDeleteMessage({
        messageIds: array,
        userId: this.userInfo.id,
        type: this.tabActiveIndex == 0 ? "PROMO" : this.tabActiveIndex == 1 ? "NOTICE" : "PRIVATE",
      }).then((res) => {
        const { code } = res;
        if (code != 200) return;
        this.handleRequestMesCount();
        this.messageList = this.messageList.filter((item) => !array.includes(item.messageId));
      });
    },
    handleGoDetail(payload, i) {
      if (this.isEdit) {
        return this.handleSelectItem(i);
      }
      handleRequestUpdateMessage({
        messageIds: [payload.messageId],
        userId: this.userInfo.id,
        type: payload.type,
      }).then((res) => {
        const { code } = res;
        if (code != 200) return;
        this.handleRequestMesCount();
        let obj = this.messageList.find((item) => item.messageId === payload.messageId);
        if (obj) {
          obj.read = true;
        }
      });
      this.$store.commit("app/SET_MESSAGE_PAYLOAD", payload);
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/messageCenter/messageDetail/messageDetail",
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
  .hold {
    height: 400upx;
    width: 100%;
  }

  .tab-wrap {
    display: flex;
    align-items: center;
    justify-content: space-around;
    height: 90upx;
    position: sticky;
    z-index: 10;
    width: 100%;
    top: calc(var(--status-bar-height) + 90upx);
    background-color: $uni-bg-color;
    .tab-item {
      border-radius: 28upx;
      color: rgb(51, 51, 51);
      padding: 0 20upx;
      white-space: nowrap;
      line-height: 56upx;
      &.active {
        background-color: $uni-color-primary;
        color: white;
      }
    }
  }
  .content-wrap {
    display: flex;
    flex-direction: column;
    margin: 20upx 20upx 166upx 20upx;
    // padding-top: calc(var(--status-bar-height) + 90upx);

    .content-item {
      border-radius: 20upx;
      display: flex;
      flex-shrink: 0;
      width: 100%;
      background-color: $uni-bg-color;
      overflow: hidden;
      .content-item-l {
        transition: linear width 0.25s;
        border-right: 2upx solid rgb(221, 221, 221);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 0;
        overflow: hidden;
        transform: translateX(-2upx);
        .checkbox-group {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          .icon {
            height: 36upx;
            width: 36upx;
          }
        }
        &.active {
          width: 60upx;
        }
      }
      .content-item-r {
        display: flex;
        flex-direction: column;
        flex: 1;
        .content-item-top {
          display: flex;
          padding: 30upx;
          align-items: flex-end;
          // width: 100%;
          padding-right: 0;
          justify-content: space-between;
          .content-item-top-l {
            .content-item-title {
              min-height: 30upx;
              background-color: $uni-bg-color;
            }
            .content-item-data {
              margin-top: 20upx;
              color: rgb(153, 153, 153);
              min-height: 20upx;
              min-width: 200upx;
              background-color: $uni-bg-color;
            }
          }
          .content-item-top-r {
            border-bottom-left-radius: 20upx;
            border-bottom-right-radius: 0;
            border-top-left-radius: 20upx;
            border-top-right-radius: 0;
            color: rgb(255, 255, 255);
            font-size: 24upx;
            line-height: 60upx;
            text-align: center;
            background-color: rgb(221, 221, 221);
            width: 80upx;
            height: 60upx;
            &.active {
              background-color: $uni-color-primary;
            }
          }
        }
        .content-item-bottom {
          box-orient: vertical;
          line-clamp: 2;
          color: rgb(51, 51, 51);
          display: -webkit-box;
          letter-spacing: 0;
          line-height: 48upx;
          min-height: 84upx;
          overflow: hidden;
          padding: 0 30upx;
          min-width: 70upx;
          // background-color: white;
        }
      }
    }
    .content-item:not(:first-child) {
      margin-top: 20upx;
    }
  }
  .skeleton-wrap {
    .content-item-top-l {
      background-color: rgb(221, 221, 221);
      width: 300upx;
    }
    .content-item-top-r {
      background-color: rgb(221, 221, 221);
      height: 60upx;
    }
  }
  .bottom-handler {
    height: 166upx;
    width: 100%;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;

    .handler-l {
      padding-left: 40upx;
      padding-top: 36upx;
      display: flex;
      align-items: center;
      .checkbox-group {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20upx;
        .icon {
          width: 36upx;
          height: 36upx;
        }
      }
    }
    .handler-r {
      padding-top: 36upx;
      display: flex;
      align-items: center;
      .handler-item {
        padding: 0 40upx;
      }
    }
  }
}
</style>
