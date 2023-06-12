<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.activity')" :isLeft="true">
      <template v-slot:rightTemp>
        <view @click="onClickLeft" class="nav-img">
          <image
            mode="widthFix"
            src="https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/kVND.png"
          ></image>
        </view>
      </template>
    </custom-navbar>
    <view class="activity-header">
      <view class="menu-head">
        <view
          v-for="(item, index) in menuList"
          :class="['menu', active.title == item.title ? 'active-menu' : '']"
          @click="handleMove({ item, index })"
          :key="item.title"
        >
          <image :src="item.icon" :class="[Object.keys(item).length === 0 ? 'my-skeleton' : '']" />
          <view v-if="Object.keys(item).length !== 0" class="title">{{ item.title }}</view>
        </view>
      </view>
      <view
        class="moveView"
        v-if="Object.keys(menuList[0]).length != 0"
        :style="{ transform: `translate(${moveLength})` }"
      ></view>
    </view>
    <view class="activity-content">
      <view class="content-body" v-if="mobileList.length == 0">
        <view :class="['icon','my-skeleton' ]"></view>
        <view :class="['content-footer', ]">
          <view class="value">
            <view :class="['tips fz20', 'my-skeleton']"></view>
            <view :class="['title fz13', 'my-skeleton']"></view>
          </view>
          <view class="currency">
            <image :class="['currency-icon', 'my-skeleton']" mode="widthFix" src="" />
          </view>
        </view>
      </view>
      <view
        class="content-body"
        v-show="mobileList.length > 0"
        v-for="item in mobileList"
        :key="item.id"
        @click="handleDetails(item)"
      >
        <view :class="['icon']" :style="{ backgroundImage: 'url(' + item.picUrl + ')' }"></view>
        <view :class="['content-footer']">
          <view class="value">
            <view :class="['tips fz20']">{{ item.title }}</view>
            <view :class="['title fz13']"
              >{{ $getLocalTime(item.promotionStart, null, "month") }}- 永久有效 (GMT{{
                $transNumber(timeZone | (-new Date().getTimezoneOffset() / 60))
              }}:00)</view
            >
          </view>
          <view class="currency">
            <image
              :class="['currency-icon']"
              mode="widthFix"
              src="https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/kVND.png"
            />
          </view>
        </view>
      </view>
    </view>
    <common-popup size="lg" :show.sync="curencyShow" title="筛选币种">
      <view class="curency-wrap">
        <view
          @click="handleSetCurency(child, i)"
          class="curency-item fz15"
          v-for="(child, i) in currencyColumns"
          :key="i"
          :class="currentCurencyIndex == i ? 'active' : ''"
        >
          <image
            class="curency-icon"
            src="https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/kVND.png"
          ></image>
          {{ child.name }}<view class="curency-tip fz13">({{ child.code }})</view>
        </view>
      </view>
    </common-popup>
  </view>
</template>

<script>
export default {
  data() {
    return {
      menuList: [{}, {}, {}, {}, {}, {}, {}],
      moveLength: 0,
      timeZone: 0,
      mobileList: [
      {
          currency: "nVND",
          forever: true,
          gameType: -1,
          id: 1663,
          indexPicUrl: "",
          picUrl:
            "https://be-source.czcbnnm.com/tiger/prod/upload/promotion/img.d63b65b028.1682493664814.png",
          promotionEnd: "2037-12-31 17:00:00",
          promotionStart: "2022-03-15 17:00:00",
          promotionStatus: 0,
          promotionType: 10,
          timeRange: 3,
          title: "体育首投绝无风险 负盈返还高达100%",
          __typename: "PromotionMasterForMobileVO",
        },
      ],
      active: "",
      currentCurencyIndex: "",
      curencyShow: false,
      currencyColumns: [],
    };
  },
  mounted() {
    this.timeZone = this.$store.state.user.userInfo.timeZone;
    this.menuList = [
      {
        title: "全部游戏",
        icon: "",
        tid: "all",
      },
      {
        title: "体育赛事",
        icon: "",
        tid: "all",
      },
      {
        title: "真人荷官",
        icon: "",
        tid: "all",
      },
      {
        title: "彩票",
        icon: "",
        tid: "all",
      },
      {
        title: "棋牌游戏",
        icon: "",
        tid: "all",
      },
      {
        title: "老虎机",
        icon: "",
        tid: "all",
      },
      {
        title: "捕鱼游戏",
        icon: "",
        tid: "all",
      },
      {
        title: "赛马",
        icon: "",
        tid: "all",
      },
    ];
  },
  methods: {
    onClickLeft() {
      this.curencyShow = true;
    },
    handleMove(params) {
      const { item, index } = params;
      this.active = item;
      this.moveLength = index * 116 + "upx";
    },
    handleDetails() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/activity/activityDetails/activityDetails",
      });
    },
    handleSetCurency() {},
  },
};
</script>

<style lang="scss">
.page-wrap {
  .nav-img {
    width: 60upx;
    height: 60upx;
    image {
      width: 100%;
    }
  }
  .activity-header {
    overflow-x: auto;
    width: 100%;
    .menu-head {
      display: flex;
      height: 100upx;
    }
    .menu {
      display: flex;
      min-width: 116upx;
      height: 100%;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 0 8upx;
      box-sizing: border-box;
      white-space: nowrap;
      color: $uni-text-color-grey;
      image {
        width: 80upx;
        height: 80upx;
      }
      .title {
        min-height: 26upx;
        font-size: 20upx;
        --tw-scale-x: 0.85;
        --tw-scale-y: 0.85;
        --tw-translate-x: 0;
        --tw-translate-y: 0;
        --tw-rotate: 0;
        --tw-skew-x: 0;
        --tw-skew-y: 0;
        transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate))
          skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x))
          scaleY(var(--tw-scale-y));
      }
    }
    .moveView {
      width: 120upx;
      height: 4upx;
      background: $uni-color-primary;
      transition: all 0.3s;
    }
    .active-menu {
      color: $uni-color-primary;
    }
  }
  .activity-content {
    width: 100%;
    padding: 20upx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    .content-body {
      width: 100%;
      min-height: 416upx;
      display: flex;
      flex-direction: column;
      margin-bottom: 20upx;
      border-radius: 20upx;
      background: $uni-bg-color;
      .icon {
        width: 100%;
        height: 296upx;
        background-repeat: no-repeat;
        background-position: 50%;
        background-size: auto 100%;
      }
     
    }
    .content-footer {
      width: 100%;
      height: 140upx;
      display: flex;
      justify-content: space-between;
      box-sizing: border-box;
      padding: 20upx;
      flex-direction: row;
      .value {
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        min-width: 0;
        .tips {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          line-height: 60upx;
          min-width: 400upx;
          min-height: 30upx;
        }
        .title {
          min-width: 200upx;
          min-height: 30upx;
          line-height: 32upx;
          color: $uni-text-color-title;
        }
      }
      .currency {
        align-items: center;
        display: flex;
        justify-content: center;
        min-width: 80upx;
        .currency-icon {
          width: 52upx;
          height: 52upx;
        }
      }
    }
  }
}
</style>
