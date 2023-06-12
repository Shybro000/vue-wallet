<template>
  <view class="page-wrap">
    <custom-navbar title="红利兑换"></custom-navbar>
    <view class="top-wrap">
      <view class="br10 bonus-warp fz17 fw600"
        >我的红利 <view class="cpr fz20 fw bonus-num">{{ bonus }}</view></view
      >
      <view class="top-tip">
        <view class="percent-warp fz14">
          目前红利与
          <!-- <view class="coin cpr fz14"
            >{{ currentCoin.currencyName }}{{ currentCoin.currencyCode ? `(${currentCoin.currencyCode})` : "" }}
          </view> -->
          <view class="coin cpr fz14">{{ currentCoin.currencyName }} </view>
          的兑换比例为
        </view>
        <view class="percent-currencyCode fz14 fw600"
          >{{ proportion }} 红利 = 1 {{ currentCoin.currencyName
          }}{{ currentCoin.currencyCode ? `(${currentCoin.currencyCode})` : "" }}</view
        >
      </view>
    </view>
    <view class="bottom-wrap">
      <view class="bottom-title fz12 fw600">兑换红利</view>
      <view class="bottom-input" :class="isFocus ? 'focus' : ''">
        <input
          v-model.number="bonusValue"
          type="number"
          class="fz18 fw600"
          @input="numberChange($event)"
          @change="numberChange($event)"
          @focus="inputOnFocus"
          @blur="inputOnBlur"
        />
        <view class="input-tip fz15" @click="bonusValue = ''">
          可使用额度
          <view class="tip-num fz15">{{ bonus }}</view>
          <view class="input-btn">
            <image src="../../../../static/img/common/clear.webp"></image>
          </view>
        </view>
      </view>
      <view class="btn-wrap fz14">
        <view
          @click="handleSetValue(child)"
          class="btn-item row-center-center"
          v-for="(child, i) in percentArray"
          :key="i"
        >
          {{ child }}</view
        >
      </view>
      <common-button :disabled="!bonusValue" @click="handleExchangeBonus">确认兑换</common-button>
    </view>
    <common-modal type="success" title="红利兑换成功" :show.sync="modalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="modalShow = false"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import {
  requestBonusProportion,
  requestCheckBonus,
  requestExchangeBonus,
} from "../../../../api/bonus.js";
import commonButton from "../../../../component/common-button/common-button.vue";
export default {
  components: { commonButton },
  data() {
    return {
      percentArray: [100, 500, 1000, 5000, 10000, 50000],
      percentValue: null,
      isFocus: false,
      bonusValue: 0,
      proportion: 0,
      bonus: 0,
      modalShow: false,
    };
  },

  mounted() {
    this.handleGetBonusProportion();
    this.handleGetBonus();
  },
  computed: {
    currentCoin() {
      return this.$store.state.pocket.coinList[0];
    },
  },
  methods: {
    numberChange(e) {
      let val = e.target.value;
      let newVal = Math.min(Number(val), this.bonus);
      this.$nextTick(() => {
        this.bonusValue = newVal;
        e.target.value = newVal;
      });
    },
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    inputOnFocus() {
      this.isFocus = true;
    },
    inputOnBlur() {
      this.isFocus = false;
    },
    handleSetValue(value) {
      this.bonusValue = value;
    },
    handleGetBonusProportion() {
      requestBonusProportion({ currency: this.currentCoin.currencyCode }).then((res) => {
        const {
          code,
          data: { bonus },
        } = res;
        if (code != 200) return;
        this.proportion = bonus;
        console.log(res);
      });
    },
    handleGetBonus() {
      requestCheckBonus({
        userId: this.$store.state.user.userInfo.id,
      }).then((res) => {
        try {
          const {
            code,
            data: { bonus },
          } = res;
          if (code != 200) return;
          this.bonus = bonus;
          console.log(res);
        } catch (error) {
          console.log(error);
        }
      });
    },
    handleExchangeBonus() {
      requestExchangeBonus({
        userId: this.$store.state.user.userInfo.id,
        bonus: this.bonus,
        exchangeBonus: this.bonusValue,
      }).then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        this.modalShow = true;
        this.handleGetBonus();
        console.log(res);
      });
    },
  },
  computed: {
    currentCoin() {
      return this.$store.state.pocket.coinList[0];
    },
  },
  watch: {
    // bonusValue: {
    //   handler: function (newNum, oldNum) {
    //     if (newNum >= this.bonus) {
    //       this.bonusValue = this.bonus + 0;
    //     }
    //     // this.bonusValue = newNum;
    //   },
    //   immediate: true,
    //   deep: true,
    // },
  },
};
</script>

<style lang="scss" scoped>
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;

  .top-wrap {
    padding: 30upx 20upx;
    width: 100%;
    box-sizing: border-box;
    background-color: $uni-bg-color;
    border-bottom-left-radius: 40upx;
    border-bottom-right-radius: 40upx;
    .bonus-warp {
      height: 104upx;
      display: flex;
      align-items: center;
      box-shadow: 0 4upx 8upx 0 rgba(0, 0, 0, 0.1);
      padding: 32upx 30upx;
      box-sizing: border-box;
      .bonus-num {
        margin-left: 10upx;
      }
    }
    .top-tip {
      padding: 40upx 30upx 0 30upx;
      .percent-warp {
        display: flex;
        align-items: center;
        margin-bottom: 20upx;
        .coin {
          padding: 6upx 18upx;
          border-radius: 24upx;
          margin: 0 20upx;
          background-color: rgba(76, 158, 234, 0.1);
        }
      }
    }
  }
  .bottom-wrap {
    display: flex;
    flex-direction: column;
    margin: 20upx;
    padding: 40upx 30upx;
    border-radius: 40upx;
    padding-bottom: 0;
    background-color: $uni-bg-color;
    .bottom-title {
      margin-bottom: 40upx;
    }
    .bottom-input {
      border: 2upx solid rgba(187, 187, 187, 1);
      border-radius: 44upx;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 8upx 26upx;
      input {
        flex: 1;
      }
      .input-tip {
        display: flex;
        align-items: center;
        color: rgba(187, 187, 187, 1);
        .tip-num {
          margin: 0 2upx;
        }
        .input-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          image {
            width: 36upx;
            height: 36upx;
            margin-left: 8upx;
          }
        }
      }
      &.focus {
        border: 2upx solid $uni-color-primary;
      }
    }
    .btn-wrap {
      display: flex;
      flex-wrap: wrap;
      padding: 40upx 0 20upx 0;
      min-height: 160upx;
      .btn-item {
        width: calc(33% - 10upx);
        box-shadow: 0 4upx 8upx 0 rgba(0, 0, 0, 0.1);
        padding: 20upx 0;
        margin: 0 5upx;
        margin-bottom: 20upx;
        height: 80upx;
        box-sizing: border-box;
        border-radius: 10upx;
      }
    }
    .submit-btn {
      margin-bottom: 0;
      margin-top: 40upx;
    }
  }
}
</style>
