const state = {
  // 深色系主题
  dark: {
    "--text-color": "#000000",
    "--text-color-reverse": "#ccc9bd",
    "--text-color-tab": "#ddd8be",
    "--bg-color": "#0000004d",
    "--bg-shadow": "#e9ead82e",
  },
  // 浅色系主题
  light: {
    "--text-color": "#333",
    "--text-color-reverse": "#333642",
    "--text-color-tab": "#222741",
    "--bg-color": "#ffffff",
    "--bg-shadow": "#1615272e",
  },
  // 主题方案
  scheme: ["dark", "light"],
  // 当前主题
  theme: "light",
};
const mutations = {
  SET_THEME: (state, theme) => {
    state.theme = theme;
  },
};

const actions = {};
const getters = {
  theme(state) {
    return state[state.theme];
  },
};
export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
};
