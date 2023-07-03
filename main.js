import App from "./App.vue";
import Vue from "vue";
import store from "./store";
import i18n from "./locale/index";
import _ from "lodash";
import { router, RouterMount } from "./router.js";
import { uniStorage } from "./utils/storage.js";
import "./utils/helper.js";

Vue.use(router);

import customNavbar from "./components/custom-navbar/custom-navbar.vue";
import customDivider from "./components/custom-divider/custom-divider.vue";
import customTabbar from "./components/custom-tabbar/custom-tabbar.vue";
import commonFooter from "./components/common-footer/common-footer.vue";
import customSkeleton from "./components/custom-skeleton/custom-skeleton.vue";
import commonStatusbar from "./components/common-statusbar/common-statusbar.vue";
import commonModal from "./components/common-modal/common-modal.vue";
import customInput from "./components/custom-input/custom-input.vue";
import commonLine from "./components/common-line/common-line.vue";
import commonPopup from "./components/common-popup/common-popup.vue";
import commonButton from "./components/common-button/common-button.vue";
import commonScroll from "./components/common-scroll/common-scroll.nvue";
import commonBottomPopup from "./components/common-bottomPopup/common-bottomPopup.vue";
import commonLoading from "./components/common-loading/common-loading.vue";
import commonCard from "./components/common-card/common-card.vue";

Vue.prototype.$_ = _;

Vue.config.productionTip = false;

Vue.component("custom-navbar", customNavbar);
Vue.component("custom-divider", customDivider);
Vue.component("custom-tabbar", customTabbar);
Vue.component("common-footer", commonFooter);
Vue.component("custom-skeleton", customSkeleton);
Vue.component("common-statusbar", commonStatusbar);
Vue.component("common-modal", commonModal);
Vue.component("custom-input", customInput);
Vue.component("common-line", commonLine);
Vue.component("common-popup", commonPopup);
Vue.component("common-button", commonButton);
Vue.component("common-scroll", commonScroll);
Vue.component("common-bottom-popup", commonBottomPopup);
Vue.component("common-loading", commonLoading);
Vue.component("common-card", commonCard);

App.mpType = "app";
const app = new Vue({
  ...App,
  i18n,
  store,
  router,
});

// #ifdef H5
RouterMount(app, router, "#app");
// #endif

// #ifndef H5
app.$mount(); //为了兼容小程序及app端必须这样写才有效果
// #endif
