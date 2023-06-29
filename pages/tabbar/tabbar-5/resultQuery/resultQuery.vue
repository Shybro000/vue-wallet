<template>
  <view class="page-wrap">
    <view class="result-header">
      <custom-navbar :title="$t('mine.results')">
        <template v-slot:rightTemp v-if="!isShowSearch">
          <view class="nav-img" @click="handleSearch">
            <image
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTkuMTIgMGM1LjAzNyAwIDkuMTIgNC4wNCA5LjEyIDkuMDIyYTguOTQ0IDguOTQ0IDAgMDEtMi4xOTkgNS44NjZsMy43MTIgMy42NzJjLjMzLjMzMi4zMy44NjQgMCAxLjE5NmEuOTczLjk3MyAwIDAxLS42MzQuMjQ0Ljg1Ny44NTcgMCAwMS0uNi0uMjQ0bC0zLjcwOS0zLjY5YTkuMTU3IDkuMTU3IDAgMDEtNS42OSAxLjk3OGMtNS4wMzcgMC05LjEyLTQuMDQtOS4xMi05LjAyMkMwIDQuMDM5IDQuMDgzIDAgOS4xMiAwem0wIDEuNjhjLTQuMDk2LjAxNS03LjQwNSAzLjMwOS03LjM5NSA3LjM2LjAxIDQuMDUyIDMuMzM1IDcuMzMgNy40MyA3LjMyNSA0LjA5Ni0uMDA1IDcuNDE0LTMuMjkgNy40MTQtNy4zNDJhNy4zMDkgNy4zMDkgMCAwMC0yLjE4NS01LjJBNy40NyA3LjQ3IDAgMDA5LjEyIDEuNjh6IiBmaWxsPSIjMzMzIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjwvcGF0aD48L3N2Zz4="
            ></image>
          </view>
        </template>
      </custom-navbar>

      <view class="select-type-content">
        <view class="content-body">
          <view
            @click="handleModal"
            data-type="time"
            :class="['content-view', 'fz14', selectorType === 'time' ? 'selectorBg' : '']"
          >
            <view class="select-unit">今天</view>
            <view class="select-icon">
              <image class="icon" mode="heightFix"> </image>
            </view>
          </view>
          <view class="content-options" v-show="selectorType === 'time'">
            <view class="content fz14" v-for="item in timeList" :key="item.time">
              <view
                @click="handleSelectType(item, 'time')"
                :class="['contentBody', selectTime == item.day ? 'selected' : '']"
                >{{ item.time }} {{ item.day }}</view
              >
            </view>
          </view>
          <view class="modal" v-show="selectorType === 'time'" @click="handleClose"> </view>
        </view>
        <view class="content-body">
          <view
            @click="handleModal"
            data-type="result"
            :class="['content-view', 'fz14', selectorType === 'result' ? 'selectorBg' : '']"
          >
            <view class="select-unit">赛事</view>

            <view class="select-icon">
              <image class="icon" mode="heightFix"> </image>
            </view>
          </view>
          <view class="content-options" v-show="selectorType === 'result'">
            <view class="content" v-for="item in resultList" :key="item.type">
              <view
                @click="handleSelectType(item, 'result')"
                :class="['contentBody', selectResultType == item.type ? 'selected' : '']"
                >{{ item.title }}</view
              >
            </view>
          </view>
          <view class="modal" v-show="selectorType === 'result'" @click="handleClose"> </view>
        </view>
        <view class="content-body">
          <view @click="handleModal" data-type="league" :class="['content-view', 'fz14']">
            <view class="select-unit">联赛</view>
            <view class="select-icon">
              <image class="icon" mode="heightFix"> </image>
            </view>
          </view>
          <view class="cont-options-list" v-show="selectorType === 'league'">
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
              <view class="checkHeader">
                <view class="title fz14">
                  <view>全选</view>
                  <view class="divider">|</view>
                  <view>反选</view>
                </view>
                <view class="Close" @click.stop="handleClose"></view>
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
            <view class="options-button" @click="handelCheck">
              <view class="contents fz16">确认</view>
            </view>
          </view>
          <view class="modal" v-show="selectorType === 'league'" @click="handleClose"> </view>
        </view>
      </view>

      <view class="select-menu-content">
        <view
          :class="['select-ballType', 'fz13', selected === 'footBall' ? 'activeType' : '']"
          @click="handleType"
          data-type="footBall"
        >
          <image mode="widthFix" class="ballType-image"></image>
          <span>足球</span>
        </view>
        <view
          :class="['select-ballType', 'fz13', selected === 'basketBall' ? 'activeType' : '']"
          @click="handleType"
          data-type="basketBall"
        >
          <image mode="widthFix" class="ballType-image"></image>
          <span>篮球</span>
        </view>
        <view
          :class="['select-ballType', 'fz13', selected === 'tennis' ? 'activeType' : '']"
          @click="handleType"
          data-type="tennis"
        >
          <image mode="widthFix" class="ballType-image"></image>
          <span>网球</span>
        </view>
        <view
          :class="['select-ballType', 'fz13', selected === 'baseBall' ? 'activeType' : '']"
          @click="handleType"
          data-type="baseBall"
        >
          <image mode="widthFix" class="ballType-image"></image>
          <span>棒球</span>
        </view>
      </view>
      <view class="resultQuery-search" v-if="isShowSearch">
        <view class="resultQuery-input">
          <image
            class="resultQuery-image"
            mode="widthFix"
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNjY2Ij48cGF0aCBkPSJNOS4xMiAwYzUuMDM3IDAgOS4xMiA0LjA0IDkuMTIgOS4wMjJhOC45NDQgOC45NDQgMCAwIDEtMi4xOTkgNS44NjZsMy43MTIgMy42NzJjLjMzLjMzMi4zMy44NjQgMCAxLjE5NmEuOTczLjk3MyAwIDAgMS0uNjM0LjI0NC44NTcuODU3IDAgMCAxLS42LS4yNDRsLTMuNzA5LTMuNjlhOS4xNTcgOS4xNTcgMCAwIDEtNS42OSAxLjk3OGMtNS4wMzcgMC05LjEyLTQuMDQtOS4xMi05LjAyMkMwIDQuMDM5IDQuMDgzIDAgOS4xMiAwem0wIDEuNjhjLTQuMDk2LjAxNS03LjQwNSAzLjMwOS03LjM5NSA3LjM2LjAxIDQuMDUyIDMuMzM1IDcuMzMgNy40MyA3LjMyNSA0LjA5Ni0uMDA1IDcuNDE0LTMuMjkgNy40MTQtNy4zNDJhNy4zMDkgNy4zMDkgMCAwIDAtMi4xODUtNS4yQTcuNDcgNy40NyAwIDAgMCA5LjEyIDEuNjh6Ii8+PC9zdmc+"
          ></image>
          <input
            name="filter"
            placeholder-class="input-placeholder"
            type="text"
            class="fz14"
            :placeholder="$t('mine.searchTeamOrLeague')"
            @input="handleFilterArray"
            :value="inputClearValue"
          />
          <image
            v-if="showClearIcon"
            @click="clearIcon"
            class="clear-icon"
            mode="widthFix"
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTAuMjA0IDE4LjQ3NGM0LjYzMiAwIDguNDY3LTMuODM1IDguNDY3LTguNDY3IDAtNC42MjQtMy44NDMtOC40NjctOC40NzUtOC40NjctNC42MjQgMC04LjQ1OSAzLjg0My04LjQ1OSA4LjQ2NyAwIDQuNjMyIDMuODQzIDguNDY3IDguNDY3IDguNDY3em0yLjk3Mi00Ljc4MmEuNzAyLjcwMiAwIDAgMS0uNDk4LS4yMDdsLTIuNDgyLTIuNDktMi40NzQgMi40OWEuNjcuNjcgMCAwIDEtLjQ5OC4yMDcuNzAzLjcwMyAwIDAgMS0uNjk3LS43MDVjMC0uMTkxLjA3NC0uMzU3LjIwNy0uNDgybDIuNDgyLTIuNDktMi40ODItMi40OWEuNjMzLjYzMyAwIDAgMS0uMjA3LS40ODJjMC0uMzgxLjMxNS0uNjg5LjY5Ny0uNjg5LjIgMCAuMzU3LjA3NS40ODEuMjA4bDIuNDkgMi40ODIgMi41MDgtMi40OWEuNjMzLjYzMyAwIDAgMSAuNDgxLS4yMTZjLjM5IDAgLjY5Ny4zMTUuNjk3LjY5NyAwIC4xOTEtLjA1OC4zNDktLjIwNy40ODJsLTIuNDkgMi40OTggMi40ODEgMi40NzRhLjY4My42ODMgMCAwIDEgLjIwOC40OThjMCAuMzktLjMwNy43MDUtLjY5Ny43MDV6IiBmaWxsPSIjOTk5IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4="
          ></image>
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
          <view :class="['Collapse-right', 'my-skeleton']"> </view>
        </view>
      </view>
      <common-scroll
        v-show="list.length > 0"
        :list="list"
        @commonFn="handleSelect"
        @scrollChildFn="handleChild"
        :commonType="'Collapse'"
      >
      </common-scroll>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      selected: "",
      selectorType: "",
      selectTime: "",
      selectResult: "",
      selectResultType: "",
      allSelected: false,
      showClearIcon: false,
      isShowSearch: false,
      inputClearValue: "",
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
        value == "" ? JSON.parse(JSON.stringify(this.allList)) : this.transArr(this.allList, value);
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
            return Object.entries(item).some((v) => new RegExp(value + "").test(v));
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
  .result-header {
    background: #fff;
    position: sticky;
    top: 0;
    z-index: 2;

    .select-type-content {
      align-items: center;
      display: flex;
      justify-content: space-between;
      flex-direction: row;
      height: 90upx;
      position: relative;
      width: 100%;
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
          border: 2upx solid #dddddd;
          box-sizing: border-box;
          border-radius: 10upx;
          color: #333333;
          display: flex;
          flex-direction: row;
          height: 60upx;
          padding: 0 20upx;
          width: 100%;
          .select-unit {
            flex: 1 1;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .select-icon {
            box-sizing: border-box;
            .icon {
              width: 20upx;
              height: 20upx;
            }
          }
        }
        .cont-options-list {
          background-color: #fff;
          bottom: 0;
          display: flex;
          flex-direction: column;
          height: 70vh;
          left: 0;
          position: fixed;
          justify-content: space-between;
          width: 100%;
          z-index: 12;
          .options-header {
            box-shadow: 0 2upx #ddd;
            height: 100upx;
            padding: 10upx 30upx 10upx 20upx;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            flex-direction: row;
            .checkImage {
              width: 48upx;
              height: 48upx;
            }
            .checkHeader {
              width: 100%;
              display: flex;
              justify-content: space-between;
              flex-direction: row;
              align-items: center;
              .title {
                color: #333333;
                display: flex;
                justify-content: flex-start;
                flex-direction: row;
                padding: 0 20upx;
                .divider {
                  background-color: #dddddd;
                  height: 28upx;
                  margin: 0 20upx;
                  width: 1upx;
                  opacity: 0.5;
                }
              }
              .Close {
                height: 40upx;
                position: relative;
                width: 40upx;
                &::before {
                  background-color: #999999;
                  bottom: 0;
                  content: "";
                  height: 4upx;
                  left: 0;
                  margin: auto;
                  position: absolute;
                  right: 0;
                  top: 0;
                  -webkit-transform: rotate(45deg);
                  transform: rotate(45deg);
                  width: 100%;
                }
                &::after {
                  background-color: #999999;
                  bottom: 0;
                  content: "";
                  height: 4upx;
                  left: 0;
                  margin: auto;
                  position: absolute;
                  right: 0;
                  top: 0;
                  -webkit-transform: rotate(135deg);
                  transform: rotate(135deg);
                  width: 100%;
                }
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
              height: 80upx;
              padding: 0 30upx 0 20upx;
              .selectIcon {
                width: 48upx;
                height: 48upx;
              }
              .title {
                color: #333333;
                flex: 1 1;
                overflow: hidden;
                padding: 0 20upx;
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
          .options-button {
            align-items: center;
            box-shadow: 0 -2upx 12upx rgba(0, 0, 0, 0.1);
            display: flex;
            height: 160upx;
            flex-direction: row;
            padding: 0 20upx;
            .contents {
              background-color: #4c9eea;
              border: none;
              border-radius: 24upx;
              color: #fff;
              height: 90upx;
              outline: none;
              text-align: center;
              line-height: 90upx;
              width: 100%;
            }
          }
        }
        .selectorBg {
          background-color: #fff;
          border: none;
          border-radius: 10upx 10upx 0 0;
          position: relative;
          z-index: 11;
        }
        .content-options {
          background-color: #fff;
          border-radius: 10upx;
          bottom: 20upx;
          left: 50%;
          padding: 20upx;
          box-sizing: border-box;
          position: absolute;
          -webkit-transform: translate(-50%, 100%);
          transform: translate(-50%, 100%);
          width: calc(100vw - 40upx);
          z-index: 12;
          .content {
            align-items: center;
            border-radius: 10upx;
            color: #333333;
            display: flex;
            height: 90upx;
            flex-direction: row;
            justify-content: center;
            width: 100%;

            .contentBody {
              width: 100%;
              height: 100%;
              display: flex;
              justify-content: center;
              flex-direction: row;
              align-items: center;
              border-radius: 10upx;
            }
            .selected {
              background-color: #eeeeee;
              color: #4c9eea;
            }
          }
        }
        .modal {
          background-color: rgba(0, 0, 0, 0.5);
          height: 100vh;
          left: 0;
          position: fixed;
          top: 0;
          width: 100vw;
          z-index: 10;
        }
      }
    }
    .select-menu-content {
      width: 100%;
      align-items: center;
      display: flex;
      height: 90upx;
      flex-direction: row;
      overflow-x: auto;
      padding: 0 20upx;

      .select-ballType {
        align-items: center;
        border: 2upx solid #dddddd;
        border-radius: 28upx;
        display: flex;
        flex-shrink: 0;
        flex-direction: row;
        height: 60upx;
        line-height: 60upx;
        justify-content: center;
        min-width: 144upx;
        padding: 0 20upx;
        white-space: nowrap;
        box-sizing: border-box;
        overflow: hidden;
        &:not(:first-child) {
          margin-left: 20upx;
        }
        .ballType-image {
          max-height: 32upx;
          max-width: 32upx;
        }
      }
      .activeType {
        background-color: #4c9eea;
        border-color: #4c9eea;
        color: #fff;
        font-weight: 600;
      }
    }
    .resultQuery-search {
      align-items: center;
      display: flex;
      height: 112upx;
      flex-direction: row;
      box-sizing: border-box;
      padding: 0 20upx;
      width: 100%;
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
    margin-top: 20upx;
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
      .Collapse-right {
        width: 130upx;
        height: 50upx;
      }
    }
  }
}
</style>
