<template>
  <view class="page-wrap">
    <view class="body">
      <custom-navbar :title="$t('mine.Affiliate')"> </custom-navbar>
      <view class="push-content">
        <view class="step-bar">
          <view :class="state >= 0 ? 'isStep' : ''"></view>
          <view :class="state >= 1 ? 'isStep' : ''"></view>
          <view :class="state >= 2 ? 'isStep' : ''"></view>
        </view>
        <view class="content" v-if="state === 0">
          <view class="tips">
            <view class="title fz12"> SMS Verification </view>
            <view class="tips-input">
              <view class="selected" @click="popShow = !popShow">
                <view class="num fz14">+{{ checked.code }}</view>
                <image
                  mode="widthFix"
                  class="code-icon"
                  src="../../../../../static/img/common/down.png"
                ></image>
              </view>
              <input
                class="input"
                placeholder="Phone number"
                placeholder-class="number fz14"
                v-model="formData0.number"
              />
            </view>
          </view>
          <view class="tips">
            <view class="title fz12"> Verification Code </view>
            <view class="tips-input">
              <input
                class="input"
                placeholder="Verification Code"
                placeholder-class="number fz14"
                v-model="formData0.code"
              />
              <common-button class="input-btn fz12" @click="handleSendCode"
                >Send</common-button
              >
            </view>
          </view>
        </view>
        <view class="content" v-if="state === 1">
          <view class="head-title fz14">Create Account</view>
          <view class="tips">
            <view class="title fz12"> SMS Verification </view>
            <custom-input
              title="Account"
              v-model="formData.account"
            ></custom-input>
          </view>
          <view class="tips">
            <view class="title fz12"> Login Password </view>
            <custom-input
              title="Login Password"
              eye
              @focus="inputFocus"
              @blur="inputBlur"
              type="password"
              v-model="formData.password"
              :error="newPasswordError"
              tip="请妥善保管您的密码，以避免外流产生风险"
              errorTip="顺序数字和字母超过5位"
            >
              <template v-slot:extra>
                <view class="progress-wrap" :class="extraShow ? '' : 'hide'">
                  <view class="progress">
                    <view
                      class="progress-content"
                      :class="
                        tipDataL == 1
                          ? 'progress-red'
                          : tipDataL == 2
                          ? 'progress-yellow'
                          : tipDataL == 3
                          ? 'progress-green'
                          : ''
                      "
                    ></view>
                  </view>
                  <view class="tips-wrap">
                    <view class="tips-item">
                      <image
                        :src="tipData.tip1flag ? checkedImg : notCheckedImg"
                      ></image>
                      <view class="tips-text fz12">at least 8 characters</view>
                    </view>
                    <view class="tips-item">
                      <image
                        :src="tipData.tip2flag ? checkedImg : notCheckedImg"
                      ></image>

                      <view class="tips-text fz12"
                        >Combination of alphanumeric.Not include symbols</view
                      >
                    </view>
                    <view class="tips-item">
                      <image
                        :src="tipData.tip3flag ? checkedImg : notCheckedImg"
                      ></image>
                      <view class="tips-text fz12"
                        >at least 3 different characters</view
                      >
                    </view>
                  </view>
                </view>
              </template>
            </custom-input>
          </view>
          <view class="tips">
            <view class="title fz12"> Confirm Password </view>
            <custom-input
              title="Confirm Password"
              eye
              type="password"
              v-model="formData.confirmPwd"
              :error="confirmPwdError"
              errorTip="再次输入密码-两次输入不一致"
            ></custom-input>
          </view>
          <view class="tips">
            <view class="title fz12">Set a 6-digit withdrawal password</view>
            <custom-input
              title="Set a 6-digit withdrawal password"
              eye
              type="password"
              v-model="formData.digitPassword"
              :error="digitError"
              :maxlength="6"
              errorTip="Set 6-digit for numbers please"
            ></custom-input>
          </view>
          <view class="tips">
            <view class="title fz12">Confirm Withdrawal Password</view>
            <custom-input
              title="Confirm Withdrawal Password"
              eye
              type="password"
              v-model="formData.confirmDrawPwd"
              :maxlength="6"
              :error="digitPwdError"
              errorTip="再次输入提款密码-两次输入不一致"
            ></custom-input>
          </view>
          <view class="tips">
            <view class="title fz12"> Currency</view>
            <view @click="currencyShow = true" class="form-item">
              <custom-input
                title="Please choose Currency"
                v-model="formData.currency"
                :disabled="true"
              >
                <template v-slot:rightIcon>
                  <image
                    mode="widthFix"
                    class="icon"
                    :src="downImg"
                  ></image> </template
              ></custom-input>
            </view>
          </view>
        </view>
        <view class="content" v-if="state === 2">
          <view class="head-title">Enter Information</view>
          <view class="tips">
            <view class="title fz12"> Real Name （Required）</view>
            <custom-input
              title="Real Name"
              :required="true"
              v-model="formData1.name"
            ></custom-input>
          </view>
          <view class="tips">
            <view class="title fz12"> Email （Required） </view>
            <custom-input
              title="Email （Required） "
              :required="true"
              v-model="formData1.email"
            ></custom-input>
          </view>
          <view class="tips">
            <view @click="currencyShow = true" class="line-item form-item">
              <custom-input
                title="Line"
                v-model="formData1.Line"
                :disabled="true"
              >
                <template v-slot:rightIcon>
                  <image
                    mode="widthFix"
                    class="icon"
                    :src="downImg"
                  ></image> </template
              ></custom-input>
              <common-button class="btn">Add</common-button>
            </view>
          </view>
          <view class="tips">
            <view class="uni-textarea">
              <textarea
                v-model="formData1.exit"
                placeholder-style="color: #999999;"
                placeholder="Please describe your methods of promotion(optional)"
              />
            </view>
          </view>
          <view class="tips">
            <view class="tips-select">
              <image
                class="select-icon"
                @click="formData1.Agreement = !formData1.Agreement"
                :src="formData1.Agreement ? checkedImg : notCheckedImg"
              ></image>
              <view class="agreement fz14"
                >I am at least 18 years of age and I have read the terms &
                conditions.<span>Account Opening Agreement</span></view
              >
            </view>
          </view>
        </view>
      </view>
    </view>
    <common-popup :duration="300" size="lg" :show.sync="popShow" title="区码">
      <view class="search-wrap">
        <custom-input
          @input="handleFilterArray"
          v-model="searchValue"
          pre
          title="请输入国家或区码"
        ></custom-input>
      </view>
      <view class="scroll-wrap">
        <view v-show="!searchValue" class="list-anchor">
          <view
            @click="handleScrollToWrap(child)"
            class="anchor-item fz12"
            :class="activeAnchorIndex == i ? 'active' : ''"
            v-for="(child, i) in anchorList"
            :key="i"
            >{{ child.initial == "常用" ? "常" : child.initial }}</view
          >
        </view>
        <scroll-view
          scroll-with-animation="true"
          :scroll-into-view="wrapId"
          scroll-y
          class="content-wrap"
          @scroll="scrollAnchor"
        >
          <view
            v-show="!searchValue"
            class="list-wrap"
            :id="child.initial"
            v-for="(child, i) in countryList"
            :key="i"
          >
            <view class="list-title fz16">{{ child.initial }}</view>
            <view
              @click="handleSetCode(childInner)"
              class="list-item"
              :class="checked.code == childInner.code ? 'active' : ''"
              v-for="(childInner, j) in child.items"
              :key="j"
            >
              <image :src="childInner.icon" class="icon"></image>
              <view class="name">{{ childInner.name }}</view>
              <view class="code">(+{{ childInner.code }})</view>
            </view>
          </view>
          <view
            v-show="searchValue"
            class="list-wrap search"
            :id="child.title"
            v-for="(child, i) in showCountryList"
            :key="i + 100"
          >
            <!-- <view class="list-title fz16">{{ child.title }}</view> -->
            <view
              @click="handleSetCode(child)"
              class="list-item"
              :class="checked.code == child.code ? 'active' : ''"
            >
              <image :src="child.icon" class="icon"></image>
              <view class="name">{{ child.name }}</view>
              <view class="code">(+{{ child.code }})</view>
            </view>
          </view>
        </scroll-view>
      </view>
    </common-popup>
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
    <view class="btn">
      <common-button @click="handleNext" :disabled="isDisabled">{{
        state == 2 ? "Create Account" : "Next"
      }}</common-button>
    </view>
  </view>
