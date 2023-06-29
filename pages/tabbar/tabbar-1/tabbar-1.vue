<template>
  <view class="page-wrap" v-if="loaded">
    <view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button>
    <view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button><view class="fz26">lk;jli</view>
    <common-button>哈哈</common-button>
    <custom-tabbar></custom-tabbar>
  </view>
</template>

<script lang="js">
export default {
  data() {
    return {
      title: "Hello",
      pageShow:false
    };
  },
  onPageScroll(e) {
    const { scrollTop } = e;
    let scrollStep = scrollTop - this.oldScroll;
    this.oldScroll = scrollTop;
    // console.log(this.$store);
    if (scrollStep > 0) {
      this.$store.commit("app/SET_TABBAR_HIDE", true);
    } else {
      this.$store.commit("app/SET_TABBAR_HIDE", false);
    }
    if (scrollTop > 0) {
      if (scrollTop <= this.statusBarHeight) {
        this.statusbarPadding = scrollTop;
      }
    } else {
      this.statusbarPadding = 0;
    }

    if(scrollTop>=200){

      this.istrans=false
    }else{

      this.istrans=true
    }
  },
  onLoad() {

     uni.hideTabBar()
  },
  onShow(){

  },
  methods: {},
   computed: {
    loaded() {
      return this.$store.state.app.loaded;
    },
  },
};
</script>

<style lang="scss">
// @import "../../../uni.scss";
.page-warp {
  width: 750rpx;
  height: 100%;
  position: relative;
}
</style>
