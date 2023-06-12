import Vue from "vue";
// 时区计算
/**
 *
 * @param {传入的时间} time
 * @param {传出数据展示类型} type
 * @param {用户信息的时间与GMT时间差} memberOffset
 * @returns
 */

const getLocalTime = (time, memberOffset, type) => {
  const d = new Date(time);
  //当前时间的秒数
  const utcTime = d.getTime();
  const offset = memberOffset | (-new Date().getTimezoneOffset() / 60);
  // 系统所属地区时差 转化为毫秒
  const millisecond = 3600000 * offset;
  let timer = formatDataTime(new Date(utcTime + millisecond), true);
  const timed = new Date(timer);
  let minute = timed.getMinutes();
  let second = timed.getSeconds();
  minute = minute < 10 ? "0" + minute : minute;
  second = second < 10 ? "0" + second : second;
  if (type === "month") {
    timer = timed.getFullYear() + "-" + (timed.getMonth() + 1) + "-" + timed.getDate();
  } else if (type === "hour") {
    timer = timed.getHours() + ":" + minute + ":" + second;
  }
  return timer;
};

/**
 *
 * @param {接受的时差} payload
 * @returns
 */
const transNumber = (payload) => {
  return Number(payload) > 0 && Number(payload) < 10
    ? "+0" + payload
    : Number(payload) > -10
    ? "-0" + Math.abs(payload)
    : payload;
};
/**
 *
 * @param {查询的数组} arr
 * @param {输入框的数据} value
 * @returns
 */

const searchListAll = (arr, value) => {
  let result = arr.filter((v) => {
    return Object.values(v).some((v) => new RegExp(value + "").test(v));
  });
  const res = new Map();
  return result.filter((result) => !res.has(result.code) && res.set(result.code, 1));
};
//  url传参
const commonUrlParams = (info) => {
  const { type = false } = info;
  if (type) {
    const { url, key = "params", params } = info;
    uni.navigateTo({
      url: params ? url + `?${key}=` + encodeURIComponent(JSON.stringify(params)) : url,
    });
  } else {
    const { key = "params" } = info;
    const payload = JSON.parse(decodeURIComponent(info[key]));
    return payload;
  }
};
// scroll-li 选择状态修改
const commonSelectList = ({ params, id }) => {
  console.log(params,id,123);
  const arr = JSON.parse(JSON.stringify(params));
  const index = arr.findIndex((item) => {
    return item["id"] == id;
  });
  let state = false;
  console.log(arr[index]);
  arr[index].selected = !arr[index].selected;
  const isSelected = arr.filter((item) => {
    return !item.selected;
  });
  state = isSelected.length == 0;
  return { arr, state };
};
/**
 * @description 格式化金额
 * @param number：要格式化的数字
 * @param decimals：保留几位小数 默认0位
 * @param decPoint：小数点符号 默认.
 * @param thousandsSep：千分位符号 默认为,
 */
const formatMoney = (number, decimals = 0, decPoint = ".", thousandsSep = ",") => {
  number = (number + "").replace(/[^0-9+-Ee.]/g, "");
  const n = !isFinite(+number) ? 0 : +number;
  const prec = !isFinite(+decimals) ? 0 : Math.abs(decimals);
  const sep = typeof thousandsSep === "undefined" ? "," : thousandsSep;
  const dec = typeof decPoint === "undefined" ? "." : decPoint;
  let s = "";
  const toFixedFix = function (n, prec) {
    const k = Math.pow(10, prec);
    return "" + Math.ceil(n * k) / k;
  };
  s = (prec ? toFixedFix(n, prec) : "" + Math.round(n)).split(".");
  const re = /(-?\d+)(\d{3})/;
  while (re.test(s[0])) {
    s[0] = s[0].replace(re, "$1" + sep + "$2");
  }
  if ((s[1] || "").length < prec) {
    s[1] = s[1] || "";
    s[1] += new Array(prec - s[1].length + 1).join("0");
  }
  return s.join(dec);
};

/**
 * 格式化数字
 * @param number
 * @param decimals
 */
const formatDecimals = (number, decimals = 2) => {
  return formatMoney(number, decimals, ".", "");
};

/**
 * 格式化时间
 * @param inputTime
 * @param params 时间戳不是小类型传
 */
const formatDataTime = (inputTime, params = false) => {
  var date = params ? new Date(inputTime) : new Date(inputTime * 1000);
  var y = date.getFullYear();
  var m = date.getMonth() + 1;
  m = m < 10 ? "0" + m : m;
  var d = date.getDate();
  d = d < 10 ? "0" + d : d;
  var h = date.getHours();
  h = h < 10 ? "0" + h : h;
  var minute = date.getMinutes();
  var second = date.getSeconds();
  minute = minute < 10 ? "0" + minute : minute;
  second = second < 10 ? "0" + second : second;
  return y + "-" + m + "-" + d + " " + h + ":" + minute + ":" + second;
};

Vue.prototype.$formatMoney = formatMoney;
Vue.prototype.$commonUrlParams = commonUrlParams;
Vue.prototype.$selectList = commonSelectList;
Vue.prototype.$formatDataTime = formatDataTime;
Vue.prototype.$getLocalTime = getLocalTime;
Vue.prototype.$transNumber = transNumber;
Vue.prototype.$searchListAll = searchListAll;

export { commonUrlParams, formatMoney, formatDecimals, commonSelectList, formatDataTime };
