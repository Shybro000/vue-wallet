<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.timeZoneSelection')"> </custom-navbar>
    <view class="timeZone-search">
      <view class="timeZone-input">
        <image
          class="timeZone-image"
          mode="widthFix"
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNjY2Ij48cGF0aCBkPSJNOS4xMiAwYzUuMDM3IDAgOS4xMiA0LjA0IDkuMTIgOS4wMjJhOC45NDQgOC45NDQgMCAwIDEtMi4xOTkgNS44NjZsMy43MTIgMy42NzJjLjMzLjMzMi4zMy44NjQgMCAxLjE5NmEuOTczLjk3MyAwIDAgMS0uNjM0LjI0NC44NTcuODU3IDAgMCAxLS42LS4yNDRsLTMuNzA5LTMuNjlhOS4xNTcgOS4xNTcgMCAwIDEtNS42OSAxLjk3OGMtNS4wMzcgMC05LjEyLTQuMDQtOS4xMi05LjAyMkMwIDQuMDM5IDQuMDgzIDAgOS4xMiAwem0wIDEuNjhjLTQuMDk2LjAxNS03LjQwNSAzLjMwOS03LjM5NSA3LjM2LjAxIDQuMDUyIDMuMzM1IDcuMzMgNy40MyA3LjMyNSA0LjA5Ni0uMDA1IDcuNDE0LTMuMjkgNy40MTQtNy4zNDJhNy4zMDkgNy4zMDkgMCAwIDAtMi4xODUtNS4yQTcuNDcgNy40NyAwIDAgMCA5LjEyIDEuNjh6Ii8+PC9zdmc+"
        ></image>
        <input
          name="filter"
          placeholder-class="input-placeholder"
          type="text"
          :placeholder="$t('mine.searchCountryCity')"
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
    <view class="timeZone-content">
      <view class="page-tips">{{ $t("mine.timeZoneChange") }}</view>
      <custom-skeleton :show="timeZoneShow" :isDefault="false">
        <template>
          <view :class="['Time-List-Item']" v-for="(item, index) in new Array(4)" :key="index">
            <view :class="['Time-Item-left', 'Time-Item']">
              <p class="tips fz16"></p>
              <p></p>
            </view>
            <view :class="['Time-Item-right', 'Time-Item']">
              <p class="tips fz16"></p>
              <p></p>
            </view>
          </view>
        </template>
      </custom-skeleton>
      <common-scroll
        v-if="!timeZoneShow"
        :list="list"
        :defaultSelect="defaultSelect"
        :commonType="'Replace'"
      >
        <template v-slot:TimeZone="{ StyleType, item, index }">
          <view
            :class="['Time-List-Item', `bg-${StyleType}`]"
            @click="handleSelect({ params: item, index })"
          >
            <view :class="['Time-Item-left', 'Time-Item', index == 0 ? 'isActive' : '']">
              <p class="tips fz16">{{ $t(`area.${item.city}`) }}</p>
              <p>{{ $t(`city.${item.country}`) }}</p>
            </view>
            <view :class="['Time-Item-right', 'Time-Item', index == 0 ? 'isActive' : '']">
              <p class="tips fz16">GMT{{ $transNumber(item.differ) }}:00</p>
              <p>06-05 (星期四)</p>
            </view>
          </view>
        </template>
      </common-scroll>
    </view>
  </view>
</template>

