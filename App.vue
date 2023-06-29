<script>
export default {
  onLaunch: function () {
    uni.hideTabBar();
    this.$store.commit("app/SET_LOADED", true);
    //   #ifdef APP-PLUS
    // const tabList = [
    //   "/pages/tabbar/tabbar-1/tabbar-1",
    //   "/pages/tabbar/tabbar-2/tabbar-2",
    //   "/pages/tabbar/tabbar-3/tabbar-3",
    //   "/pages/tabbar/tabbar-4/tabbar-4",
    //   "/pages/tabbar/tabbar-5/tabbar-5",
    // ];
    // const switchTab = (url) => {
    //   return new Promise(function (resolve, reject) {
    //     setTimeout(() => {
    //       uni.switchTab({
    //         url: url,
    //       });
    //       resolve();
    //     }, 400);
    //   });
    // };
    // switchTab(tabList[0])
    //   .then((res) => {
    //     return switchTab(tabList[1]);
    //   })
    //   .then((res) => {
    //     return switchTab(tabList[2]);
    //   })
    //   .then((res) => {
    //     return switchTab(tabList[3]);
    //   })
    //   .then((res) => {
    //     return switchTab(tabList[4]);
    //   })
    //   .then((res) => {
    //     uni.redirectTo({
    //       url: "/pages/login/login",
    //     });
    //     setTimeout(() => {
    //       plus.navigator.closeSplashscreen();
    //     }, 1500);
    //     this.$store.commit("app/SET_LOADED", true);
    //   });
    //  #endif
  },

  onShow: function () {
    console.log("App Show");
  },
  onHide: function () {
    console.log("App Hide");
  },
};
</script>
<style lang="scss">
page {
  background-color: $uni-page-color;
}
body {
  min-height: 100vh;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  font-family: PingFang, Roboto, Helvetica, Arial, Microsoft JhengHei, 微軟正黑體 !important;
  margin: 0;
  background-color: #f2f2f2;
}

/*每个页面公共css */

.uni-page-refresh--refreshing {
  z-index: 9999 !important;
}
.uni-page-refresh {
  z-index: 9999 !important;
}
*::-webkit-scrollbar {
  width: 0 !important;
  height: 0 !important;
  display: none;
}
</style>
