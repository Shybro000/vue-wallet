<template>
  <view class="container">
    <view v-if="currentTab == 1">
      <!-- <web-view src="www.theguardian.com/sport" bindmessage=""></web-view> -->
    </view>
    <Tabbar2 v-if="currentTab == 2"></Tabbar2>
    <Tabbar3 v-if="currentTab == 3"></Tabbar3>
    <Tabbar4 :statusbarPadding="statusbarPadding" ref="tab4" v-if="currentTab == 4"></Tabbar4>
    <Tabbar5 ref="tab5" v-if="currentTab == 5"></Tabbar5>
    <custom-tabbar></custom-tabbar>
  </view>
</template>

<script>
import { requestUserInfo } from "../../api/user.js";
import { requestUserEnter } from "../../api/app.js";
import Tabbar1 from "../tabbar/tabbar-1/tabbar-1.nvue";
import Tabbar2 from "../tabbar/tabbar-2/tabbar-2.nvue";
import Tabbar3 from "../tabbar/tabbar-3/tabbar-3.nvue";
import Tabbar4 from "../tabbar/tabbar-4/tabbar-4.nvue";
import Tabbar5 from "../tabbar/tabbar-5/tabbar-5.vue";

export default {
  components: {
    Tabbar1,
    Tabbar2,
    Tabbar3,
    Tabbar4,
    Tabbar5,
  },
  data() {
    return { oldScroll: 0, flag: null, statusbarPadding: 0, statusBarHeight: "", init: false };
  },
  onReady() {
    uni.getSystemInfo({
      // 获取当前设备的具体信息
      success: (sysInfo) => {
        this.statusBarHeight = sysInfo.statusBarHeight;
      },
    });
  },
  mounted() {
    this.handleUnlockUser();
    // this.handleGetUserInfo();
  },
  onShow() {
    if (this.currentTab == 5 && this.init) {
      this.$refs.tab5.handleRequestCoinList();
    }
  },
  onPageScroll(e) {
    const { scrollTop } = e;
    let scrollStep = scrollTop - this.oldScroll;
    this.oldScroll = scrollTop;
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
  },
  // onReachBottom: _.debounce(
  //   function () {
  //     if (this.currentTab == 4) return this.$refs.tab4.onGetMoreData();
  //   },
  //   10,
  //   { leading: true, trailing: false }
  // ),
  onReachBottom() {
    if (this.currentTab == 4) return this.$refs.tab4.onGetMoreData();
  },
  computed: {
    currentTab() {
      this.handleWV(this.$store.state.app.currentTab);
      if (this.$store.state.app.currentTab == 4) {
        this.$nextTick(() => {
          this.$refs.tab4.setSwiperHeight();
        });
      }
      return this.$store.state.app.currentTab;
    },
    tabbarHide() {
      return this.$store.state.app.tabbarHide;
    },
  },
  watch: {
    currentTab: {
      handler(newVal) {
        if (newVal == 5) {
          this.$nextTick(async () => {
            let id = this.$store.state.user.userInfo?.id;
            let lang = this.$store.state.user.userInfo?.language;
            if (id) {
              this.$refs.tab5.handleRequestMesCount(lang, id);
              return this.$refs.tab5.handleRequestCoinList(lang, id);
            }
            const res = await this.handleGetUserInfo();
            const { code, data } = res;
            if (code != 200) return;
            this.$store.commit("user/SET_USERINFO", data);
            this.$refs.tab5.handleRequestMesCount(lang, id);
            this.$refs.tab5.handleRequestCoinList(data.language, data.id);
            return this.init = true;
          });
        }
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    handleUnlockUser() {
      requestUserEnter().then((res) => {
        const { code, data } = res;
        if (code != 200) return;
      });
    },
    handleGetUserInfo() {
      return requestUserInfo();
    },
    handleWV(payload) {
      // #ifdef APP-PLUS
      let currentWebview = this.$scope.$getAppWebview();
      try {
        var wv = currentWebview.children()[0];
        if (payload != 1) {
          wv.hide();
        } else {
          wv.show();
        }
      } catch (error) {
        console.log(error);
      }
      // #endif
    },
  },
};
</script>

<style lang="scss" scoped></style>
