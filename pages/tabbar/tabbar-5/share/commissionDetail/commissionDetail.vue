<template>
  <view class="page-wrap">
    <custom-navbar :title="'佣金明细'">
      <template v-slot:rightTemp>
        <view class="icon" @click="handleModal(true)">
          <image
            class="right-icon"
            mode="widthFix"
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMiAyMGEyIDIgMCAwMS0yLTJWNGEyIDIgMCAwMTItMmgzVi43NWEuNzUuNzUgMCAwMTEuNSAwVjJoN1YuNzVhLjc1Ljc1IDAgMTExLjUgMFYyaDNhMiAyIDAgMDEyIDJ2MTRhMiAyIDAgMDEtMiAySDJ6TTEuNTA4IDMuOTFMMS41IDR2MTRhLjUuNSAwIDAwLjQxLjQ5MUwyIDE4LjVoMTZhLjUuNSAwIDAwLjQ5Mi0uNDFMMTguNSAxOFY0YS41LjUgMCAwMC0uNDEtLjQ5MUwxOCAzLjVoLTN2Ljc1YS43NS43NSAwIDExLTEuNSAwVjMuNWgtN3YuNzVhLjc1Ljc1IDAgMDEtMS41IDBWMy41SDJhLjUuNSAwIDAwLS40OTIuNDF6TTUuNzUgMTQuNWEuNzUuNzUgMCAxMTAtMS41aDguNWEuNzUuNzUgMCAxMTAgMS41aC04LjV6bTAtNC41YS43NS43NSAwIDAxMC0xLjVoOC41YS43NS43NSAwIDExMCAxLjVoLTguNXoiIGZpbGw9IiMzMzMiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PC9wYXRoPjwvc3ZnPg=="
          ></image>
        </view>
      </template>
    </custom-navbar>
    <view class="member-menu">
      <view
        v-for="item in CurrencyList"
        :key="item"
        :class="['header-selection fz14', activeType == item ? 'selected' : '']"
        @click="handleSelection(item)"
        >{{ $t(item) }}</view
      >
    </view>
    <view class="commission-head">
      <view class="left">
        <view class="time fz12" @click="handleModal(true)">
          {{ searchDate }}
          <image
            class="left-icon"
            mode="widthFix"
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTAgMTJMNyA4aDZ6IiBmaWxsPSIjOTk5IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4="
          ></image>
        </view>
        <view class="title fz12">0笔</view>
      </view>
      <view class="right fz14">
        <span>佣金总额</span>
        <span class="right-content">0</span>
      </view>
    </view>
    <view class="commission-content" v-if="commissionList.length > 0">
      <image
        src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/empty.2a9ed6e61843593a0520.png"
        mode="widthFix"
      ></image>
      <span>目前无指定区间的佣金记录</span>
    </view>
    <view class="commission-content" v-if="commissionList.length == 0">
      <image
        src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/empty.2a9ed6e61843593a0520.png"
        mode="widthFix"
      ></image>
      <span>目前无指定区间的佣金记录</span>
    </view>
    <common-modal :show.sync="modalState" class="modal" :isModalContent="true">
      <template v-slot:modalContent>
        <view class="modalContent">
          <view class="modal-logo">
            <image
              class="logo-icon"
              mode="widthFix"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTgiIGhlaWdodD0iNTgiIHZpZXdCb3g9IjAgMCA1OCA1OCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTguMjI5IDQyLjQ2NGEyLjY5MyAyLjY5MyAwIDAxLTIuNjkzLTIuNjkzdi0xOC44NWEyLjY5MyAyLjY5MyAwIDAxMi42OTMtMi42OTJoNC4wMzl2LTEuNjgzYTEuMDEgMS4wMSAwIDAxMi4wMiAwdjEuNjgzaDkuNDI0di0xLjY4M2ExLjAxIDEuMDEgMCAwMTIuMDIgMHYxLjY4M2g0LjA0YTIuNjkzIDIuNjkzIDAgMDEyLjY5MiAyLjY5MnYxOC44NWEyLjY5MyAyLjY5MyAwIDAxLTIuNjkzIDIuNjkzSDE4LjIzek0xNy41NjYgMjAuOGwtLjAxLjEyMXYxOC44NWMwIC4zMjUuMjMyLjYwMy41NTEuNjYybC4xMjIuMDEySDM5Ljc3YS42NzMuNjczIDAgMDAuNjYzLS41NTJsLjAxLS4xMjJ2LTE4Ljg1YS42NzMuNjczIDAgMDAtLjU1MS0uNjZsLS4xMjItLjAxM2gtNC4wMzl2MS4wMWExLjAxIDEuMDEgMCAwMS0yLjAyIDB2LTEuMDFoLTkuNDI1djEuMDFhMS4wMSAxLjAxIDAgMDEtMi4wMiAwdi0xLjAxSDE4LjIzYS42NzMuNjczIDAgMDAtLjY2My41NTJ6bTUuNzEyIDE0LjI1OWExLjAxIDEuMDEgMCAwMTAtMi4wMmgxMS40NDRhMS4wMSAxLjAxIDAgMTEwIDIuMDJIMjMuMjc4em0wLTYuMDU5YTEuMDEgMS4wMSAwIDExMC0yLjAyaDExLjQ0NGExLjAxIDEuMDEgMCAwMTAgMi4wMkgyMy4yNzh6IiBmaWxsPSIjOTk5IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjwvcGF0aD48L3N2Zz4="
            ></image>
          </view>
          <view class="modal-content">
            <view class="header fz14">
              <view
                @click="handlePicker('day')"
                :class="['fz14', pickerType == 'day' ? 'pickerType' : '']"
                >按日选时间</view
              >
              <image mode="widthFix" class="header-icon" :src="pickerType == 'day' ? '' : ''" />
              <view
                @click="handlePicker('month')"
                :class="['fz14', pickerType == 'month' ? 'pickerType' : '']"
                >按月选时间</view
              >
            </view>
            <view class="date-picker">
              <view class="startDate">
                <view class="date-title fz14" @click="showDatePicker('start')">
                  <span>{{ pickerType == "day" ? "自" : "月份" }}</span>
                  <span>{{ pickerType == "day" ? startTime : startTime.slice(0, -3) }}</span>
                </view>

                <view class="date-content" v-show="showPicker === 'start'">
                  <picker-view
                    :class="[
                      'picker',
                      (showPicker == 'start') | (pickerType == 'day') ? 'active-picker' : '',
                    ]"
                    :value="pickerValue"
                    @change="handlePickerChange"
                    data-type="start"
                  >
                    <picker-view-column
                      :class="['child-picker', pickerType == 'month' ? 'child-picker-month' : '']"
                    >
                      <view class="item fz16" v-for="(item, index) in date.years" :key="index"
                        >{{ item }}年</view
                      >
                    </picker-view-column>
                    <picker-view-column
                      :class="['child-picker', pickerType == 'month' ? 'child-picker-month' : '']"
                    >
                      <view class="item fz16" v-for="(item, index) in date.months" :key="index"
                        >{{ item }}月</view
                      >
                    </picker-view-column>
                    <picker-view-column class="child-picker" v-if="pickerType == 'day'">
                      <view class="item fz16" v-for="(item, index) in date.days" :key="index"
                        >{{ item }}日</view
                      >
                    </picker-view-column>
                  </picker-view>
                </view>
              </view>
              <view class="endDate" v-if="pickerType == 'day'">
                <view class="date-title fz14" @click="showDatePicker('end')">
                  <span>至</span>
                  <span>{{ endTime }}</span>
                </view>
                <view class="date-content" v-show="showPicker === 'end'">
                  <picker-view
                    :class="['picker', showPicker == 'end' ? 'active-picker' : '']"
                    :value="pickerEndValue"
                    @change="handlePickerChange"
                    data-type="end"
                  >
                    <picker-view-column :class="'child-picker'">
                      <view class="item fz16" v-for="(item, index) in date.years" :key="index"
                        >{{ item }}年</view
                      >
                    </picker-view-column>
                    <picker-view-column class="child-picker">
                      <view class="item fz16" v-for="(item, index) in date.months" :key="index"
                        >{{ item }}月</view
                      >
                    </picker-view-column>
                    <picker-view-column class="child-picker">
                      <view class="item fz16" v-for="(item, index) in date.days" :key="index"
                        >{{ item }}日</view
                      >
                    </picker-view-column>
                  </picker-view>
                </view>
              </view>
            </view>
          </view>
          <view class="modal-footer">
            <common-button @click="handleModal(false, 'ready')">确定</common-button>
            <common-button @click="handleModal(false)" type="text">取消</common-button>
          </view>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestCommissionDetails } from "../../../../../api/user";

