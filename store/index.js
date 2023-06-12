import Vue from "vue";
import Vuex from "vuex";

const persistPlugin = (store) => {
  let state = uni.getStorageSync("state");
  if (state) {
    store.replaceState(state);
  }
  store.subscribe((mutation, state) => {
    uni.setStorageSync("state", state);
  });
};

Vue.use(Vuex);

// https://webpack.js.org/guides/dependency-management/#requirecontext
const modulesFiles = require.context("./modules", true, /\.js$/);

// you do not need `import app from './modules/app'`
// it will auto require all vuex module from modules file
const modules = modulesFiles.keys().reduce((modules, modulePath) => {
  // set './app.js' => 'app'
  const moduleName = modulePath.replace(/^\.\/(.*)\.\w+$/, "$1");
  const value = modulesFiles(modulePath);
  modules[moduleName] = value.default;
  return modules;
}, {});

const store = new Vuex.Store({
  plugins: [persistPlugin],
  modules,
});

export default store;
