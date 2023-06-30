<template>
  <view class="page-wrap">
    <custom-navbar title="Exchange Bonus"></custom-navbar>
    <view class="top-wrap">
      <view class="bonus-warp">
        <view class="title fz12">My Bonus</view>
        <view class="fz14 bonus-num">{{ bonus }}</view>
      </view>
    </view>
    <view class="bottom-wrap">
      <view class="top-tip">
        <view class="percent-warp fz12">
          The current bonus
          <view class="coin fz10">{{ currentCoin.currencyCode }} </view>
          exchange rate is
        </view>
        <view class="percent-currencyCode fz14"
          >{{ proportion }} Bonus = 1 {{ currentCoin.currencyName
          }}{{ currentCoin.currencyCode ? `(${currentCoin.currencyCode})` : "" }}</view
        >
      </view>
      <view class="bottom-title fz12">Bonus Exchange</view>
      <view class="bottom-input" :class="isFocus ? 'focus' : ''">
        <input
          v-model.number="bonusValue"
          type="number"
          class="fz14"
          @input="numberChange($event)"
          @change="numberChange($event)"
          @focus="inputOnFocus"
          @blur="inputOnBlur"
        />
        <view class="input-tip fz12" @click="bonusValue = ''">
          Available bonus:
          <view class="tip-num fz12">{{ bonus }}</view>
          <view class="input-btn">
            <image src="../../../../static/img/common/clear.png"></image>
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
    </view>
    <view class="button_wrap">
      <view class="button_container">
        <common-button :disabled="!bonusValue" @click="handleExchangeBonus">Confirm</common-button>
      </view>
    </view>
    <common-modal type="success" title="红利兑换成功" :show.sync="modalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="modalShow = false"> Confirm </common-button>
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
export default {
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
    padding: 0 40upx;
    width: 100%;
    box-sizing: border-box;

    .bonus-warp {
      display: flex;
      flex-direction: column;
      justify-content: center;
      background-color: $uni-bg-color;
      border-radius: 16upx;
      padding: 32upx;
      box-sizing: border-box;
      height: 160upx;
      .title {
        color: $uni-text-color-grey;
        line-height: 36upx;
      }
      .bonus-num {
        margin-top: 12upx;
      }
    }
  }
  .bottom-wrap {
    display: flex;
    flex-direction: column;
    margin: 0 40upx;
    padding: 32upx;
    border-radius: 16upx;
    padding-bottom: 0;
    background-color: $uni-bg-color;
    box-sizing: border-box;
    margin-top: 28upx;
    .top-tip {
      color: $uni-text-color;
      .percent-warp {
        display: flex;
        align-items: center;
        margin-bottom: 32upx;
        color: $uni-text-color-grey;
        .coin {
          color: $uni-color-primary;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 72upx;
          padding: 0 24upx;
          border-radius: 6upx;
          margin: 0 30upx;
          background-color: rgba(25, 116, 254, 0.08);
        }
      }
    }
    .bottom-title {
      margin-top: 48upx;
      margin-bottom: 40upx;
      color: $uni-text-color-grey;
    }
    .bottom-input {
      border: 2upx solid #e5e7eb;
      border-radius: 16upx;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 8upx 24upx;
      height: 92upx;
      box-sizing: border-box;
      input {
        flex: 1;
      }
      .input-tip {
        display: flex;
        align-items: center;
        color: $uni-text-color-grey;
        height: 100%;

        .tip-num {
          margin: 0 2upx;
        }
        .input-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          width: 40upx;
          image {
            width: 24upx;
            height: 24upx;
            margin-left: 16upx;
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
      padding: 28upx 0 10upx 0;
      justify-content: space-between;
      .btn-item {
        width: 186upx;
        padding: 20upx 0;
        margin: 0 5upx;
        margin-bottom: 24upx;
        height: 80upx;
        box-sizing: border-box;
        border-radius: 19upx;
        background-color: #fafafa;
        color: #666666;
      }
    }
    .submit-btn {
      margin-bottom: 0;
      margin-top: 40upx;
    }
  }
  .button_wrap {
    position: fixed;
    bottom: 72upx;
    width: 100%;
    .button_container {
      width: 100%;
      padding: 0 40upx;
      box-sizing: border-box;
    }
  }
}
</style>
