const state = {
  currentTab: 5,
  tabbarHide: false,
  loginMenuHide: false,
  downloadShow: true,
  messagePayload: {},
  tabHotList: [{ hot: false }, { hot: false }, { hot: false }, { hot: false }, { hot: false }],
  loaded: false,
};

const mutations = {
  SET_CURRENT_TEB: (state, currentTab) => {
    state.currentTab = currentTab;
  },
  SET_TABBAR_HIDE: (state, tabbarHide) => {
    state.tabbarHide = tabbarHide;
  },
  SET_LOGIN_MENU_HIDE: (state, loginMenuHide) => {
    state.loginMenuHide = loginMenuHide;
  },
  SET_DOWNLOAD_SHOW: (state, downloadShow) => {
    state.downloadShow = downloadShow;
  },
  SET_MESSAGE_PAYLOAD: (state, messagePayload) => {
    state.messagePayload = messagePayload;
  },
  SET_TABHOT_LIST: (state, tabHotList) => {
    state.tabHotList = tabHotList;
  },
  SET_LOADED: (state, loaded) => {
    state.loaded = loaded;
  },
};

const actions = {};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
