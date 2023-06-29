<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.addressManagement')">
      <template v-slot:rightTemp>
        <view
          class="fz14"
          v-if="Object.keys(addressList).length"
          @click="handleSetList"
          >{{ setState ? "完成" : "编辑" }}</view
        >
      </template>
    </custom-navbar>
    <view class="addManage-header" v-if="!setState">
      <view class="push-address" @click="handleAdd">
        <image class="icon" mode="widthFix" :src="addImg"></image>
        <view class="title fz14">添加提现地址</view>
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
          <image
            class="currency-cion"
            :src="item[0].currencyIcon"
            mode="widthFix"
          ></image>
          <view class="title fz14">
            Total
            <span class="count">{{ item.length }}</span>
            Card(s)
          </view>
        </view>
        <view class="content" v-for="info in item" :key="info.addressId">
          <span class="tips fz14">{{ info.alias }}</span>
          <span class="title fz12">{{ info.address }}</span>
          <view
            class="footer-set fz14"
            @click="handleDeleteModal(info)"
            v-if="setState"
            >Delete</view
          >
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
          <common-button type="text" @click="deleteModal = false">
            取消
          </common-button>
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
import {
  requestAddress,
  requestDeleteWithDrawAddress,
} from "../../../../api/user";
const addImg = require("../../../../static/img/common/add.png");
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
      addImg: addImg,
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
      requestAddress({ userId: 100 }).then((res) => {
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

<style scoped lang="scss">
.page-wrap {
  box-sizing: border-box;
  padding: 0 40upx;
  .addManage-header {
    width: 100%;
    box-sizing: border-box;
    // padding: 16upx;
    padding: 24upx 0;
    position: sticky;
    top: 80upx;
    z-index: 10;
    .push-address {
      width: 100%;
      height: 120upx;
      background: $uni-bg-color;
      border-radius: 16upx;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 42upx 32upx;
      box-sizing: border-box;
      .icon {
        width: 32upx;
        height: 32upx;
      }
      .title {
        flex-grow: 1;
        font-weight: 400;
        color: $uni-text-color;
        padding-left: 20upx;
      }
    }
  }
  .address-content {
    width: 100%;
    box-sizing: border-box;
    .address-list {
      width: 100%;
      min-height: 240upx;
      .address-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 24upx 20upx;
        .title {
          letter-spacing: 0upx;
          font-weight: 400;
          line-height: 40upx;
        }
        .count {
          margin: 0 6upx;
          font-weight: 400;
          color: $uni-color-primary;
        }
        .currency-cion {
          width: 36upx;
          height: 36upx;
        }
      }
      .content {
        width: 100%;
        box-sizing: border-box;
        padding: 32upx;
        border-radius: 20upx;
        color: $uni-text-color;
        background: $uni-bg-color;
        display: flex;
        flex-direction: column;
        min-height: 192upx;
        margin-bottom: 16upx;
        position: relative;
        .tips {
          font-weight: 700;
          line-height: 40upx;
          margin-bottom: 16upx;
        }
        .title {
          word-break: break-all;
          line-height: 48upx;
        }
        .footer-set {
          padding: 8upx 17upx;
          box-sizing: border-box;
          height: 56upx;
          color: #f82643;
          font-weight: 400;
          line-height: 40upx;
          background: #fee9ec;
          border-radius: 8upx 0 16upx 0;
          position: absolute;
          right: 0;
          bottom: 0;
        }
      }
    }
  }
}
</style>
