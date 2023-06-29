<template>
  <view class="page-wrap">
    <view class="result-header">
      <custom-navbar :title="$t('mine.resultDetails')"> </custom-navbar>

      <view class="match-score">
        <view class="match-team fz14 fw"> 菲尼克斯太阳</view>
        <view class="match-board">
          <view class="match-total">
            <view class="score-board fw">129</view>
            <view class="versus fz18">VS</view>
            <view class="score-board fw">124</view>
          </view>
          <view class="match-dateTime fz12 fw">{{ new Date().toLocaleString() }}</view>
        </view>
        <view class="match-team fz14 fw">丹佛掘金 </view>
      </view>
      <view class="match-rule" v-if="leagueParams['leagueType'] !== 'footBall'">
        <view class="match-league fz14">NBA美国职业篮球联赛</view>
        <view class="rule" v-if="leagueParams['leagueType'] !== 'baseBall'">
          <view class="rule-title fz11">{{
            leagueParams["leagueType"] === "basketBall" ? "1Q" : $t("mine.firstSet")
          }}</view>
          <view class="rule-title fz11">{{
            leagueParams["leagueType"] === "basketBall" ? "2Q" : $t("mine.secondSet")
          }}</view>
          <view class="rule-title fz11">{{
            leagueParams["leagueType"] === "basketBall" ? "3Q" : $t("mine.thirdSet")
          }}</view>
          <view class="rule-title fz11">{{
            leagueParams["leagueType"] === "basketBall" ? "4Q" : $t("mine.fourthSet")
          }}</view>
          <view class="rule-title fz11">{{
            leagueParams["leagueType"] === "basketBall" ? $t("mine.OT") : $t("mine.fifthSet")
          }}</view>
        </view>
        <view
          :class="['rule', leagueParams['leagueType'] === 'baseBall' ? 'baseBall' : '']"
          v-if="leagueParams['leagueType'] === 'baseBall'"
        >
          <view class="rule-title fz11">1</view>
          <view class="rule-title fz11">2</view>
          <view class="rule-title fz11">3</view>
          <view class="rule-title fz11">4</view>
          <view class="rule-title fz11">5</view>
          <view class="rule-title fz11">6</view>
          <view class="rule-title fz11">7</view>
          <view class="rule-title fz11">8</view>
          <view class="rule-title fz11">9</view>
          <view class="rule-title fz11">{{ $t("mine.OT") }}</view>
        </view>
      </view>
      <view class="match-scoreBoard" v-if="leagueParams['leagueType'] !== 'footBall'">
        <view class="match-container">
          <view class="match-league fz14">费城76人</view>
          <view class="rule" v-if="leagueParams['leagueType'] !== 'baseBall'">
            <view class="rule-title fz16">24</view>
            <view class="rule-title fz16">58</view>
            <view class="rule-title fz16">64</view>
            <view class="rule-title fz16">45</view>
            <view class="rule-title fz16">8</view>
          </view>
          <view
            :class="['rule', leagueParams['leagueType'] === 'baseBall' ? 'baseBall' : '']"
            v-if="leagueParams['leagueType'] === 'baseBall'"
          >
            <view class="rule-title fz11">1</view>
            <view class="rule-title fz11">0</view>
            <view class="rule-title fz11">0</view>
            <view class="rule-title fz11">2</view>
            <view class="rule-title fz11">4</view>
            <view class="rule-title fz11">0</view>
            <view class="rule-title fz11">0</view>
            <view class="rule-title fz11">0</view>
            <view class="rule-title fz11">2</view>
            <view class="rule-title fz11">-</view>
          </view>
        </view>
        <view class="match-container">
          <view class="match-league fz14">波士顿凯尔特人</view>
          <view class="rule" v-if="leagueParams['leagueType'] !== 'baseBall'">
            <view class="rule-title fz16">22</view>
            <view class="rule-title fz16">54</view>
            <view class="rule-title fz16">22</view>
            <view class="rule-title fz16">41</view>
            <view class="rule-title fz16">9</view>
          </view>
          <view
            :class="['rule', leagueParams['leagueType'] === 'baseBall' ? 'baseBall' : '']"
            v-if="leagueParams['leagueType'] === 'baseBall'"
          >
            <view class="rule-title fz11">1</view>
            <view class="rule-title fz11">2</view>
            <view class="rule-title fz11">3</view>
            <view class="rule-title fz11">4</view>
            <view class="rule-title fz11">5</view>
            <view class="rule-title fz11">6</view>
            <view class="rule-title fz11">7</view>
            <view class="rule-title fz11">8</view>
            <view class="rule-title fz11">9</view>
            <view class="rule-title fz11">-</view>
          </view>
        </view>
      </view>
      <view class="match-footBall" v-if="leagueParams['leagueType'] == 'footBall'">
        <view class="match-name fz14">{{ leagueParams["resultName"] }}123</view>
        <view class="match-content">
          <view class="content-flex">
            <view class="row"></view>
            <view class="row">HT</view>
            <view class="row">
              <image class="row-icon" mode="heightFix"></image>
            </view>
            <view class="row"> <image class="row-icon" mode="heightFix"></image></view>
            <view class="row"> <image class="row-icon" mode="heightFix"></image></view>
            <view class="row">FT</view>
            <view class="row"> <image class="row-icon" mode="heightFix"></image></view>
            <view class="row"> <image class="row-icon" mode="heightFix"></image></view>
            <view class="row"> <image class="row-icon" mode="heightFix"></image></view>
          </view>
          <view class="content-flex">
            <view class="row">
              <image class="row-icon" mode="heightFix"></image>
            </view>
            <view class="row">3</view>
            <view class="row">1</view>
            <view class="row">0</view>
            <view class="row">0</view>
            <view class="row">4</view>
            <view class="row">4</view>
            <view class="row">2</view>
            <view class="row">0</view>
          </view>
          <view class="content-flex">
            <view class="row">
              <image class="row-icon" mode="heightFix"></image>
            </view>
            <view class="row">2</view>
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
    </view>

    <view
      :class="['match-handicap']"
      ref=""
      :style="{ top: scrollTop ? '400upx' : '555upx', transition: ' top 0.3s ease 0s' }"
    >
      <view :class="['match-scroll']">
        <view
          v-for="item in handicapList"
          :key="item.id"
          :class="['handicap-content', 'fz14', activeHandicap == item.id ? 'active-handicap' : '']"
          @click="handleHandicap(item)"
        >
          {{ item.name }}
        </view>
      </view>
    </view>
    <common-scroll
      :list="list"
      class="handicap-list"
      @commonFn="handleSelect"
      :commonType="'Collapse'"
      :isCapView="true"
    >
      <template v-slot:leftIcon="{ propItems }">
        <image
          :class="['scroll-li', propItems ? 'scroll-li-trans' : '']"
          mode="heightFix"
          src="../../../../../../static/img/common/downArrow.png"
        ></image>
      </template>
    </common-scroll>
  </view>
