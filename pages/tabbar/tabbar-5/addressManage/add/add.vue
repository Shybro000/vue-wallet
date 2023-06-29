<template>
  <view class="page-wrap">
    <view class="body">
      <custom-navbar :title="$t('mine.addAddress')"> </custom-navbar>
      <view class="add-content">
        <view @click="currencyShow = true" class="form-item">
          <view class="title fz12"> Currency </view>

          <custom-input
            title="Please choose"
            v-model="formData.currency"
            :disabled="true"
          >
            <template v-slot:rightIcon>
              <image
                class="downArrow"
                mode="widthFIx"
                :src="downArrow"
              ></image> </template
          ></custom-input>
        </view>
        <view class="form-item">
          <view class="title fz12"> Nickname </view>

          <custom-input
            title="Nickname"
            v-model="formData.alias"
          ></custom-input>
        </view>
        <view class="form-item">
          <view class="title fz12"> Address </view>
          <custom-input title="Please enter" v-model="formData.address">
            <template v-slot:rightIcon>
              <view class="right-icon">
                <image mode="widthFIx" @click="handleCopy" :src="copy"></image>
                <image mode="widthFIx" @click="handleScan" :src="scan"></image>
              </view>
            </template>
          </custom-input>
        </view>
      </view>
    </view>
    <view class="btn">
      <common-button :disabled="isDisabled" @click="handleAddress"
        >确定</common-button
      >
    </view>
    <common-modal
      :type="addState ? 'success' : 'sign'"
      :title="addState ? '完成' : '提醒'"
      :show.sync="commonModalShow"
    >
      <template v-slot:body>
        <view class="modal-body-text fz16">{{ title }}</view>
      </template>
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="handleGoBack"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
    <common-popup
      size="lg"
      :duration="500"
      :show.sync="currencyShow"
      title="Select Currency"
    >
      <view class="currency-wrap">
        <view
          @click="handleSetCurrency(child, i)"
          class="currency-item fz15"
          v-for="(child, i) in currencyColumns"
          :key="i"
          :class="currencyIndex == i ? 'active' : ''"
        >
          <image
            class="currency-icon"
            mode="widthFix"
            :src="child.icon"
          ></image>
          <view class="currency-content"
            ><view> {{ child.name }}</view>
            <view class="currency-tip fz13">({{ child.code }})</view></view
          >
          <image
            class="selected-icon"
            mode="widthFix"
            v-if="currencyIndex == i"
            :src="selectedImg"
          />
        </view>
      </view>
    </common-popup>
  </view>
</template>

<script>
import { requestCurrencyList } from "../../../../../api/app";
import { requestAddWithDrawAddress } from "../../../../../api/user";
const downArrow = require("../../../../../static/img/common/downArrow.png");
const copy = require("../../../../../static/img/common/copy.png");
const scan = require("../../../../../static/img/common/scan.png");
const selectedImg = require("../../../../../static/img/checkbox/selected.png");

export default {
  data() {
    return {
      formData: {
        currency: "",
        address: "",
        alias: "",
      },
      currencyIndex: "",
      isDisabled: true,
      currencyColumns: [],
      currencyShow: false,
      commonModalShow: false,
      addState: false,
      title: "",
      downArrow: downArrow,
      copy: copy,
      scan: scan,
      selectedImg: selectedImg,
    };
  },
  mounted() {
    const { language } = uni.getSystemInfoSync();
    requestCurrencyList({ lang: 'zh_CN' }).then((res) => {
      const { code, data } = res;
      if (code != 200) return;
      this.currencyColumns = data;
    });
  },
  watch: {
    formData: {
      handler: function (newVal) {
        const state = Object.values(newVal).every((v) => v !== "");
        this.isDisabled = !state;
      },
      deep: true,
      immediate: true,
    },
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
  },
  methods: {
    handleSetCurrency(payload, index) {
      this.currencyIndex = index;
      this.formData.currency = payload.code;
      this.currencyShow = false;
    },
    handleAddress() {
      requestAddWithDrawAddress({
        ...this.formData,
        userId: this.userInfo.id,
      }).then((res) => {
        console.log(res);
        const { code } = res;

        this.title = code != 200 ? res.message : "添加地址成功";
        this.addState = code == 200;
        this.commonModalShow = true;
      });
    },
    handleGoBack() {
      this.commonModalShow = false;
      this.addState ? uni.navigateBack() : null;
    },
    handleCopy() {
      uni.setClipboardData({
        data: this.formData.address,
      });
    },
    handleScan() {
      uni.scanCode({
        onlyFromCamera: true,
        success: function (res) {
          if (res.result !== "") {
            this.formData.address = res.result;
          }
        },
      });
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 32upx 40upx;

  .add-content {
    background: $uni-bg-color;
    padding: 32upx;
    box-sizing: border-box;
    border-radius: 16upx;
    .form-item {
      border-radius: 24upx;
      .title {
        line-height: 36upx;
        color: $uni-text-color-grey;
        font-weight: 400;
        margin-bottom: 20upx;
      }
      .input-container {
        /deep/ .input-warp {
          height: 92upx;
          border-radius: 16upx;
          .icon-wrap {
            display: flex;
            justify-content: flex-end;
            align-items: center;
          }
        }
      }
      .downArrow {
        width: 24upx;
        height: 24upx;
      }
      .right-icon {
        display: flex;
        justify-items: flex-start;
        align-items: center;
        height: 100%;
        margin-right: 4upx;
        & :first-child {
          margin-right: 24upx;
        }
        image {
          width: 40upx;
          height: 40upx;
        }
      }
      // input {
      //   font-size: 28upx;
      //   outline: none;
      //   border: none;
      //   height: 112upx;
      //   line-height: 112upx;
      //   width: 100%;
      // }
    }
  }
}
</style>