export default {
  data() {
    return {
      activeType: "",
      CurrencyList: ["全部会员", "一级会员", "二级会员"],
      modalState: false,
      pickerType: "day",
      startTime: "",
      endTime: "",
      searchDate: "",
      showPicker: "start",
      date: {
        years: [],
        year: "",
        months: [],
        month: "",
        days: [],
        day: "",
      },
      pickerValue: [],
      pickerEndValue: [],
      activePicker: "",
      commissionList: [],
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.handleInitial();
      this.handleCommission({
        startDate: this.startTime,
        endDate: this.endTime,
        pageSize: 10,
        pageIndex: 1,
      });
    });
  },

  methods: {
    handleInitial() {
      const date = new Date();
      const year = date.getFullYear();
      const years = [year];
      const month = date.getMonth() + 1;
      const days = [];
      const day = date.getDate();
      const months = [month - 1, month];
      for (let i = 1; i <= day; i++) {
        days.push(i);
      }
      this.date.years = years;
      this.date.months = months;
      this.date.days = days;
      this.date.year = year;
      this.date.month = month;
      this.date.day = day;
      this.pickerValue = [0, months.findIndex((v) => v == month), 0];
      this.pickerEndValue = [0, month - 1, days.length];
      this.startTime = year + "-" + this.transNumber(month) + "-" + this.transNumber(1);
      this.endTime = year + "-" + this.transNumber(month) + "-" + this.transNumber(day);
      this.searchDate =
        "01-" +
        this.transNumber(month) +
        " ~ " +
        this.transNumber(day) +
        "-" +
        this.transNumber(month);
    },
    handleCommission(params) {
      requestCommissionDetails(params).then((res) => {
        const { code } = res;
        if (code != 200) return;
        const {
          data: { list },
        } = res;
        this.commissionList = list;
      });
    },
    handleSelection(params) {
      this.activeType = params;
    },
    transNumber(num) {
      return num > 9 ? num : "0" + num;
    },
    handleModal(payload, type) {
      const { days, months, month, years, day } = this.date;
      const selectMonth = this.transNumber(months[this.pickerValue[1]]);
      const selectDay = this.transNumber(days[this.pickerValue[2]]);
      const selectAllday = new Date(
        new Date(years[this.pickerValue[0]], selectMonth).setDate(0)
      ).getDate();

      if (type) {
        if (this.pickerType == "month") {
          const startTimer =
            (month == selectMonth ? this.transNumber(1) : this.transNumber(days[days.length - 1])) +
            "-" +
            selectMonth;
          const endTime = (month == selectMonth ? day : selectAllday) + "-" + selectMonth;
          this.searchDate = startTimer + " ~ " + endTime;
          const start =
            years[0] + "-" + selectMonth + "-" + this.transNumber(days[days.length - 1]);
          const end = years[0] + "-" + selectMonth + "-" + selectAllday;
          this.handleCommission({
            startDate: start,
            endDate: end,
            pageSize: 10,
            pageIndex: 1,
          });
        } else {
          const timeArr = this.startTime.slice(5).split("-");
          const timeEnd = this.endTime.slice(5).split("-");
          const start = timeArr[1] + "-" + timeArr[0];
          const end = timeEnd[1] + "-" + timeEnd[0];
          this.searchDate = start + " ~ " + end;
          this.handleCommission({
            startDate: this.startTime,
            endDate: this.endTime,
            pageSize: 10,
            pageIndex: 1,
          });
        }
      }

      this.modalState = payload;
    },
    handlePicker(payload) {
      this.pickerType = payload;
      if (this.showPicker !== "start") this.showPicker = "start";
    },
    handlePickerChange(params) {
      const {
        detail: { value },
        target: {
          dataset: { type },
        },
      } = params;
      if (type == "start") {
        this.startTime =
          this.date.years[value[0]] +
          "-" +
          this.transNumber(this.date.months[value[1]]) +
          "-" +
          this.transNumber(value[2] + 1);
        this.pickerValue = value;
      } else {
        this.endTime =
          this.date.years[value[0]] +
          "-" +
          this.transNumber(this.date.months[value[1]]) +
          "-" +
          this.transNumber(value[2] + 1);
        this.pickerEndValue = value;
      }
    },
    showDatePicker(params) {
      this.showPicker = params;
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  .icon {
    display: flex;
    justify-content: center;
    align-items: center;
    .right-icon {
      width: 40upx;
      height: 40upx;
    }
  }
  .modal {
    z-index: 1000;
    .modalContent {
      width: 600upx;
      position: relative;
      background: $uni-bg-color;
      animation-duration: 52ms;
      animation-name: mybgcolor;
      border-radius: 40upx;
      .modal-logo {
        position: absolute;
        margin: 0 auto;
        left: 0;
        right: 0;
        top: -55upx;
        width: 112upx;
        height: 112upx;
        border-radius: 50%;
        background: $uni-bg-color;
        .logo-icon {
          width: 100%;
        }
      }
      .modal-content {
        width: 100%;
        box-sizing: border-box;
        padding: 68upx 20upx 30upx 20upx;
        .header {
          width: 100%;
          display: flex;
          justify-content: space-around;
          height: 60upx;
          color: $uni-text-color-grey;
          .header-icon {
            width: 40upx;
            height: 40upx;
          }
          .pickerType {
            font-weight: 600;
            color: $uni-color-primary;
          }
        }
      }
      .modal-footer {
        padding: 0 20upx 40upx 20upx;
        & :last-child {
          margin: 0;
        }
      }
      .date-picker {
        .startDate,
        .endDate {
          width: 100%;
          background-color: #fff;
          border-radius: 20upx;
          box-shadow: 4upx 4upx 12upx 0 rgba(0, 0, 0, 0.1);
          margin: 30upx 0 0;
          min-height: 72upx;
          box-sizing: border-box;
          padding: 0 20upx;
          .date-title {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: $uni-text-color-grey;
            height: 72upx;
            & :last-of-type {
              color: $uni-color-primary;
            }
          }
          .date-content {
            padding: 30upx 0;
            width: 100%;

            .picker {
              width: 100%;
              box-sizing: border-box;
              height: 200upx;
              overflow: hidden;
              display: flex;
              flex-direction: row;
              align-items: center;
              padding: 20upx;
              .child-picker {
                width: 200upx;
                /deep/ .uni-picker-view-indicator::before {
                  border-top: 2upx solid #ccc;
                }
                /deep/ .uni-picker-view-indicator::after {
                  border-bottom: 2upx solid #ccc;
                }
              }
              .child-picker-month {
                width: 400upx;
              }
              .item {
                // line-height: 200upx;
                color: #9b9b9b;
                text-align: center;
              }
            }
            .active-picker {
              /deep/ .uni-picker-view-content {
                animation-duration: 0.2s;
                animation-name: mypicker;
              }
            }
          }
        }
      }
    }
    @keyframes mybgcolor {
      0% {
        transform: scale(0.9);
      }

      100% {
        transform: scale(1);
      }
    }
    @keyframes mypicker {
      0% {
        transform: translateY(-120upx) translateZ(0px);
      }
      50% {
        transform: translateY(-60upx) translateZ(0px);
      }
      100% {
        transform: translateY(0px) translateZ(0px);
      }
    }
  }
  .member-menu {
    width: 100%;
    background: $uni-bg-color;
    display: flex;
    height: 90upx;
    flex-wrap: nowrap;
    box-sizing: border-box;
    padding: 0 30upx;
    overflow-x: auto;
    justify-content: space-between;
    align-items: center;
    .header-selection {
      flex: 1 1 auto;
      align-items: center;
      display: flex;
      justify-content: center;
      transition-duration: 0.15s;
      text-align: center;
      white-space: nowrap;
      box-sizing: border-box;
      padding: 16upx;
      height: 58upx;
      border-radius: 28upx;
    }
    .selected {
      background: $uni-color-primary;
      color: $uni-text-color-inverse;
      font-weight: 600;
    }
  }
  .commission-head {
    padding: 0 20upx;
    width: 100%;
    height: 108upx;
    display: flex;
    box-sizing: border-box;
    justify-content: space-between;
    align-items: center;
    .left {
      display: flex;
      align-items: center;
      color: $uni-text-color-title;
      .time {
        display: flex;
        align-items: center;
        height: 40upx;
        box-sizing: border-box;
        padding: 20upx;
        background: $uni-bg-color;
        border-radius: 36upx;
        .left-icon {
          width: 40upx;
          height: 40upx;
        }
      }

      .title {
        margin-left: 20upx;
      }
    }
    .right {
      .right-content {
        color: $uni-color-primary;
        font-weight: 600;
        margin-left: 20upx;
      }
    }
  }
  .commission-content {
    width: 100%;
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 20vh;
    color: #ddd;
    text-align: center;
    span {
      margin-top: 30upx;
      padding: 0 20upx;
    }
    image {
      width: 200upx;
    }
  }
}
</style>
