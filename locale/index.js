import Vue from "vue";
import VueI18n from "vue-i18n";
import en from "./en.js";
import zhHans from "./zh-Hans.js";
import zhHant from "./zh-Hant.js";

const messages = {
  en,
  'zh-Hans':zhHans,
  'zh-Hant':zhHant,
};
console.log(uni.getLocale());

let i18nConfig = {
  locale: uni.getLocale(), // 获取已设置的语言
  messages,
};
Vue.use(VueI18n);
const i18n = new VueI18n(i18nConfig);

export default i18n;
