<template>
  <view class="page-wrap">
    <custom-navbar title="VIP特权" :isGoBack="false" :isNotice="true"> </custom-navbar>
    <view class="page-container">
      <view class="top-card">
        <view class="card-top">
          <view class="card-top-l">
            <view class="card-top-l-lvl">
              <image src="../../../../static/img/common/crown.png"></image>
              <view class="card-top-l-lvl-text fz12 fw">VIP{{ userInfo.level }}</view>
            </view>
            <view class="card-top-l-text fw fz16">
              {{ userInfo.loginName }}
            </view>
          </view>
          <view class="card-top-r">
            <view class="progress-l">V{{ userInfo.level }}</view>
            <view class="progress-c">
              <view class="progress-c-w" :style="{ width: handleCompute() }"></view>
            </view>
            <view class="progress-r">V{{ userInfo.level + 1 }}</view>
          </view>
        </view>
        <view class="card-bottom">
          <view class="card-bottom-text-wrap">
            <view class="card-bottom-text fz14 fw"
              >升级还需{{ vipInfo.rechargeDiffer }}存款和{{ vipInfo.betDiffer }}有效投注</view
            >
            <view class="card-bottom-tip fz13">
              升级提示：当充值和有效投注依系统判定达标，将实时晋级/保级，晋级成功后每90天计算降级
            </view>
          </view>
          <view class="card-bottom-btn-wrap">
            <view class="card-bottom-btn fz16">立即充值</view>
            <view class="card-bottom-btn fz16">前往投注</view>
          </view>
        </view>
      </view>
      <view class="btn-group-wrap">
        <view class="btn-group-title fw fz16">当前福利</view>
        <view class="btn-group-container">
          <view class="btn-group-btn" v-for="(child, i) in vipInfo.userAwardList" :key="i">
            <view class="btn-group-btn-name fz14">
              {{
                child.type == "UPGRADE"
                  ? "晋级红包"
                  : child.type == "MONTHLY"
                  ? "每月红包"
                  : child.type == "BIRTHDAY"
                  ? "生日红包"
                  : "专属豪礼"
              }}</view
            >
            <view class="btn-icon-wrap">
              <view class="btn-icon-text fw fz18" v-if="child.countShow">{{ child.amount }}</view>
              <image :src="child.type != 'CUSTOM' ? coinImg : giftImg" class="btn-group-btn-icon" />
            </view>
            <view class="btn-group-btn-tip fz11">{{ child.tip ? child.tip : "暂无" }}</view>
          </view>
        </view>
      </view>
      <view class="benefit-wrap" v-if="vipList.length > 0">
        <view class="benefit-title fz16 fw">极致尊贵 立即解锁</view>
        <view class="scrollbar">
          <view
            class="scrollbar-item fz14"
            :class="i == vipActiveIndex ? 'active' : ''"
            @click="handleCheckoutVip(i)"
            v-for="(child, i) in vipList"
            :key="child.id"
            >{{ child.name }}</view
          >
        </view>
        <view class="welfare-wrap">
          <view class="welfare-title fw fz14">专属福利</view>
          <view class="welfare-table">
            <view class="welfare-table-item fw fz12">
              <view class="welfare-table-item-l">晋级积分</view>
              <view class="welfare-table-item-r">
                {{ $formatMoney(vipList[vipActiveIndex].awardUpgrade) }}
              </view>
            </view>
            <view class="welfare-table-item fw fz12">
              <view class="welfare-table-item-l">每月红包</view>
              <view class="welfare-table-item-r">
                {{ $formatMoney(vipList[vipActiveIndex].awardMonthly) }}
              </view>
            </view>
            <view class="welfare-table-item fw fz12">
              <view class="welfare-table-item-l">生日积分</view>
              <view class="welfare-table-item-r">
                {{ $formatMoney(vipList[vipActiveIndex].awardBirthday) }}
              </view>
            </view>
            <view class="welfare-table-item fw fz12">
              <view class="welfare-table-item-l">专属豪礼</view>
              <view class="welfare-table-item-r">
                {{
                  vipList[vipActiveIndex].awardCustom == 0
                    ? "X"
                    : $formatMoney(vipList[vipActiveIndex].awardCustom)
                }}</view
              >
            </view>
          </view>
          <view class="welfare-btn-row fz12 fw">
            发放的红利可至<view class="btn" @click="handleOnNavToPocket">我的钱包</view>进行兑换
          </view>
        </view>
        <view class="welfare-wrap">
          <view class="welfare-title fw fz14">解锁条件</view>
          <view class="welfare-table">
            <view class="welfare-table-item fw fz12">
              <view class="welfare-table-item-l">累计存款</view>
              <view class="welfare-table-item-r">
                {{ $formatMoney(vipList[vipActiveIndex].conditionRecharge) }}
              </view>
            </view>
            <view class="welfare-table-item fw fz12">
              <view class="welfare-table-item-l">流水要求</view>
              <view class="welfare-table-item-r">
                {{ $formatMoney(vipList[vipActiveIndex].conditionFlow) }}
              </view>
            </view>
            <view class="welfare-table-item fw fz12">
              <view class="welfare-table-item-l">保级流水(90天)</view>
              <view class="welfare-table-item-r">
                {{ $formatMoney(vipList[vipActiveIndex].conditionProtectFlow) }}
              </view>
            </view>
          </view>
        </view>
        <view class="welfare-wrap">
          <view class="welfare-title fw fz14">积分换算规则</view>
          <view class="welfare-table">
            <view class="welfare-table-item fw fz12" v-for="(child, i) in vipRuleList" :key="i">
              <view class="welfare-table-item-l">1 {{ child.name }}</view>
              <view class="welfare-table-item-r"> {{ $formatMoney(child.score) }} 积分 </view>
            </view>
          </view>
        </view>
        <view class="vipRulesContext">
          <view class="vipRulesTitle fw fz16">{{ vipRule.title }}</view>
          <rich-text class="vipRulesText fz12 fw" :nodes="vipRule.content"></rich-text>
          <!-- <view class="vipRulesText">{{ vipRule.content }}</view> -->
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import {
  requestVIPList,
  requestScoreRules,
  requestVIPRules,
  requestVIPLevel,
  requestGeTReward,
} from "../../../../api/vip.js";
import commonLine from "../../../../component/common-line/common-line.vue";
let unclaimed_gift = require("../../../../static/img/common/unclaimed_gift.png");
let unclaimed_coin = require("../../../../static/img/common/unclaimed_coin.png");

