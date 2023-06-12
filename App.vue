<script>
export default {
  onLaunch: function () {
    uni.hideTabBar();
  },

  onShow: function () {
    console.log("App Show");
  },
  onHide: function () {
    console.log("App Hide");
  },
};
</script>
<style>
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
