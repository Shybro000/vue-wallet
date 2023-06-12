<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.addAddress')"> </custom-navbar>
    <view class="add-content">
      <view @click="currencyShow = true" class="form-item">
        <custom-input title="币种" v-model="formData.currency" :disabled="true">
          <template v-slot:rightIcon>
            <image
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUgNy43OTdMOS45ODQgMTMgNSA3Ljc5N2wuNzAyLS43OTMgNC4yODUgNC40NzNMMTQuMzAxIDd6IiBmaWxsPSIjMzMzIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4="
            ></image> </template
        ></custom-input>
      </view>
      <custom-input title="币名" v-model="formData.alias"></custom-input>
      <custom-input title="地址" v-model="formData.address"></custom-input>
      <common-line></common-line>
      <view class="btn">
        <common-button :disabled="isDisabled" @click="handleAddress">确定</common-button>
      </view>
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
    <common-popup size="lg" :duration="500" :show.sync="currencyShow" title="筛选币种">
      <view class="currency-wrap">
        <view
          @click="handleSetCurrency(child, i)"
          class="currency-item fz15"
          v-for="(child, i) in currencyColumns"
          :key="i"
          :class="currencyIndex == i ? 'active' : ''"
        >
          <image class="currency-icon" :src="child.icon"></image>
          {{ child.name }}<view class="currency-tip fz13">({{ child.code }})</view>
        </view>
      </view>
    </common-popup>
  </view>
</template>

<script>
import { requestCurrencyList } from "../../../../../api/app";
import { requestAddWithDrawAddress } from "../../../../../api/user";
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
    };
  },
  mounted() {
    const { language } = uni.getSystemInfoSync();
    requestCurrencyList({ lang: language.replace("-", "_") }).then((res) => {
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
      requestAddWithDrawAddress({ ...this.formData, userId: this.userInfo.id }).then((res) => {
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
  },
};
</script>

<style lang="scss">
.page-wrap {
  .add-content {
    background: $uni-bg-color;
    padding: 32upx;
    box-sizing: border-box;
    .form-item {
      display: flex;
      align-items: center;
      border-radius: 24upx;
      /deep/ .input-container {
        width: 100%;
      }
      input {
        font-size: 28upx;
        outline: none;
        border: none;
        height: 112upx;
        line-height: 112upx;
        width: 100%;
      }
      image {
        width: 40upx;
        height: 40upx;
      }
    }
  }

  .currency-wrap {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 40upx;
    overflow: scroll;
    .currency-item {
      display: flex;
      align-items: center;
      margin: 0 48upx 20upx 48upx;
      padding: 32upx 20upx;
      border-radius: 24upx;
      box-shadow: rgba(0, 0, 0, 0.1) 0upx 4upx 8upx;
      transition: linear all 0.1s;
      .currency-icon {
        width: 56upx;
        height: 56upx;
        margin-right: 20upx;
      }
      .currency-tip {
        color: rgb(153, 153, 153);
        margin-left: 10upx;
      }
      &.active {
        background-color: $uni-color-primary;
        color: white;
        .currency-tip {
          color: white;
          margin-left: 10upx;
        }
      }
      .lang-con {
        height: 56upx;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}
</style>