<script>
import { requestSetTimezone, requestTimezoneList } from "../../../../api/app";
import customSkeleton from "../../../../component/custom-skeleton/custom-skeleton.vue";
export default {
  components: { customSkeleton },
  data() {
    return {
      list: [],
      allTimeZone: [],
      defaultSelect: "",
      showClearIcon: false,
      inputClearValue: "",
      timeZoneShow: true,
    };
  },
  mounted() {
    requestTimezoneList({ lang: "en" })
      .then((res) => {
        const { code } = res;
        if (code != 200) return;

        if (this.$store.state.user.userInfo.timezone)
          this.defaultSelect = this.$store.state.user.userInfo.timezone;
        const defaultIndex = res.data.findIndex((item) => {
          return item.differ == this.$store.state.user.userInfo.timezone;
        });
        const defaultObj = res.data.splice(defaultIndex, 1);
        res.data.unshift(defaultObj[0]);
        this.allTimeZone = res.data;
        this.list = res.data;
        this.timeZoneShow = false;
      })
      .catch((err) => {
        console.log(err);
      });
  },
  methods: {
    handleSelect(payload) {
      const { userInfo } = this.$store.state.user;
      const {
        params: { differ },
        index,
      } = payload;
      const arr = JSON.parse(JSON.stringify(this.list));
      arr[index] = arr[0];
      arr[0] = payload.params;
      this.list = arr;
      const timer = differ > 0 ? "+" + differ : differ;
      userInfo.timezone = timer;
      this.$store.commit("user/SET_USERINFO", userInfo);
      requestSetTimezone({ timezone: timer + "" }).then((res) => {
        const { code } = res;
        if (code != 200) return;
      });
    },
    clearIcon() {
      this.inputClearValue = "";
      this.showClearIcon = false;
      const showCountryList = JSON.parse(JSON.stringify(this.allTimeZone));
      this.list = showCountryList;
    },
    handleFilterArray(event) {
      const value = event.detail.value;
      this.inputClearValue = value;
      const showCountryList =
        value == ""
          ? JSON.parse(JSON.stringify(this.allTimeZone))
          : this.handleQuery(this.allTimeZone, value);
      this.list = showCountryList;
      this.showClearIcon = event.detail.value.length > 0;
    },
    handleQuery(arr, value) {
      let result = arr.filter((v) => Object.values(v).some((v) => new RegExp(value + "").test(v)));
      return this.handleUnique(result);
    },
    handleUnique(arr) {
      const res = new Map();
      return arr.filter((arr) => !res.has(arr.code) && res.set(arr.code, 1));
    },
  },
};
</script>

<style lang="scss">
.page-wrap {
  .timeZone-search {
    box-sizing: border-box;
    padding: 0 20upx;
    margin: 20upx 0;
    .timeZone-input {
      box-sizing: border-box;
      width: 100%;
      height: 60upx;
      padding: 0 20upx;
      border-radius: 40upx;
      background: #fff;
      display: flex;
      flex-direction: row;
      justify-content: start;
      align-items: center;
      input {
        padding-left: 30upx;
        padding-right: 30upx;
        width: 100%;
      }
      .input-placeholder {
        flex-direction: row;
        display: flex;
        align-items: center;
        font-size: 28upx;
        opacity: 0.6;
        justify-content: flex-start;
      }
      .timeZone-image {
        width: 40upx;
        height: 40upx;
      }
      .clear-icon {
        width: 50upx;
      }
    }
  }
  .page-tips {
    margin: 20upx 0 40upx 30upx;
    font-size: 28upx;
    line-height: 28upx;
  }
  // 选择时间类型

  .Time-List-Item {
    width: auto;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    flex-direction: row;
    align-items: center;
    position: relative;
    overflow: hidden;
    height: 120upx;
    border-bottom: 2upx solid rgb(229, 231, 235);
    padding: 0 30upx;
    .Time-Item {
      font-size: 24upx;
      line-height: 24upx;
      margin-bottom: 14upx;
      margin-top: 14upx;
      .tips {
        font-size: 32upx;
        line-height: 32upx;
        color: rgb(51, 51, 51);
      }
      p {
        margin: 14upx 0;
        color: rgb(153, 153, 153);
      }
    }
    .isActive {
      .tips {
        color: rgb(76, 158, 234);
        font-weight: 600;
      }
      &:after {
        content: "";
        display: block;
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        pointer-events: none;
        background-image: radial-gradient(
          circle,
          rgba(59, 130, 246, 0.5) 10%,
          rgba(0, 0, 0, 0) 10.01%
        );
        background-repeat: no-repeat;
        background-position: 50%;
        transform: scale(10);
        opacity: 0;
        transition: transform 0.5s, opacity 1s;
      }
      &:active:after {
        transform: scale(0);
        opacity: 0.7;
        transition: 0s;
      }
    }
  }
  .bg-primary {
    background-color: #fff;
  }
  .my-skeleton {
    .Time-List-Item {
      width: 100%;
    }
    .Time-Item {
      & :first {
        flex: 0.8;
      }
      & :last-of-type {
        width: 160upx;
      }
      p {
        width: 100%;
        background-image: unset;
        height: 10upx;
        box-shadow: unset;
        border: #c0c0c0;
        border-radius: 0.25rem;
        animation: mybgcolor 2s linear 0s infinite normal;
      }
    }
    @keyframes mybgcolor {
      0% {
        background-color: $uni-bg-color;
      }
      50% {
        background-color: rgba(0, 0, 0, 0.2);
      }
      100% {
        background-color: $uni-bg-color;
      }
    }
  }
}
</style>
