<template>
  <view class="page-wrap">
    <custom-navbar   :title="$t(title)"> </custom-navbar>
    <view class="league-content">
      <view class="league-header">
        <view class="fz14 title">{{ $t(title) }}</view>
        <view :class="['header-right', 'fz11']">
          <view v-if="leagueType !== 'baseBall'">{{
            leagueType === "tennis" ? "盘" : "上半场"
          }}</view>
          <view v-if="leagueType === 'baseBall'">前五局</view>
          <view v-if="leagueType === 'basketBall'">下半场</view>
          <view>{{ leagueType === "tennis" ? "总局" : "全场" }}</view>
          <view>
            <view class="time"> 开赛时间 </view>
          </view>
        </view>
      </view>
      <scroll-view scroll-y="true" class="league-scroll">
        <view v-for="item in dataList" :key="item.id">
          <view class="scroll-content" @click="handleDetails(item)">
            <view class="team-content">
              <view class="fz14 title">{{ $t("甘拿斯亚科莫多罗") }}</view>
              <view class="header-right fz16">
                <view>41</view>
                <view v-if="leagueType === 'basketBall'">35</view>
                <view class="title-mark">79</view>
                <view></view>
              </view>
            </view>
            <view class="time">13:00</view>
            <view class="team-content">
              <view class="fz14 title">{{ $t("奥布拉斯") }}</view>
              <view class="header-right fz16">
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
</template>

<script>
export default {
  props: [],
  data() {
    return {
      leagueType: "",
      title: "",
      dataList: [],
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
    handleDetails (params) {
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
  .league-content {
    background-color: $uni-bg-color;
    margin-top: 20upx;

    .league-header {
      align-items: center;
      display: flex;
      height: 76upx;
      padding: 0 20upx;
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
      .scroll-content {
        position: relative;
        height: 136upx;
        padding: 20upx 20upx 10upx;
        border-bottom: 2upx solid $uni-border-color-grey;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        &::after {
          border: solid $uni-text-color;
          border-width: 4upx 4upx 0 0;
          content: "";
          display: block;
          display: inline-block;
          height: 16upx;
          position: absolute;
          right: 0;
          top: 90upx;
          -webkit-transform: translate(-50%, -50%) rotate(45deg);
          transform: translate(-50%, -50%) rotate(45deg);
          width: 16upx;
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
              color: $uni-text-color;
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
          font-size: 12px;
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
</style>
