<template>
  <view class="page-wrap">
    <custom-navbar title="Event Settings" :isGoBack="false" :isNotice="true">
    </custom-navbar>
    <common-card title="Theme" class="card-div">
      <!-- <template v-slot:cardHead>
        <view>123</view>
      </template> -->
      <view class="card-list">
        <view
          class="dataList"
          v-for="(item, index) in dataList"
          :key="index"
          @click="listClick(item.id)"
          :class="index === radioCurrent ? 'radiOn' : ''"
        >
          <view class="left-radio">
            <view
              :class="['radio-view', index === radioCurrent ? 'active' : '']"
              :value="item.id + ''"
            />
          </view>
          <view class="textImg">
            {{ item.name }}
          </view>
        </view>
      </view>
    </common-card>
    <common-card title="Bet Settings" class="card-div">
      <!-- <template v-slot:cardHead>
        <view>123</view>
      </template> -->
      <view class="card-list">
        <view
          class="dataList"
          v-for="(item, index) in dataList"
          :key="index"
          @click="listClick(item.id)"
          :class="index === radioCurrent ? 'radiOn' : ''"
        >
          <view class="left-radio">
            <view
              :class="['radio-view', index === radioCurrent ? 'active' : '']"
              :value="item.id + ''"
            />
          </view>
          <view class="textImg">
            {{ item.name }}
          </view>
        </view>
      </view>
    </common-card>
    <common-card title="Odds Preference" class="card-div">
      <!-- <template v-slot:cardHead>
        <view>123</view>
      </template> -->
      <view class="card-list">
        <view
          class="dataList"
          v-for="(item, index) in dataList"
          :key="index"
          @click="listClick(item.id)"
          :class="index === radioCurrent ? 'radiOn' : ''"
        >
          <view class="left-radio">
            <view
              :class="['radio-view', index === radioCurrent ? 'active' : '']"
              :value="item.id + ''"
            />
          </view>
          <view class="textImg">
            {{ item.name }}
          </view>
        </view>
      </view>
    </common-card>
    <common-card title="Soccer Goal Notification" class="card-div">
      <!-- <template v-slot:cardHead>
        <view>123</view>
      </template> -->
      <view class="card-list">
        <view
          class="dataList"
          v-for="(item, index) in dataList"
          :key="index"
          @click="listClick(item.id)"
          :class="index === radioCurrent ? 'radiOn' : ''"
        >
          <view class="left-radio">
            <view
              :class="['radio-view', index === radioCurrent ? 'active' : '']"
              :value="item.id + ''"
            />
          </view>
          <view class="textImg">
            {{ item.name }}
          </view>
        </view>
      </view>
    </common-card>
    <common-card title="Push Sound Notification" class="card-div" tips="Click to listen the sound">
      <!-- <template v-slot:cardHead>
        <view>123</view>
      </template> -->
      <view class="card-list">
        <view
          class="dataList"
          v-for="(item, index) in dataList"
          :key="index"
          @click="listClick(item.id)"
          :class="index === radioCurrent ? 'radiOn' : ''"
        >
          <view class="left-radio">
            <view
              :class="['radio-view', index === radioCurrent ? 'active' : '']"
              :value="item.id + ''"
            />
          </view>
          <view class="textImg">
            {{ item.name }}
          </view>
        </view>
      </view>
    </common-card>
  </view>
</template>

<script>
export default {
  data() {
    return {
      dataList: [
        {
          id: 0,
          name: "International",
        },
        {
          id: 1,
          name: "Asia",
        },
      ],
      radioCurrent: "",
    };
  },
  methods: {
    listClick(titleId) {
      this.radioCurrent = titleId;
    },
  },
};
</script>

<style lang="scss">
.page-wrap {
  &:first-of-type .card-div{
    margin-top: 32upx;
  }
  .card-div {
    margin-bottom: 28upx;
  }
  
  .dataList {
    width: 100%;
    height: 98upx;

    display: flex;
    justify-content: flex-start;
    align-items: center;
    .left-radio {
      width: 52upx;
      height: 52upx;
      display: flex;
      margin-right: 23upx;
      justify-content: center;
      align-items: center;
    }
    .radio-view {
      width: 40upx;
      height: 40upx;
      border: 1upx solid $uni-text-color-title;
      border-radius: 50%;
      box-sizing: border-box;
      padding: 6rpx;
    }
    .active {
      background-color: $uni-color-primary;
      border-color: $uni-color-primary;
      background-clip: content-box;
    }
  }
}
</style>
