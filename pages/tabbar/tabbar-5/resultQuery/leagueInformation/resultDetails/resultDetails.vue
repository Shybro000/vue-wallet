<template>
  <view class="page-wrap">
    <view class="result-header">
      <custom-navbar :title="$t('mine.resultDetails')"> </custom-navbar>
      <view class="match-header">
        <view class="match-score">
          <view class="match-team">
            <view class="country-view">
              <image
                class="country-icon"
                src="../../../../../../static/img/common/icon68.png"
              />
            </view>

            <view class="fz10">菲尼克斯太阳</view>
          </view>
          <view class="match-board">
            <view class="match-total">
              <view class="score-board fz22">129</view>
              <view class="versus fz6">VS</view>
              <view class="score-board fz22">124</view>
            </view>
            <view class="match-dateTime fz12">{{
              new Date().toLocaleString()
            }}</view>
          </view>
          <view class="match-team">
            <view class="country-view">
              <image
                class="country-icon"
                src="../../../../../../static/img/common/icon68.png"
              />
            </view>

            <view class="fz10">丹佛掘金</view>
          </view>
        </view>
      </view>
      <view class="match-rule" v-if="leagueParams['leagueType'] !== 'footBall'">
        <view class="match-league fz12">NBA美国职业篮球联赛</view>
        <view class="rule" v-if="leagueParams['leagueType'] !== 'baseBall'">
          <view class="rule-title fz12">{{
            leagueParams["leagueType"] === "basketBall"
              ? "1Q"
              : $t("mine.firstSet")
          }}</view>
          <view class="rule-title fz12">{{
            leagueParams["leagueType"] === "basketBall"
              ? "2Q"
              : $t("mine.secondSet")
          }}</view>
          <view class="rule-title fz12">{{
            leagueParams["leagueType"] === "basketBall"
              ? "3Q"
              : $t("mine.thirdSet")
          }}</view>
          <view class="rule-title fz12">{{
            leagueParams["leagueType"] === "basketBall"
              ? "4Q"
              : $t("mine.fourthSet")
          }}</view>
          <view class="rule-title fz12">{{
            leagueParams["leagueType"] === "basketBall"
              ? $t("mine.OT")
              : $t("mine.fifthSet")
          }}</view>
        </view>
        <view
          :class="[
            'rule fz12',
            leagueParams['leagueType'] === 'baseBall' ? 'baseBall' : '',
          ]"
          v-if="leagueParams['leagueType'] === 'baseBall'"
        >
          <view class="rule-title">1</view>
          <view class="rule-title">2</view>
          <view class="rule-title">3</view>
          <view class="rule-title">4</view>
          <view class="rule-title">5</view>
          <view class="rule-title">6</view>
          <view class="rule-title">7</view>
          <view class="rule-title">8</view>
          <view class="rule-title">9</view>
          <view class="rule-title">{{ $t("mine.OT") }}</view>
        </view>
      </view>
      <view
        class="match-scoreBoard"
        v-if="leagueParams['leagueType'] !== 'footBall'"
      >
        <view class="match-container">
          <view class="match-league fz14">费城76人</view>
          <view
            class="rule fz12"
            v-if="leagueParams['leagueType'] !== 'baseBall'"
          >
            <view class="rule-title">24</view>
            <view class="rule-title">58</view>
            <view class="rule-title">64</view>
            <view class="rule-title">45</view>
            <view class="rule-title">8</view>
          </view>
          <view
            :class="[
              'rule fz12',
              leagueParams['leagueType'] === 'baseBall' ? 'baseBall' : '',
            ]"
            v-if="leagueParams['leagueType'] === 'baseBall'"
          >
            <view class="rule-title">1</view>
            <view class="rule-title">0</view>
            <view class="rule-title">0</view>
            <view class="rule-title">2</view>
            <view class="rule-title">4</view>
            <view class="rule-title">0</view>
            <view class="rule-title">0</view>
            <view class="rule-title">0</view>
            <view class="rule-title">2</view>
            <view class="rule-title">-</view>
          </view>
        </view>
        <view class="match-container">
          <view class="match-league fz14">波士顿凯尔特人</view>
          <view
            class="rule fz12"
            v-if="leagueParams['leagueType'] !== 'baseBall'"
          >
            <view class="rule-title">22</view>
            <view class="rule-title">54</view>
            <view class="rule-title">22</view>
            <view class="rule-title">41</view>
            <view class="rule-title">9</view>
          </view>
          <view
            :class="[
              'rule fz12',
              leagueParams['leagueType'] === 'baseBall' ? 'baseBall' : '',
            ]"
            v-if="leagueParams['leagueType'] === 'baseBall'"
          >
            <view class="rule-title">1</view>
            <view class="rule-title">2</view>
            <view class="rule-title">3</view>
            <view class="rule-title">4</view>
            <view class="rule-title">5</view>
            <view class="rule-title">6</view>
            <view class="rule-title">7</view>
            <view class="rule-title">8</view>
            <view class="rule-title">9</view>
            <view class="rule-title">-</view>
          </view>
        </view>
      </view>
      <view
        class="match-footBall"
        v-if="leagueParams['leagueType'] == 'footBall'"
      >
        <view class="match-name fz12">{{ leagueParams["resultName"] }}123</view>
        <view class="match-content">
          <view class="content-flex fz12">
            <view class="row"></view>
            <view class="row">HT</view>
            <view class="row">
              <image
                class="row-icon"
                mode="heightFix"
                src="../../../../../../static/img/common/countPeople.png"
              ></image>
            </view>
            <view class="row">
              <image
                class="row-icon"
                mode="heightFix"
                src="../../../../../../static/img/common/waringCard.png"
              ></image
            ></view>
            <view class="row">
              <image
                class="row-icon"
                mode="heightFix"
                src="../../../../../../static/img/common/redCard.png"
              ></image
            ></view>
            <view class="row">FT</view>
            <view class="row">
              <image
                class="row-icon"
                mode="heightFix"
                src="../../../../../../static/img/common/countPeople.png"
              ></image>
            </view>
            <view class="row">
              <image
                class="row-icon"
                mode="heightFix"
                src="../../../../../../static/img/common/waringCard.png"
              ></image
            ></view>
            <view class="row">
              <image
                class="row-icon"
                mode="heightFix"
                src="../../../../../../static/img/common/redCard.png"
              ></image
            ></view>
          </view>
          <view class="content-flex fz12">
            <view class="row">
              <image class="row-icon" mode="heightFix"></image>
            </view>
            <view class="row row-primary">3</view>
            <view class="row">1</view>
            <view class="row">0</view>
            <view class="row">0</view>
            <view class="row">4</view>
            <view class="row">4</view>
            <view class="row">2</view>
            <view class="row">0</view>
          </view>
          <view class="content-flex fz12">
            <view class="row">
              <image class="row-icon" mode="heightFix"></image>
            </view>
            <view class="row row-primary">2</view>
            <view class="row">4</view>
            <view class="row">0</view>
            <view class="row">0</view>
            <view class="row">4</view>
            <view class="row">6</view>
            <view class="row">3</view>
            <view class="row">0</view>
          </view>
        </view>
      </view>
      <view class="bg_wrap"></view>
      <view
        :class="['match-handicap']"
        ref=""
        :style="{
          transition: 'top 0.3s ease 0s',
        }"
      >
        <view :class="['match-scroll']">
          <view
            v-for="item in handicapList"
            :key="item.id"
            :class="[
              'handicap-content',
              'fz12',
              activeHandicap == item.id ? 'active-handicap' : '',
            ]"
            @click="handleHandicap(item)"
          >
            <view class="tips">{{ item.name }}</view>
          </view>
        </view>
      </view>
    </view>
    <common-scroll
      :propList="list"
      class="handicap-list"
      @commonFn="handleSelect"
      :commonType="'Collapse'"
      :isCapView="true"
      :isSlot="true"
    >
      <template v-slot:leftIcon="{ propItems }">
        <image
          :class="['scroll-li', propItems ? 'scroll-li-trans' : '']"
          mode="heightFix"
          src="../../../../../../static/img/common/downArrow.png"
        ></image>
      </template>
      <template v-slot:handicapView="{ childParams }">
        <view class="result-modal" v-if="childParams.length > 0">
          <view class="modal-header">
            <view>Hamburger SV</view>
            <view>VS</view>
            <view>VfB Stuttgart</view>
          </view>
          <view class="modal-view">
            <view
              class="modal-content"
              v-for="(item, index) in childParams"
              :key="index"
            >
              <view class="fz14">{{ item.betOn }}</view>
              <image
                class="state-icon"
                :src="item.result == 'LOSER' ? Loser : Winner"
                mode="widthFix"
              />
            </view>
          </view>
        </view>
      </template>
    </common-scroll>
  </view>
