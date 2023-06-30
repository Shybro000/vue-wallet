<template>
  <view class="page-wrap">
    <custom-navbar :title="$t(title)"> </custom-navbar>
    <view class="card">
      <view class="league-content">
        <view class="league-header">
          <view class="fz12 title">{{ $t(title) }}</view>
          <view :class="['header-right', 'fz11']">
            <view v-if="leagueType !== 'rugby'">{{
              leagueType === "tennis" ? "盘" : "上半场"
            }}</view>
            <view v-if="leagueType === 'baseBall'">前五局</view>
            <view v-if="leagueType === 'basketBall'">下半场</view>
            <view>{{ leagueType === "tennis" ? "总局" : "全场" }}</view>
            <view>
              <view class="time fz12"> 开赛时间 </view>
            </view>
          </view>
        </view>
        <scroll-view scroll-y="true" class="league-scroll">
          <view v-for="item in dataList" :key="item.id" class="bg-content">
            <view class="scroll-content" @click="handleDetails(item)">
              <view class="team-content">
                <view class="fz14 title">{{ $t("甘拿斯亚科莫多罗") }}</view>
                <view class="header-right fz12">
                  <view>41</view>
                  <view v-if="leagueType === 'basketBall'">35</view>
                  <view class="title-mark">79</view>
                  <view></view>
                </view>
              </view>
              <view class="time-content">
                <view class="timer fz12">13:00</view>
                <image :src="rightArrow" mode="widthFix" class="right-icon" />
              </view>
              <view class="team-content">
                <view class="fz14 title">{{ $t("奥布拉斯") }}</view>
                <view class="header-right fz12">
                  <view>41</view>
                  <view v-if="leagueType === 'basketBall'">35</view>
                  <view class="title-mark">79</view>
                  <view></view>
                </view>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<script>
const rightArrow = require("../../../../../static/img/common/downArrow.png");

export default {
  props: [],
  data() {
    return {
      leagueType: "",
      title: "",
      dataList: [],
      rightArrow: rightArrow,
    };
  },
  onLoad(options) {
    const { leagueType } = this.$commonUrlParams(options);
    this.leagueType = leagueType;
  },
  mounted: function (option) {
    const {
      match: { matchMessage },
    } = this.$store.state;
    const { tnName, matches } = matchMessage;
    this.title = tnName;
    this.dataList = matches;
  },
  methods: {
    handleDetails(params) {
      this.$commonUrlParams({
        url: "pages/tabbar/tabbar-5/resultQuery/leagueInformation/resultDetails/resultDetails",
        type: true,
        params: { leagueType: this.leagueType },
      });
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  .card {
    width: 100%;
    margin-top: 20upx;
    box-sizing: border-box;
    padding: 0 40upx;
    .league-content {
      box-sizing: border-box;
      border-radius: 16upx;
      background-color: $uni-bg-color;
      padding: 32upx;
      box-sizing: border-box;
      .league-header {
        align-items: center;
        display: flex;
        height: 100upx;
        box-sizing: border-box;
        position: sticky;
        width: 100%;
        z-index: 2;
        .title {
          flex: 1 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .header-right {
          display: flex;
          min-width: 390upx;
          width: 30%;
          align-items: center;
          justify-content: space-between;
          color: $uni-text-color-title;
          > view {
            flex: 1;
            padding: 0 10upx;
            text-align: center;
            position: relative;
            .time {
              left: 50%;
              position: absolute;
              top: 50%;
              -webkit-transform: translate(-50%, -50%);
              transform: translate(-50%, -50%);
              white-space: nowrap;
            }
          }
        }
      }

      .league-scroll {
        .bg-content {
          &:nth-of-type(odd) {
            margin-bottom: 24upx;
          }
        }

        .scroll-content {
          height: 200upx;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;
          background: $uni-page-color;
          border-radius: 16upx;
          box-sizing: border-box;
          padding: 32upx 0 32upx 30upx;
          .time-content {
            width: 100%;
            display: flex;
            justify-content: flex-end;
            align-items: center;
            padding-right: 16upx;
            box-sizing: border-box;
            .timer {
              width: 72upx;
              box-sizing: border-box;
              line-height: 40upx;
              font-weight: 400;
              color: $uni-text-color-grey;
            }
            .right-icon {
              width: 24upx;
              height: 24upx;
              margin-left: 9upx;
              transform: rotate(-90deg);
            }
          }

          .team-content {
            display: flex;
            overflow: hidden;
            color: $uni-text-color;
            text-overflow: ellipsis;
            white-space: nowrap;
            align-items: center;
            height: 76upx;
            box-sizing: border-box;
            position: sticky;
            width: 100%;
            z-index: 2;
            .title {
              flex: 1 1;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .header-right {
              display: flex;
              min-width: 390upx;
              width: 30%;
              align-items: center;
              justify-content: space-between;
              color: #666666;
              view {
                flex: 1;
                padding: 0 10upx;
                text-align: center;
                color: $uni-text-color-title;
                white-space: nowrap;
              }
              .title-mark {
                color: $uni-text-color-mark;
              }
            }
          }
          .time {
            width: 100%;
            display: flex;
            justify-content: flex-end;
            padding-right: 10px;
            box-sizing: border-box;
            color: $uni-text-color-grey;
          }
          .team-data {
            display: flex;
            min-width: 390upx;
            width: 30%;
            align-items: center;
            justify-content: space-between;
          }
        }
      }
    }
  }
}
</style>
