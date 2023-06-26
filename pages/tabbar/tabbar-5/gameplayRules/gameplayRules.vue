<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.gamePlayRules')"> </custom-navbar>
    <view class="match-handicap" ref="">
      <view class="match-scroll">
        <view
          v-show="ruleList.length == 0"
          v-for="(item, index) in new Array(3)"
          :key="index"
          :class="['handicap-content', 'fz14', 'my-skeleton']"
        >
        </view>
        <view
          v-show="ruleList.length != 0"
          v-for="item in ruleList"
          :key="item.id"
          :class="[
            'handicap-content',
            'fz14',
            activeHandicap.id == item.id ? 'active-handicap' : '',
          ]"
          @click="handleHandicap(item)"
        >
          {{ item.title }}
        </view>
      </view>
    </view>
    <view class="skeleton-content" v-if="content.length == 0">
      <view class="my-skeleton head"> </view>
      <view class="my-skeleton footer"></view>
      <view class="my-skeleton body"></view>
      <view class="my-skeleton head"> </view>
      <view class="my-skeleton footer"></view>
      <view class="my-skeleton body"></view>
      <view class="my-skeleton footer"></view>
      <view class="my-skeleton head"> </view>
      <view class="my-skeleton footer"></view>
      <view class="my-skeleton body"></view>
      <view class="my-skeleton footer"></view>
    </view>
    <view class="editor-container" v-if="content.length > 0">
      <rich-text
        v-for="item in content"
        :key="item.id"
        :nodes="item.value"
        v-show="activeHandicap.id == item.id"
      ></rich-text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      ruleList: [{ title: 123123, id: 1 }],
      activeHandicap: {},
      content: [],
    };
  },
  mounted() {
    const arr = [];
    this.ruleList.map((item) => {
      arr.push({ value: item.content, id: item.id });
    });
    this.content = arr;
    this.activeHandicap = arr[0];
  },
  methods: {
    handleHandicap(params) {
      this.activeHandicap = params;
    },
  },
};
</script>

<style lang="scss">
.page-wrap {
  .match-handicap {
    background-color: $uni-bg-color;
    overflow: hidden;
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
    .match-scroll {
      height: 98upx;
      box-sizing: border-box;
      width: 100%;
      align-items: center;
      display: flex;
      flex-direction: row;
      overflow-x: auto;
      padding: 0 40upx;

      .handicap-content {
        border-radius: 16upx;
        display: flex;
        justify-content: center;
        align-items: center;
        color: $uni-text-color-title;
        background: #efefef;
        font-weight: 400;
        flex-shrink: 0;
        margin-right: 24upx;
        padding: 20upx 28upx;
      }
      .active-handicap {
        background: rgba(25, 116, 254, 0.08);
        color: $uni-color-primary;
      }
      .my-skeleton {
        width: 20%;
      }
    }
  }
  .editor-container {
    font: inherit;
    font-size: calc(32upx * 1) !important;
    margin: 0;
    line-height: 1;
  }

  .skeleton-content {
    width: 100%;
    min-height: 60vh;
    display: flex;
    justify-content: space-around;
    flex-direction: column;
    align-items: flex-start;
    .head,
    .body,
    .footer {
      min-height: 50upx;
    }
    .head {
      width: 80%;
    }
    .body {
      width: 50%;
    }
    .footer {
      width: 30%;
    }
  }
}
</style>
