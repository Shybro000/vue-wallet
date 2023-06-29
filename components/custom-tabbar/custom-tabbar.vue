<template>
  <view :class="['tabbar-wrap', tabbarHide ? 'hide' : '']">
    <view class="tabbar-list">
      <view class="tabbar-item" v-for="(child, i) in tabList" :key="i" @click="switchTab(i + 1)">
        <view class="tabbar-svg">
          <x-lottie
            :ref="`lottie${i}`"
            class="lottie_icon"
            :option="{
              path: child.json,
              autoplay: false,
              loop: true,
            }"
          />
          <view v-if="tabHotList[0].hot" class="hotPoint"></view>
        </view>
        <text :class="['tabbar-name', currentTab == i + 1 ? 'active' : null]">{{
          child.title
        }}</text>
      </view>
    </view>
  </view>
</template>

<script lang="js">
import '../../uni.scss';
import json1 from '../../static/json/1.json';
import json2 from '../../static/json/2.json';
import json3 from '../../static/json/3.json';
import json4 from '../../static/json/4.json';
import json5 from '../../static/json/5.json';



export default {
  data() {
    return {
      tabList:[{title:'Home',json:json1,action:'stop'},
      {title:'Casino',json:json2,action:'stop'},
      {title:'In-Plays',json:json3,action:'stop'},
      {title:'History',json:json4,action:'stop'},
      {title:'Me',json:json5,action:'stop'}]
    };
  },
  mounted() {
  },
  computed: {
    currentTab() {
      return this.$store.state.app.currentTab;
    },
    tabbarHide() {
      return this.$store.state.app.tabbarHide;
    },
    tabHotList() {
      return this.$store.state.app.tabHotList;
    },
  },
  watch:{
    tabbarHide:{handler(val){
      console.log(val);
    }}
  },
  methods: {
    handlePlayLottie(index){
      this.tabList.map((item,i)=>{
        if(i==(index-1)){
          this.$refs[`lottie${i}`][0].goToAndStop(60,true);
        }else{
          this.$refs[`lottie${i}`][0].goToAndStop(0);
        }
      })
    },
    switchTab(index) {
      this.$store.commit("app/SET_CURRENT_TEB", index);
      // this.handlePlayLottie()
      switch (index) {
        case 1:
          uni.switchTab({
            url: "/pages/tabbar/tabbar-1/tabbar-1",
          });
          break;
        case 2:
          uni.switchTab({
            url: "/pages/tabbar/tabbar-2/tabbar-2",
          });
          break;
        case 3:
          uni.switchTab({
            url: "/pages/tabbar/tabbar-3/tabbar-3",
          });
          break;
        case 4:
          uni.switchTab({
            url: "/pages/tabbar/tabbar-4/tabbar-4",
          });
          break;
        case 5:
          uni.switchTab({
            url: "/pages/tabbar/tabbar-5/tabbar-5",
          });
          break;

        default:
          break;
      }
    },
  },
};
</script>

<style lang="scss">
.tabbar-wrap {
  top: auto;
  background-color: #fff;
  bottom: 0;
  box-shadow: 0 0 20rpx 0 rgba(0, 0, 0, 0.1);
  left: 0;
  position: fixed;
  transition: -webkit-transform 0.3s ease-out;
  transition: transform 0.3s ease-out;
  transition: transform 0.3s ease-out, -webkit-transform 0.3s ease-out;
  width: 750rpx;
  z-index: 2;
  transform: translateY(0);
}
.hide {
  transform: translateY(194rpx);
}
.tabbar-list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: row;
  width: 750rpx;
  height: 104rpx;
}
.tabbar-item {
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  width: 150rpx;
  color: #bbb;
  height: 104rpx;
}

.hotPoint {
  position: absolute;
  width: 24rpx !important;
  height: 24rpx !important;
  border-radius: 100%;
  background-color: red;
  top: 4rpx !important;
  right: 4rpx !important;
}
.tabbar-name {
  /* margin-top: -10rpx; */
  height: 44rpx;
  color: black;
  font-size: 20rpx;
  margin-bottom: 11rpx;
}
.active {
  font-size: 20rpx;
  color: #4c9eea !important;
}
.lottie_icon {
  width: 56rpx;
  height: 56rpx;
  margin-bottom: 4rpx;
  margin-top: 13rpx;
}
</style>