</template>

<script>
import {
  requestCountryCode,
  requestCurrencyList,
} from "../../../../../api/app";
import customInput from "../../../../../component/custom-input/custom-input.vue";
const notCheckedImg = require("../../../../../static/img/checkbox/not_select.png");
const checkedImg = require("../../../../../static/img/checkbox/select.png");
const selectedImg = require("../../../../../static/img/checkbox/selected.png");
const downImg = require("../../../../../static/img/common/downArrow.png");
export default {
  components: { customInput },
  data() {
    return {
      currencyColumns: [],
      currencyShow: false,
      state: 0,
      formData0: {
        number: "",
        code: "",
      },
      formData: {
        account: "",
        password: "",
        confirmPwd: "",
        currency: "",
        confirmDrawPwd: "",
        digitPassword: "",
      },
      formData1: {
        name: "",
        email: "",
        exit: "",
        Line: "",
        Agreement: false,
      },
      tipData: {
        tip1flag: null,
        tip2flag: null,
        tip3flag: null,
      },
      tipDataL: 0,
      currencyIndex: "",
      extraShow: false,
      newPasswordError: false,
      isDisabled: true,
      checkedImg: checkedImg,
      selectedImg: selectedImg,
      notCheckedImg: notCheckedImg,
      confirmPwdError: false,
      digitError: false,
      digitPwdError: false,
      downImg: downImg,
      showCountryList: [],
      activeAnchorIndex: 0,
      countryList: [],
      searchValue: "",
      wrapId: "",
      checked: {},
      anchorList: [],
      popShow: false,
    };
  },
  mounted() {
    const { language } = uni.getSystemInfoSync();
    requestCurrencyList({ lang: language.replace("-", "_") }).then((res) => {
      const { code, data } = res;
      if (code != 200) return;
      this.currencyColumns = data;
    });
    this.handleGetCountryCode();
  },
  watch: {
    formData0: {
      handler(newVal) {
        this.handleCommonBtnDisabled(newVal);
      },
      immediate: true,
      deep: true,
    },
    formData: {
      handler(newVal) {
        this.handleCommonBtnDisabled(newVal);

        if (newVal.password.length >= 8) {
          this.tipData.tip1flag = true;
        } else {
          this.tipData.tip1flag = false;
        }
        /* 只有英文和数字，没有特殊符号 */
        const reg1 = /^[a-zA-Z0-9]+$/;
        if (reg1.test(newVal.password) && newVal.password.length > 1) {
          this.tipData.tip2flag = true;
        } else {
          this.tipData.tip2flag = false;
        }
        /* 至少包含三个不同字符 */
        if (newVal.password.length >= 3) {
          let set = new Set(newVal.password);
          if (set.size >= 3) {
            this.tipData.tip3flag = true;
          } else {
            this.tipData.tip3flag = false;
          }
        } else {
          this.tipData.tip3flag = false;
        }
        /* 顺序数字是否超过五位 */
        if (newVal.password.length >= 5) {
          let flag = this.hasConsecutiveChars(newVal.password);
          this.newPasswordError = flag;
        }

        if (
          newVal.confirmPwd &&
          newVal.password &&
          newVal.confirmPwd.length > 2
        ) {
          if (newVal.confirmPwd != newVal.password) {
            this.confirmPwdError = true;
          } else {
            this.confirmPwdError = false;
          }
        }
        // 提款密码 只能是数字
        const reg2 = /^[0-9]+$/;
        if (newVal.digitPassword.length > 1) {
          this.digitError =
            !reg2.test(newVal.digitPassword) || newVal.digitPassword.length < 6;
        }
        // 提款密码 是否一致
        if (newVal.confirmDrawPwd.length > 1) {
          this.digitPwdError = newVal.digitPassword != newVal.confirmDrawPwd;
        }
      },
      immediate: true,
      deep: true,
    },
    formData1: {
      handler(newVal) {
        this.handleCommonBtnDisabled(newVal);
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    handleCommonBtnDisabled(payload) {
      const state = Object.values(payload).every(
        (v) => v !== false && v !== ""
      );
      this.isDisabled = !state;
    },
    handleSetCurrency(payload, index) {
      this.currencyIndex = index;
      this.formData.currency = payload.code;
      this.currencyShow = false;
    },
    scrollAnchor(e) {
      const {
        detail: { scrollTop },
      } = e;
      let activeIndex = this.anchorList.findIndex((item) => {
        return item.top > scrollTop;
      });
      this.activeAnchorIndex = activeIndex;
    },
    handleScrollToWrap(payload) {
      this.wrapId = payload.title;
    },
    inputFocus() {
      this.extraShow = true;
    },
    inputBlur() {
      this.extraShow = false;
    },
    hasConsecutiveChars(str) {
      const regex = /([a-zA-Z0-9]){5,}/g;
      const matches = str.match(regex);
      if (matches) {
        for (let i = 0; i < matches.length; i++) {
          const match = matches[i];
          for (let j = 0; j < match.length - 4; j++) {
            if (match.charCodeAt(j + 4) - match.charCodeAt(j) === 4) {
              return true;
            }
          }
        }
      }
      return false;
    },
    handleGetCountryCode() {
      requestCountryCode({ lang: "en" }).then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        console.log(data);
        this.countryList = data;
        let anchorList = [];
        let array = [];
        for (let i = 0; i < this.countryList.length; i++) {
          anchorList.push({ initial: this.countryList[i].initial });
          array.push(...this.countryList[i].items);
        }
        this.anchorList = anchorList;
        this.singleCountryList = array;
        this.showCountryList = array;
      });
    },
    handleFilterArray(payload) {
      this.showCountryList = this.handleQuery(this.singleCountryList, payload);
    },
    handleQuery(arr, value) {
      let result = arr.filter((v) =>
        Object.values(v).some((v) => new RegExp(value + "").test(v))
      );
      return this.handleUnique(result);
    },
    handleUnique(arr) {
      const res = new Map();
      return arr.filter((arr) => !res.has(arr.code) && res.set(arr.code, 1));
    },
    handleSetCode(payload) {
      this.popShow = false;
      this.checked = payload;
    },
    handleSendCode() {},
    handleNext() {
      if (this.state == 2) {
        const list = {
          ...this.formData,
          ...this.formData0,
          ...this.formData1,
        };
        console.log(list);
      } else {
        this.state += 1;
      }
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 0 40upx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  .body {
    width: 100%;
    .push-content {
      .step-bar {
        width: 100%;
        height: 72upx;
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        view {
          width: 208upx;
          height: 8upx;
          border-radius: 4upx;
          background-color: $uni-color-primary;
          opacity: 0.1;
        }
        .isStep {
          opacity: 1;
        }
      }
      .content {
        width: 100%;
        box-sizing: border-box;
        border-radius: 16upx;
        background: $uni-bg-color;
        padding: 32upx;
        .head-title {
          line-height: 40upx;
          font-weight: 400;
          margin-bottom: 40upx;
        }
        .tips {
          .uni-textarea {
            border: 1upx solid $uni-color-ccc;
            border-radius: 16upx;
            box-sizing: border-box;
            padding: 28upx;
            /deep/ .uni-textarea-placeholder {
              box-sizing: border-box;
              width: 550upx;
            }
          }
          .tips-select {
            width: 100%;
            display: flex;
            justify-content: space-between;
            .select-icon {
              width: 44upx;
              height: 44upx;
              margin-right: 24upx;
            }
            .agreement {
              width: 538upx;
              color: $uni-text-color-grey;
              line-height: 36upx;
              font-weight: 400;
              span {
                color: $uni-color-primary;
              }
            }
          }

          &:nth-of-type(2n + 1) {
            margin-bottom: 40upx;
          }
          .line-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            .input-container {
              width: 380upx;
            }
            .btn {
              width: 202upx;
              height: 92upx;
              margin-bottom: 30upx;
            }
          }
          .form-item {
            .icon {
              width: 24upx;
            }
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
          .title {
            line-height: 36upx;
            color: $uni-text-color-grey;
            font-weight: 400;
            margin-bottom: 20upx;
          }

          .tips-input {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            height: 92upx;
            border-radius: 16upx;
            border: 1upx solid $uni-color-ccc;
            .selected {
              flex: 1;
              display: flex;
              justify-content: space-evenly;
              align-items: center;
              color: #292929;
              font-weight: 400;
              .code-icon {
                width: 24upx;
              }
            }

            .input {
              width: 450upx;
              height: 40upx;
              border-left: 2upx solid $uni-color-ccc;
              box-sizing: border-box;
              padding: 0 23upx;
            }
            .number {
              color: $uni-text-color-grey;
              line-height: 40upx;
              font-weight: 400;
            }
            .input-btn {
              width: 104upx;
              height: 60upx;
              margin: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              margin-right: 24upx;
            }
          }
        }

        .tips:last-of-type {
          .tips-input {
            justify-content: space-between;
          }
          .input {
            border-left: 0;
          }
        }
      }
    }
  }
  .btn {
    width: 100%;
    margin-bottom: 40upx;
  }
}
</style>
