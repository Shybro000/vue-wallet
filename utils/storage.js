import { dateFormat } from "./date.js";
export function uniStorage() {
  const originSetStorageSync = uni.setStorageSync;
  uni.setStorageSync = function (key, data, expires) {
    if (!expires) {
      return originSetStorageSync(key, data);
    }
    let reg = /^\d+$/;
    if (reg.test(expires)) {
      let date = new Date();
      date.setSeconds(expires);
      let newDate = date.getTime();
      let dateStr = dateFormat(newDate, "yyyy-MM-dd hh:mm:ss");
      originSetStorageSync(key, { data, expires: dateStr });
    } else {
      throw "参数错误，有效时间请使用正整数类型！";
    }
  };
  //提取：
  const originGetStorageSync = uni.getStorageSync;
  uni.getStorageSync = function (key) {
    const data = originGetStorageSync(key);
    if (typeof data !== "object" || (typeof data === "object" && !data.expires)) {
      return data;
    }
    //获取当前时间：
    const now = new Date();
    const expires = new Date(data.expires);
    if (now < expires) {
      return data.data;
    } else {
      uni.removeStorageSync(key);
      return "";
    }
  };
}
