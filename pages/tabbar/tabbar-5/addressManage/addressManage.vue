<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.addressManagement')">
      <template v-slot:rightTemp>
        <view class="fz14" v-if="Object.keys(addressList).length" @click="handleSetList">{{
          setState ? "完成" : "编辑"
        }}</view>
      </template>
    </custom-navbar>
    <view class="addManage-header" v-if="!setState">
      <view class="push-address" @click="handleAdd">
        <image
          class="icon"
          mode="widthFix"
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTAgMmEuNzUuNzUgMCAwMS43NS43NXY2LjVoNi41YS43NS43NSAwIDExMCAxLjVoLTYuNXY2LjVhLjc1Ljc1IDAgMTEtMS41IDB2LTYuNTAxbC02LjUuMDAxYS43NS43NSAwIDExMC0xLjVsNi41LS4wMDFWMi43NUEuNzUuNzUgMCAwMTEwIDJ6IiBmaWxsPSIjMzMzIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjwvcGF0aD48L3N2Zz4="
        ></image>
        <view class="title">添加提现地址</view>
        <image
          class="icon"
          mode="widthFix"
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgNC44MzdMMTIuOTAxIDRsNS45NTYgNS45OThMMTIuOTAxIDE2IDEyIDE1LjE2Mmw1LjEyNS01LjE2M3oiIGZpbGw9IiM5OTkiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg=="
        ></image>
      </view>
    </view>
    <view class="address-content">
      <custom-skeleton :isDefault="true" :show="showSkeleton"></custom-skeleton>
      <view
        class="address-list"
        v-show="Object.keys(addressList).length != 0"
        v-for="(item, index) in addressList"
        :key="index"
      >
        <view class="address-header">
          <image class="currency-cion" :src="item[0].currencyIcon" mode="widthFix"></image>
          <view class="title">
            共
            <span class="count">{{ item.length }}</span>
            张
          </view>
        </view>
        <view class="content" v-for="info in item" :key="info.addressId">
          <span class="tips fz14">{{ info.alias }}</span>
          <span class="title">{{ info.address }}</span>
          <view class="footer-set fz14" @click="handleDeleteModal(info)" v-if="setState">删除</view>
        </view>
      </view>
    </view>
    <common-modal title="温馨提示" :show.sync="deleteModal">
      <template v-slot:body>
        <view class="modal-body-text fz16">您确定要删除此地址吗 ?</view>
      </template>
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="handleDelete"> 确定 </common-button>
          <common-button type="text" @click="deleteModal = false"> 取消 </common-button>
        </view>
      </template>
    </common-modal>
    <common-modal type="success" title="成功" :show.sync="commonModalShow">
      <template v-slot:body>
        <view class="modal-body-text fz16">删除提现地址成功</view>
      </template>
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="handelOk"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestAddress, requestDeleteWithDrawAddress } from "../../../../api/user";
export default {
  data() {
    return {
      addressList: [],
      currency: [],
      isEdit: false,
      showSkeleton: true,
      setState: false,
      deleteModal: false,
      params: {},
      commonModalShow: false,
    };
  },
  mounted() {},
  onShow() {
    this.handleAddressList();
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
  },
  methods: {
    handleAddressList() {
      requestAddress({ userId: 104 }).then((res) => {
        this.showSkeleton = false;
        const { code } = res;
        if (code != 200) return;
        this.addressList = res.data;
        if (Object.keys(res.data).length == 0) {
          this.setState = false;
        }
      });
    },
    handleAdd() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/addressManage/add/add",
      });
    },
    handleSetList() {
      this.setState = !this.setState;
    },
    handleDeleteModal(payload) {
      const { id } = payload;
      this.params = {
        id,
      };
      this.deleteModal = true;
    },
    handleDelete() {
      requestDeleteWithDrawAddress({ ...this.params }).then((res) => {
        const { code } = res;
        if (code != 200) return;
        this.commonModalShow = true;
        this.deleteModal = false;
      });
    },
    handelOk() {
      this.handleAddressList();
      this.commonModalShow = false;
    },
  },
};
</script>

<style lang="scss">
.page-wrap {
  .addManage-header {
    width: 100%;
    height: 126upx;
    box-sizing: border-box;
    padding: 16upx;
    position: sticky;
    top: 80upx;
    z-index: 10;
    background: #f2f2f2;
    .push-address {
      width: 100%;
      height: 100%;
      background: $uni-bg-color;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 30upx 24upx;
      box-sizing: border-box;
      .icon {
        width: 40upx;
        height: 40upx;
      }
      .title {
        flex-grow: 1;
        padding-left: 20upx;
      }
    }
  }
  .address-content {
    width: 100%;
    box-sizing: border-box;
    padding: 16upx 16upx 30upx 16upx;
    .address-list {
      width: 100%;
      min-height: 240upx;
      .address-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 24upx 20upx;
        .title {
          letter-spacing: 10upx;
        }
        span {
          font-weight: 600;
          color: $uni-text-color-mark;
        }
        .currency-cion {
          width: 48upx;
          height: 48upx;
        }
      }
      .content {
        width: 100%;
        box-sizing: border-box;
        padding: 20upx 32upx 50upx 32upx;
        border-radius: 20upx;
        color: $uni-text-color;
        background: $uni-bg-color;
        display: flex;
        flex-direction: column;
        min-height: 200upx;
        margin-bottom: 16upx;
        position: relative;
        .tips {
          font-weight: 700;
          line-height: 40upx;
        }
        .title {
          word-break: break-all;
          line-height: 48upx;
        }
        .footer-set {
          padding: 12upx 32upx;
          color: rgb(76, 158, 234);
          background-color: rgb(236, 244, 253);
          border-top-left-radius: 30upx;
          position: absolute;
          right: 0;
          bottom: 0;
        }
      }
    }
  }
}
</style>