</template>

<script>
export default {
  data() {
    return {
      leagueParams: {},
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
    if (scrollTop >= 70) {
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

<style scoped lang="scss">
.page-wrap {
  .match-score,
  .match-rule,
  .match-scoreBoard,
  .match-handicap {
    background-color: $uni-bg-color;
  }
  .result-header {
    background-color: #f2f2f2;
    box-shadow: 0 1px 8px 0 rgba(0, 0, 0, 0.1);
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 2;

    .match-score {
      margin-top: 20upx;
      align-items: center;
      display: flex;
      height: 135upx;
      box-sizing: border-box;
      padding: 0 30upx;
      .match-team {
        flex: 1 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .match-team:last-of-type {
        text-align: right;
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
            font-size: 58upx;
            line-height: 58upx;
            width: 116upx;
            color: $uni-text-color-mark;
          }
          .score-board:first-of-type {
            text-align: right;
          }
          .versus {
            margin: 0 20upx;
          }
        }
        .match-dateTime {
          margin-top: 10upx;
        }
      }
    }
    .match-rule,
    .match-container {
      box-sizing: border-box;
      height: 98upx;
      margin-top: 20upx;
      padding: 0 20upx;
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
      padding: 0 20upx;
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
      margin-top: 20upx;
      .match-name {
        padding: 30upx 20upx 20upx;
        color: $uni-text-color;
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
          .row {
            flex: 1;
            align-items: center;
            display: flex;
            font-size: 20upx;
            height: 50upx;
            justify-content: center;
            text-align: center;
            .row-icon {
              width: 32upx;
              height: 32upx;
            }
          }
        }
      }
    }
  }
  .match-handicap {
    box-shadow: 0 2upx 16upx 0 rgba(0, 0, 0, 0.1);
    overflow: hidden;
    margin-top: 20upx;
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
    .match-scroll {
      height: 98upx;
      box-sizing: border-box;
      padding: 0 10upx;
      width: 100%;
      align-items: center;
      display: flex;
      overflow-x: auto;
      .handicap-content {
        border-radius: 28upx;
        color: $uni-text-color;
        flex-shrink: 0;
        height: 44upx;
        line-height: 44upx;
        margin: 0 10upx;
        padding: 0 14upx;
      }
      .active-handicap {
        background-color: $uni-color-primary;
        color: #fff;
      }
    }
  }
  .handicap-list {
    margin-top: 20upx;
    .scroll-li {
      width: 40upx;
      height: 40upx;
      align-items: center;
      display: flex;
      margin-right: 20upx;
      transition: -webkit-transform 0.3s;
      transition: transform 0.3s;
      transition: transform 0.3s, -webkit-transform 0.3s;
    }
    .scroll-li-trans {
      -webkit-transform: rotate(180deg);
      transform: rotate(180deg);
    }
  
  }
}
</style>
