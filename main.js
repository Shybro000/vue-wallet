import App from "./App.vue";
import Vue from "vue";
import store from "./store";
import i18n from "./locale/index";
import _ from "lodash";
import { router, RouterMount } from "./router.js";
import { uniStorage } from "./utils/storage.js";
import loading from "./utils/loading.js";
import "./utils/helper.js";

Vue.use(router);

import customNavbar from "./component/custom-navbar/custom-navbar.vue";
import customDivider from "./component/custom-divider/custom-divider.vue";
import customTabbar from "./component/custom-tabbar/custom-tabbar.nvue";
import commonFooter from "./component/common-footer/common-footer.vue";
import customSkeleton from "./component/custom-skeleton/custom-skeleton.vue";
import commonStatusbar from "./component/common-statusbar/common-statusbar.vue";
import commonModal from "./component/common-modal/common-modal.vue";
import customInput from "./component/custom-input/custom-input.vue";
import commonLine from "./component/common-line/common-line.vue";
import commonPopup from "./component/common-popup/common-popup.vue";
import commonButton from "./component/common-button/common-button.vue";
import commonScroll from "./component/common-scroll/common-scroll.nvue";
import commonBottomPopup from "./component/common-bottomPopup/common-bottomPopup.vue";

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
Vue.directive("loading", loading);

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
