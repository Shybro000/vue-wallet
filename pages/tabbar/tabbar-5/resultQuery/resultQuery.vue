<template>
  <view class="page-wrap">
    <view class="result-header">
      <custom-navbar :title="$t('mine.results')"> </custom-navbar>

      <view class="select-type-content">
        <view class="select-body">
          <view class="content-body">
            <view
              @click="handleModal"
              data-type="time"
              :class="[
                'content-view',
                'fz14',
                selectorType === 'time' ? 'UnitActive' : '',
              ]"
            >
              <view :class="['select-unit fz14']">今天</view>
              <view class="select-icon">
                <image class="icon" mode="heightFix" :src="downImg"> </image>
              </view>
            </view>
          </view>
          <view class="content-body">
            <view
              @click="handleModal"
              data-type="result"
              :class="[
                'content-view',
                'fz14',
                selectorType === 'result' ? 'UnitActive' : '',
              ]"
            >
              <view class="select-unit fz14">赛事</view>

              <view class="select-icon">
                <image class="icon" mode="heightFix" :src="downImg"> </image>
              </view>
            </view>
          </view>
          <view class="content-body">
            <view
              @click="handleModal"
              data-type="league"
              :class="[
                'content-view',
                'fz14',
                selectorType === 'league' ? 'UnitActive' : '',
              ]"
            >
              <view class="select-unit fz14">联赛</view>
              <view class="select-icon">
                <image class="icon" mode="heightFix" :src="downImg"> </image>
              </view>
            </view>
          </view>
          <view class="content-options" v-show="selectorType === 'time'">
            <view
              :class="[
                'content fz14',
                selectTime == item.day ? 'selected' : '',
              ]"
              v-for="item in timeList"
              :key="item.time"
              @click="handleSelectType(item, 'time')"
            >
              {{ item.time }} {{ item.day }}
            </view>
          </view>
          <view class="content-options" v-show="selectorType === 'result'">
            <view
              :class="[
                'content fz14',
                selectResultType == item.type ? 'selected' : '',
              ]"
              v-for="item in resultList"
              :key="item.type"
              @click="handleSelectType(item, 'result')"
            >
              {{ item.title }}
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="select-menu-head">
      <view class="select-menu-content">
        <view
          :class="[
            'select-ballType',
            'fz13',
            selected === 'footBall' ? 'activeType' : '',
          ]"
          @click="handleType"
          data-type="footBall"
        >
          <image
            mode="widthFix"
            :src="footBallImg"
            class="ballType-image"
          ></image>
          <view class="fz12" v-if="selected === 'footBall'">Soccer</view>
        </view>
        <view
          :class="[
            'select-ballType',
            'fz13',
            selected === 'basketBall' ? 'activeType' : '',
          ]"
          @click="handleType"
          data-type="basketBall"
        >
          <image
            mode="widthFix"
            :src="basketBallImg"
            class="ballType-image"
          ></image>
          <view class="fz12" v-if="selected === 'basketBall'">Soccer</view>
        </view>
        <view
          :class="[
            'select-ballType',
            'fz13',
            selected === 'tennis' ? 'activeType' : '',
          ]"
          @click="handleType"
          data-type="tennis"
        >
          <image
            mode="widthFix"
            :src="tennisImg"
            class="ballType-image"
          ></image>
          <view class="fz12" v-if="selected === 'tennis'">Soccer</view>
        </view>
        <view
          :class="[
            'select-ballType',
            'fz13',
            selected === 'baseBall' ? 'activeType' : '',
          ]"
          @click="handleType"
          data-type="baseBall"
        >
          <image mode="widthFix" :src="rugbyImg" class="ballType-image"></image>
          <view class="fz12" v-if="selected === 'baseBall'">Soccer</view>
        </view>
      </view>
      <view class="resultQuery-search">
        <view class="search-view">
          <view class="timeZone-input">
            <image
              class="timeZone-image"
              mode="widthFix"
              src="../../../../static/img/common/search.png"
            ></image>
            <input
              name="filter"
              placeholder-class="input-placeholder"
              type="text"
              :placeholder="$t('mine.searchCountryCity')"
              @input="handleFilterArray"
              :value="inputClearValue"
              @focus="isFocuse = true"
            />
          </view>
          <view
            v-if="inputClearValue"
            @click="clearIcon"
            class="search-cancle fz14"
            >Cancle</view
          >
        </view>
      </view>
    </view>
    <view class="resultQuery-content">
      <view
        class="skeleton Collapse-Item"
        v-show="list.length == 0"
        v-for="(item, index) in new Array(4)"
        :key="index"
      >
        <view class="Collapse-header">
          <view :class="['Collapse-left', 'my-skeleton']"> </view>
        </view>
      </view>
      <common-scroll
        v-show="list.length > 0"
        :propList="list"
        @commonFn="handleSelect"
        @scrollChildFn="handleChild"
        :commonType="'Collapse'"
      >
      </common-scroll>
    </view>
    <view
      class="modal"
      v-show="selectorType && selectorType !== 'league'"
      @click="handleClose"
    >
    </view>
    <common-popup size="lg" :duration="500" :show="selectorType == 'league'">
      <view class="cont-options-list">
        <view class="options-header" @click="handleAllSelect">
          <image
            class="checkImage"
            v-show="!allSelected"
            mode="heightFix"
            src="../../../../static/img/checkbox/not_select.png"
          ></image>
          <image
            class="checkImage"
            mode="heightFix"
            v-show="allSelected"
            src="../../../../static/img/checkbox/select.png"
          ></image>
          <view class="checkHeader fz14">
            <view>Select All</view>
            <view>Invert Selection</view>
          </view>
        </view>
        <scroll-view scroll-y="true" class="league-scroll">
          <view v-for="item in leagueList" :key="item.id">
            <view class="league-content" @click="handelLeagueCheck(item)">
              <image
                class="selectIcon"
                v-show="!item.selected"
                mode="heightFix"
                src="../../../../static/img/checkbox/not_select.png"
              ></image>
              <image
                class="selectIcon"
                mode="heightFix"
                v-show="item.selected"
                src="../../../../static/img/checkbox/select.png"
              ></image>
              <view class="title fz14">
                {{ item.tnName }}
              </view>
            </view>
          </view>
        </scroll-view>
        <common-button @click="handelCheck">Confirm</common-button>
      </view>
    </common-popup>
  </view>