</template>

<script>
const Loser = require("../../../../../../static/img/common/convey.png");
const Winner = require("../../../../../../static/img/common/winner.png");
export default {
  data() {
    return {
      leagueParams: {},
      Loser: Loser,
      Winner: Winner,
      handicapList: [
        { name: "所有盘口", id: 0 },
        { name: "让球", id: 1 },
        { name: "进球", id: 2 },
        { name: "上半场", id: 3 },
        { name: "下半场", id: 4 },
        { name: "分钟", id: 5 },
        { name: "罚牌", id: 6 },
        { name: "角球", id: 7 },
      ],
      list: [
        {
          name: "独赢",
          id: 0,
          type: "Wa",
          child: [
            { k: "", betOn: "h", result: "LOSER" },
            { k: "", betOn: "d", result: "WINNER" },
            { k: "", betOn: "a", result: "LOSER" },
          ],
        },
        {
          name: "让球",
          id: 1,
          type: "Ah",
          child: [
            { k: "", betOn: "1", result: "LOSER" },
            { k: "", betOn: "2", result: "WINNER" },
            { k: "", betOn: "3", result: "LOSER" },
            { k: "", betOn: "4", result: "LOSER" },
          ],
        },
        {
          name: "让球-上半场",
          id: 2,
        },
        {
          name: "比分",
          id: 4,
          type: "Cs",
          child: [
            { k: "", betOn: "1", result: "LOSER" },
            { k: "", betOn: "2", result: "WINNER" },
            { k: "", betOn: "3", result: "LOSER" },
          ],
        },
        { name: "分钟", id: 5 },
        { name: "罚牌", id: 6 },
        { name: "角球", id: 7 },
        { name: "下半场", id: 67 },
        { name: "分钟", id: 54 },
        { name: "罚牌", id: 22 },
        { name: "角球", id: 14 },
        { name: "角球", id: 15 },
        { name: "角球", id: 16 },
        { name: "角球", id: 18 },
        { name: "角球", id: 19 },
        { name: "角球", id: 113 },
        { name: "角球", id: 114 },
        { name: "角球", id: 1155 },
        { name: "角球", id: 11211 },
        { name: "角球", id: 1441 },
      ],
      activeHandicap: "",
      scrollTop: false,
    };
  },
  onLoad(options) {
    const { leagueType } = this.$commonUrlParams(options);
    this.leagueParams["leagueType"] = leagueType;
  },
  onPageScroll(res) {
    const { scrollTop } = res;
    if (scrollTop >= 100) {
      this.scrollTop = true;
    } else {
      this.scrollTop = false;
    }
  },
  methods: {
    handleSelect(payload) {
      const { id } = payload.params;
      const { arr } = this.$selectList({ params: this.list, id });
      this.list = arr;
    },
    handleHandicap(params) {
      this.activeHandicap = params.id;
    },
  },
};
</script>