export default {
  components: { commonLine },
  data() {
    return {
      coinImg: unclaimed_coin,
      giftImg: unclaimed_gift,
      vipList: [],
      vipActiveIndex: 0,
      vipRuleList: [],
      vipRule: {},
      vipInfo: {},
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
  },

  onShow() {
    this.handleRequestScoreRules();
    this.handleRequestVipList();
    this.handleRequestVipRules();
    this.handleRequestUserLevel();
  },
  mounted() {},

  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleRequestVipList() {
      requestVIPList().then((res) => {
        console.log(res);
        const { code, data } = res;
        if (code != 200) return;
        this.vipList = data;
      });
    },
    handleRequestScoreRules() {
      requestScoreRules({ lang: "en" }).then((res) => {
        console.log(res);
        const { code, data } = res;
        if (code != 200) return;
        this.vipRuleList = data;
      });
    },
    handleRequestVipRules() {
      requestVIPRules({ lang: "en" }).then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        this.vipRule = data;
        // console.log(res);
      });
    },
    handleRequestUserLevel() {
      requestVIPLevel().then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        console.log(data);
        this.vipInfo = data;
        console.log(res);
      });
    },
    handleCollectReward() {
      requestGeTReward();
    },
    handleCheckoutVip(index) {
      this.vipActiveIndex = index;
    },
    handleOnNavToPocket() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/pocket",
      });
    },
    handleCompute() {
      let info = this.vipInfo;
      let betPercent = (info.betDemand - info.betDiffer) / info.betDemand;
      let rechargePercent = (info.rechargeDemand - info.rechargeDiffer) / info.rechargeDemand;
      return `${((betPercent + rechargePercent) / 2) * 100}%`;
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;

  .page-container {
    padding: 20upx;
    display: flex;
    flex-direction: column;
    .top-card {
      display: flex;
      flex-direction: column;
      background-color: $uni-bg-color;
      .card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20upx;
        padding-right: 0;
        border-bottom: 2upx solid rgba(153, 153, 153, 0.3);
        .card-top-l {
          display: flex;
          align-items: center;
          .card-top-l-lvl {
            display: flex;
            align-items: center;
            border-radius: 24upx;
            height: 100upx;
            min-width: 100upx;
            justify-content: center;
            background-color: $uni-color-primary;
            flex-direction: column;
            color: white;
            image {
              width: 40upx;
              height: 40upx;
              margin-bottom: 6upx;
            }
          }
          .card-top-l-text {
            color: $uni-color-primary;
            margin-left: 20upx;
          }
        }
        .card-top-r {
          margin-left: 40upx;
          flex: 1;
          border-bottom-left-radius: 200upx;
          border-bottom-right-radius: 0;
          border-top-left-radius: 200upx;
          border-top-right-radius: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 2px 2px 6px 0 rgba(0, 0, 0, 0.1);
          height: 80upx;
          padding: 0 30upx;
          font-size: 24upx;
          font-weight: 600;
          .progress-c {
            width: 100%;
            background-color: rgba(238, 238, 238, 1);
            border-radius: 10upx;
            height: 20upx;
            margin: 0 8upx;
            overflow: hidden;
            .progress-c-w {
              height: 20upx;
              background-color: $uni-color-primary;
            }
          }
        }
      }
      .card-bottom {
        display: flex;
        flex-direction: column;
        padding: 40upx 20upx 30upx 20upx;
        .card-bottom-text-wrap {
          display: flex;
          flex-direction: column;
          .card-bottom-tip {
            margin-top: 10upx;
            color: rgba(102, 102, 102, 0.8);
            line-height: 30upx;
          }
        }
        .card-bottom-btn-wrap {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 20upx;
          color: $uni-color-primary;
          .card-bottom-btn {
            border-radius: 10upx;
            border-style: none;
            box-sizing: border-box;
            display: flex;
            height: 90upx;
            justify-content: center;
            min-width: 140upx;
            outline: none;
            user-select: none;
            width: 100%;
            align-items: center;
            background-color: rgba(255, 255, 255, 1);
            box-shadow: 4upx 4upx 12upx 0 rgba(0, 0, 0, 0.1);
          }
          .card-bottom-btn:first-of-type {
            margin-right: 10upx;
          }
        }
      }
    }
    .btn-group-wrap {
      display: flex;
      flex-direction: column;
      .btn-group-title {
        padding: 30upx 0 30upx 0;
        border-bottom: 2upx solid rgba(221, 221, 221, 1);
      }
      .btn-group-container {
        display: flex;
        align-items: center;
        overflow-x: auto;
        padding-top: 20upx;
        margin-bottom: 30upx;
        .btn-group-btn {
          align-items: center;
          background-color: white;
          border-radius: 20upx;
          color: rgb(51, 51, 51);
          display: flex;
          flex-direction: column;
          padding: 30upx 0 14upx;
          width: auto;
          margin-right: 10upx;
          .btn-icon-wrap {
            position: relative;
            width: 120upx;
            height: 124upx;
            display: flex;
            align-items: center;
            justify-content: center;
            .btn-group-btn-icon {
              width: 120upx;
              height: 124upx;
              position: absolute;
              left: 0;
              top: 0;
            }
            .btn-icon-text {
              z-index: 1;
              color: white;
            }
          }
          .btn-group-btn-tip {
            border-radius: 16upx;
            color: white;
            // font-size: 10px;
            height: 48upx;
            letter-spacing: 0;
            padding: 0;
            background-color: rgba(221, 221, 221, 1);
            line-height: 48upx;
            width: 170upx;
            transform: scale(0.75);
            text-align: center;
          }
        }
      }
    }
    .benefit-wrap {
      display: flex;
      flex-direction: column;
      background-color: white;
      padding: 30upx 0;
      border-radius: 10upx;
      .benefit-title {
        color: rgb(58, 58, 58);
        padding: 0 20upx;
        padding-bottom: 60upx;
      }
      .scrollbar {
        overflow-x: scroll;
        display: flex;
        border-bottom: 2upx solid rgba(221, 221, 221, 1);
        .scrollbar-item {
          width: 100upx;
          height: 64upx;
          padding: 0 20upx;
          font-weight: 400;
          text-align: center;
          color: rgb(153, 153, 153);
          line-height: 64upx;
          margin: 0 20upx;
          border-bottom: 4upx solid transparent;
          &.active {
            color: $uni-color-primary;
            border-color: $uni-color-primary;
          }
        }
      }
      .welfare-wrap {
        margin: 30upx 15upx 0 15upx;
        .welfare-title {
          margin-bottom: 20upx;
        }
        .welfare-table {
          display: flex;
          flex-direction: column;
          border: 2upx solid rgb(221, 221, 221);
          border-radius: 10upx;
          color: rgb(102, 102, 102);
          .welfare-table-item {
            display: flex;
            align-items: center;
            border-bottom: 2upx solid rgb(221, 221, 221);
            .welfare-table-item-l {
              border-right: solid 2upx rgb(221, 221, 221);
              width: 40%;
              line-height: 24upx;
              padding: 24upx 0;
              text-align: center;
            }
            .welfare-table-item-r {
              flex: 1;
              text-align: center;
            }
          }
          .welfare-table-item:last-of-type {
            border: none;
          }
        }
        .welfare-btn-row {
          display: flex;
          align-items: center;
          margin-top: 24upx;
          color: rgb(102, 102, 102);
          .btn {
            border-color: $uni-color-primary;
            border-radius: 44upx;
            border-style: solid;
            border-width: 2upx;
            color: $uni-color-primary;
            cursor: pointer;
            margin: 0 10upx;
            padding: 12upx 26upx;
          }
        }
      }
      .vipRulesContext {
        display: flex;
        flex-direction: column;
        margin-top: 20upx;
        .vipRulesTitle {
          color: rgb(51, 51, 51);
          padding: 30upx 20upx;
          border-bottom: 2upx solid rgb(221, 221, 221);
        }
        .vipRulesText {
          padding: 40upx 20upx 0;
          color: rgb(102, 102, 102);
        }
      }
    }
  }
}
</style>