</template>

<script>
const downImg = require("../../../../static/img/common/down.png");
const rugbyImg = require("../../../../static/img/common/rugby.png");
const tennisImg = require("../../../../static/img/common/tennis.png");
const footBallImg = require("../../../../static/img/common/footBall.png");
const basketBallImg = require("../../../../static/img/common/basketBall.png");
export default {
  data() {
    return {
      downImg: downImg,
      rugbyImg: rugbyImg,
      tennisImg: tennisImg,
      footBallImg: footBallImg,
      basketBallImg: basketBallImg,
      selected: "",
      selectorType: "",
      selectTime: "",
      selectResult: "",
      selectResultType: "",
      allSelected: false,
      showClearIcon: false,
      isShowSearch: false,
      inputClearValue: "",
      isFocuse: false,
      allList: [],
      list: [],
      timeList: [
        { time: "06-05", day: "今天" },
        { time: "07-05", day: "周一" },
        { time: "08-05", day: "周二" },
        { time: "09-05", day: "周三" },
      ],
      resultList: [{ title: "赛事", type: "result" }],
      leagueList: [
        {
          id: 12193,
          tnName: "WTA 西班牙马德里公开赛 - 女双",
          tnPriority: 60063,
        },
        {
          id: 21147,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 12194,
          tnName: "WTA 西班牙马德里公开赛 - 女双",
          tnPriority: 60063,
        },
        {
          id: 21142,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 12195,
          tnName: "WTA 西班牙马德里公开赛 - 女双",
          tnPriority: 60063,
        },
        {
          id: 21141,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 12198,
          tnName: "WTA 西班牙马德里公开赛 - 女双",
          tnPriority: 60063,
        },
        {
          id: 21146,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 12199,
          tnName: "WTA 西班牙马德里公开赛 - 女双",
          tnPriority: 60063,
        },
        {
          id: 21123,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 12144,
          tnName: "WTA 西班牙马德里公开赛 - 女双",
          tnPriority: 60063,
        },
        {
          id: 21111,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 21131,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 21511,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 211234,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 211211,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
        {
          id: 26111,
          tnName: "英国超级网球系列 - 男单",
          tnPriority: 110018,
        },
      ],
    };
  },
  mounted() {
    this.list = [
      {
        name: 123,
        age: 222,
        id: 1,
        tournaments: [
          {
            id: 7067,
            tnName: "NBA美国职业篮球联赛",
            tnPriority: 10003,
            matches: [
              {
                awayId: 16454,
                awayName: "印第安纳狂热(女)",
                cancelReason: "",
                cid: 12,
                homeId: 205478,
                homeName: "芝加哥天空(女)",
                iid: 2913870,
                kickOff: 1683496800000,
              },
              {
                awayId: 336232,
                awayName: "塞巴斯蒂安.奥夫纳",
                cancelReason: "",
                cid: 718,
                homeId: 285770,
                homeName: "多米尼克.史蒂芬.斯特里克",
                iid: 2909963,
                kickOff: 1683457200000,
              },
            ],
            number: 44,
          },
          {
            id: 12193,
            tnName: "WTA 西班牙马德里公开赛 - 女双",
            tnPriority: 124235,
          },
          {
            id: 12155,
            tnName: "WTA123 - 女双",
            tnPriority: 60063,
          },
          {
            id: 21147,
            tnName: "英国超级网球系列 - 男单",
            tnPriority: 110018,
          },
        ],
      },
      {
        name: "second",
        age: 44,
        id: 2,
        tournaments: [
          {
            id: 4444,
            tnName: "WTA 1111- 女双",
            tnPriority: 22345123,
          },
          {
            id: 21147,
            tnName: "ddddd",
            tnPriority: 44455,
          },
        ],
      },
      {
        name: "three",
        age: 44,
        id: 3,
        tournaments: [
          {
            id: 12193,
            tnName: "xxxxx",
            tnPriority: 60063,
          },
          {
            id: 21147,
            tnName: "cccccc",
            tnPriority: 110018,
          },
        ],
      },
    ];
    this.allList = this.list;
  },
  methods: {
    handleSelect(payload) {
      const {
        params: { id },
      } = payload;
      const { arr } = this.$selectList({ params: this.list, id });
      this.list = arr;
    },
    handleType(option) {
      const { type } = option.currentTarget.dataset;
      this.selected = type;
    },
    handleModal(option) {
      const { type } = option.currentTarget.dataset;
      console.log(option);
      if (this.selectorType == type) return (this.selectorType = "");
      this.selectorType = type;
    },
    handleClose() {
      this.selectorType = "";
    },
    handleSelectType(payload, type) {
      switch (type) {
        case "time":
          const { time, day } = payload;
          this.selectTime = day;
          break;
        case "result":
          const { type } = payload;
          this.selectResultType = type;
          break;
        case "":
          // const {  } = payload;
          //   this.selectResult = type;
          break;
        default:
          break;
      }
      this.selectorType = "";
    },
    handelLeagueCheck(params) {
      const { id } = params;
      const { arr, state } = this.$selectList({ params: this.leagueList, id });
      this.allSelected = state;
      this.leagueList = arr;
    },
    handleAllSelect(event) {
      const arr = JSON.parse(JSON.stringify(this.leagueList));
      const isSelected = arr.filter((item) => {
        return !item.selected;
      });
      arr.map((item) => {
        item.selected = isSelected.length === arr.length;
      });
      this.allSelected = isSelected.length === arr.length;
      this.leagueList = arr;
    },
    handelCheck() {
      const arr = JSON.parse(JSON.stringify(this.leagueList));
    },
    handleChild(params) {
      this.$store.commit("match/SET_MATCH_DATA", params);
      this.$commonUrlParams({
        url: "/pages/tabbar/tabbar-5/resultQuery/leagueInformation/leagueInformation",
        type: true,
        params: { leagueType: this.selected },
      });
    },
    handleSearch() {
      this.isShowSearch = true;
    },
    clearIcon() {
      this.inputClearValue = "";
      this.showClearIcon = false;
      const showCountryList = JSON.parse(JSON.stringify(this.allList));
      this.list = showCountryList;
    },
    handleFilterArray(event) {
      const value = event.detail.value;
      this.inputClearValue = value;
      const showCountryList =
        value == ""
          ? JSON.parse(JSON.stringify(this.allList))
          : this.transArr(this.allList, value);
      this.list = showCountryList;
      this.showClearIcon = event.detail.value.length > 0;
    },
    transArr(arr, value) {
      let arrTest = JSON.parse(JSON.stringify(arr));
      const handleSearchAll = (arr, value) => {
        const list = arr.filter((item, index) => {
          if (Array.isArray(item.tournaments) && item.tournaments.length > 0) {
            const itemArr = handleSearchAll(item.tournaments, value);
            arrTest[index].tournaments = itemArr;
          } else {
            return Object.entries(item).some((v) =>
              new RegExp(value + "").test(v)
            );
          }
        });
        return list;
      };
      handleSearchAll(arr, value);
      return arrTest.filter((v) => v.tournaments.length > 0);
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  overflow: hidden;
  .result-header {
    background: #fff;
    position: sticky;
    top: 0;
    z-index: 2;

    .select-type-content {
      flex-direction: row;
      height: 100upx;
      position: relative;
      width: 100%;
      .select-body {
        width: 100%;
        height: 100%;
        align-items: center;
        display: flex;
        justify-content: space-between;
        background-color: $uni-bg-color;
        position: sticky;
        top: 0;
        z-index: 11;
      }
      .content-body:first-of-type {
        padding-left: 20upx;
        padding-right: 10upx;
      }
      .content-body:last-of-type {
        padding-left: 10upx;
        padding-right: 20upx;
      }
      .content-body {
        width: 33%;
        max-width: 33%;
        overflow: hidden;

        .content-view {
          align-items: center;
          box-sizing: border-box;
          border-radius: 10upx;
          color: #333333;
          display: flex;
          justify-content: center;
          height: 60upx;
          padding: 0 20upx;
          width: 100%;
          .select-unit {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            margin-right: 20upx;
          }

          .select-icon {
            box-sizing: border-box;
            .icon {
              width: 20upx;
              height: 20upx;
            }
          }
        }
        .UnitActive {
          color: $uni-color-primary;
        }

        .selectorBg {
          border: none;
          border-radius: 10upx 10upx 0 0;
          position: relative;
        }
      }
      .content-options {
        max-height: 500upx;
        overflow-y: auto;
        background-color: #fff;
        bottom: 2upx;
        left: 50%;
        padding: 24upx 40upx;
        box-sizing: border-box;
        position: absolute;
        -webkit-transform: translate(-50%, 100%);
        transform: translate(-50%, 100%);
        width: 100%;
        z-index: 11;
        border-radius: 0 0 16upx 16upx;
        .content {
          margin: 24upx 0;
          color: $uni-text-color;
          width: 100%;
          height: 100upx;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          background: #fafafa;
          font-weight: 400;
          border-radius: 16upx;
          .contentBody {
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            flex-direction: row;
            align-items: center;
            border-radius: 10upx;
          }
        }
        .selected {
          background-color: $uni-bg-color-div;
          border: 1upx solid $uni-border-color-div;
        }
      }
    }
  }
  .select-menu-head {
    width: 100%;
    padding: 24upx 0 40upx 0;
    background: $uni-bg-color;
    .select-menu-content {
      width: 100%;
      display: flex;
      align-items: center;
      height: 90upx;
      flex-direction: row;
      overflow-x: auto;
      padding: 0 40upx;

      .select-ballType {
        width: 70upx;
        height: 70upx;
        border: 2upx solid $uni-color-ccc;
        border-radius: 50%;
        display: flex;
        flex-shrink: 0;
        flex-direction: row;
        align-items: center;
        justify-content: space-evenly;
        padding: 17.5upx;
        white-space: nowrap;
        box-sizing: border-box;
        overflow: hidden;
        &:not(:first-child) {
          margin-left: 32upx;
        }
        .ballType-image {
          max-height: 35upx;
          max-width: 35upx;
        }
      }
      .activeType {
        width: 184upx;
        border-radius: 35upx;
        background-color: $uni-color-primary;
        color: $uni-text-color-inverse;
        line-height: 32upx;
        font-weight: 400;
        border: 0;
      }
    }
    .resultQuery-search {
      align-items: center;
      display: flex;
      height: 112upx;
      flex-direction: row;
      box-sizing: border-box;
      width: 100%;
      .timeZone-input {
        background: $uni-page-color;
      }
      .resultQuery-input {
        align-items: stretch;
        border: 1upx solid #bbbbbb;
        border-radius: 44upx;
        display: flex;
        flex: 1 1;
        height: 76upx;
        padding: 0 20upx;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        input {
          border: none;
          margin: 0 10upx;
          width: 100%;
        }
        .input-placeholder {
          display: flex;
          align-items: center;
          flex-direction: row;
          font-size: 28upx;
          opacity: 0.6;
          justify-content: flex-start;
        }
        .resultQuery-image {
          width: 36upx;
          height: 36upx;
        }
        .clear-icon {
          width: 42upx;
        }
      }
    }
  }
  .resultQuery-content {
    margin-top: 28upx;
    box-sizing: border-box;
  }
  .skeleton {
    .Collapse-left {
      width: 30%;
    }
  }
  .Collapse-Item {
    box-sizing: border-box;
    background: $uni-bg-color;
    box-shadow: rgba(0, 0, 0, 0.15) 0upx 2upx 16upx 0upx;
    .Collapse-header {
      display: flex;
      width: 100%;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      box-sizing: border-box;
      min-height: 76upx;
      padding: 0upx 0upx 0upx 20upx;
      .Collapse-left {
        min-height: 40upx;
        padding-right: 20upx;
      }
    }
  }
  .modal {
    background-color: rgba(0, 0, 0, 0.5);
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100vw;
    z-index: 0;
  }
  .cont-options-list {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    padding: 0 40upx;
    .options-header {
      height: 100upx;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      flex-direction: row;
      position: sticky;
      top: 0;
      .checkImage {
        width: 44upx;
        height: 44upx;
      }
      .checkHeader {
        flex: 1;
        display: flex;
        justify-content: flex-start;
        padding: 0 20upx;
        flex-direction: row;
        color: $uni-text-color;
        align-items: center;
        font-weight: 400;
        & :first-child {
          margin-right: 60upx;
        }
      }
    }
    .league-scroll {
      flex: 1 1;
      padding: 20upx 0;
      max-height: 880upx;
      .league-content {
        display: flex;
        justify-content: flex-start;
        flex-direction: row;
        align-items: center;
        box-sizing: border-box;
        height: 88upx;
        margin: 24upx 0;
        .selectIcon {
          width: 44upx;
          height: 44upx;
          margin-right: 20upx;
        }
        .title {
          color: $uni-text-color;
          font-weight: 400;
          flex: 1 1;
          height: 88upx;
          background: $uni-color-FaFa;
          border-radius: 16upx;
          display: flex;
          justify-content: flex-start;
          align-items: center;
          overflow: hidden;
          padding: 0 28upx;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }
    .league-content {
      flex: 1 1;
      box-sizing: border-box;
      padding: 20upx 0;
    }
    /deep/ .button-wrap {
      margin: 0;
    }
  }
}
</style>