<style lang="scss">
.page-wrap {
  position: relative;
  .bg_wrap {
    position: absolute;
    width: 100%;
    height: calc((var(--status-bar-height) + 300upx));
    background-image: url("../../../../../../static/img/mine/top-bg.png");
    background-size: cover;
    background-position: bottom;
    top: 0;
    left: 0;
    z-index: -1;
  }
  .match-rule,
  .match-scoreBoard {
    background-color: $uni-bg-color;
    padding: 0 40upx;
    box-sizing: border-box;
  }

  .result-header {
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    left: 0;
    z-index: 2;
    box-sizing: border-box;

    background: #f7f7f7;
    .padding-view {
      box-sizing: border-box;
      padding: 0 40upx;
      padding-bottom: 30upx;
    }
    .match-header {
      width: 100%;
      height: 240upx;
      box-sizing: border-box;
      padding: 0 40upx;
      margin-top: 32upx;
      .match-score {
        display: flex;
        height: 100%;
        background: $uni-bg-color;
        border-radius: 16upx;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        padding: 35upx 30upx;
        .match-team {
          height: 100%;
          text-overflow: ellipsis;
          white-space: nowrap;
          text-align: center;
          .country-view {
            width: 130upx;
            height: 130upx;
            margin-bottom: 8upx;
            border: 9upx solid $uni-color-FaFa;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: 400;
            line-height: 32upx;
            color: $uni-text-color;
            .country-icon {
              width: 90upx;
              height: 74upx;
            }
          }
        }
        .match-board {
          align-items: center;
          display: flex;
          flex-flow: column;
          width: 270upx;
          .match-total {
            display: flex;
            justify-content: space-between;
            align-items: center;
            .score-board {
              line-height: 56upx;
              width: 116upx;
              font-weight: 400;
              color: $uni-text-color;
            }
            .score-board:first-of-type {
              text-align: right;
            }
            .versus {
              margin: 0 32upx;
            }
          }
          .match-dateTime {
            margin-top: 26upx;
            text-align: center;
            line-height: 40upx;
            font-weight: 400;
            color: $uni-text-color-title;
          }
        }
      }
    }

    .match-rule,
    .match-container {
      box-sizing: border-box;
      height: 98upx;
      margin-top: 20upx;
      align-items: center;
      display: flex;
      justify-content: space-between;
      width: 100%;
      .match-league {
        flex: 1 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: $uni-text-color;
      }
      .rule {
        display: flex;
        color: $uni-text-color-title;
        width: 385upx;
        .rule-title {
          flex: 1 1;
          text-align: center;
          font-weight: 400;
        }
      }
      .baseBall {
        width: 482upx;
      }
    }
    .match-scoreBoard {
      display: flex;
      flex-direction: column;
      height: 160upx;
      justify-content: space-between;
      box-sizing: border-box;
      margin-top: 20upx;
      .match-container {
        margin: 0;
        padding: 0;
        .rule {
          color: $uni-text-color;
        }
      }
    }
    .match-footBall {
      background-color: $uni-bg-color;
      display: flex;
      flex-flow: column;
      height: 280upx;
      border-radius: 16upx;
      margin-top: 20upx;
      .match-name {
        padding: 32upx 0upx 20upx 32upx;
        color: $uni-text-color-title;
        font-weight: 400;
        line-height: 40upx;
      }
      .match-content {
        display: flex;
        box-sizing: border-box;
        justify-content: space-between;
        flex-direction: column;
        display: flex;
        height: 100%;
        padding: 0 10upx 30upx;
        width: 100%;
        .content-flex {
          width: 100%;
          display: flex;
          justify-content: space-around;
          align-items: center;
          font-weight: 400;
          line-height: 36upx;
          .row-primary {
            color: $uni-color-primary;
          }
          .row {
            flex: 1;
            align-items: center;
            display: flex;
            font-size: 24upx;
            height: 50upx;
            justify-content: center;
            text-align: center;
            .row-icon {
              width: 24upx;
              height: 24upx;
            }
          }
        }
      }
    }
  }
  .match-handicap {
    width: 100%;
    overflow: hidden;
    background: #f7f7f7;
    .match-scroll {
      box-sizing: border-box;
      padding: 0 10upx;
      width: 100%;
      align-items: center;
      display: flex;
      overflow-x: auto;
      .handicap-content {
        color: $uni-text-color-grey;
        flex-shrink: 0;
        line-height: 44upx;
        font-weight: 400;
        display: flex;
        justify-content: center;
        position: relative;
        align-items: center;
        line-height: 36upx;
        &:not(:last-of-type) {
          margin-right: 20upx;
        }
        .tips {
          padding: 38upx 40upx 28upx 40upx;
        }
      }
      .active-handicap {
        color: $uni-text-color;
        &::after {
          content: ""; /* 必须设置 content 属性才能生效 */
          width: 48upx; /* 下划线长度*/
          height: 2upx; /* 下划线高度*/
          border-radius: 2upx;
          border: 1px solid $uni-text-color;
          background-color: $uni-text-color; /* 下划线颜色*/
          position: absolute; /* 下划线位置*/
          left: 50%; /* 下划线位置*/
          bottom: 0; /* 下划线位置，可以参考行高来设置*/
          transform: translate(-50%, 50%);
        }
      }
    }
  }
  .handicap-list {
    margin-top: 20upx;
    .scroll-li {
      width: 24upx;
      height: 24upx;
      align-items: center;
      display: flex;
      margin-right: 20upx;
      transform: rotate(-90deg);
      transition: -webkit-transform 0.3s;
      transition: transform 0.3s;
      transition: transform 0.3s, -webkit-transform 0.3s;
    }
    .scroll-li-trans {
      -webkit-transform: rotate(-180deg);
      transform: rotate(-180deg);
    }
    .result-modal {
      width: 100%;
      box-sizing: border-box;
      .modal-header {
        width: 100%;
        padding: 28upx 0 32upx 0;
        display: flex;
        justify-content: space-between;
        align-content: center;
        font-weight: 400;
        line-height: 36upx;
        color: $uni-text-color-title;
        font-size: 24upx;
      }
      .modal-view {
        width: 100%;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        align-items: center;
        .modal-content {
          width: 321upx;
          height: 80upx;
          font-weight: 400;
          color: $uni-text-color;
          border-radius: 8upx;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-sizing: border-box;
          padding: 0 24upx;
          background: $uni-color-FaFa;
          margin-bottom: 24upx;
        }
      }
      .state-icon {
        width: 42upx;
        height: 42upx;
      }
    }
  }
}
</style>
