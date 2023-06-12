import { request } from "@/utils/request.js";
/* 解锁账户 */
export const requestUserEnter = (options) => {
  return request({
    url: "/user/enter",
    method: "POST",
    data: options,
  });
};
/* 获取货币列表 */
export const requestCurrencyList = (options) => {
  return request({
    url: "/currency_list",
    method: "GET",
    data: options,
  });
};
/* 获取语言列表 */
export const requestLanguageList = (options) => {
  return request({
    url: "/language_list",
    method: "GET",
    data: options,
  });
};
/* 修改语言 */
export const requestSetLanguage = (options) => {
  return request({
    url: "/userinfo/update_language",
    method: "POST",
    data: options,
  });
};
/* 获取时区列表 */
export const requestTimezoneList = (options) => {
  return request({
    url: "/timezone_list",
    method: "GET",
    data: options,
  });
};
/* 修改时区 */
export const requestSetTimezone = (options) => {
  return request({
    url: "/userinfo/update_timezone",
    method: "POST",
    data: options,
  });
};
/* 获取手机验证码 */
export const requestPhoneCode = (options) => {
  return request({
    url: "/sms/send_phone_captcha",
    method: "POST",
    data: options,
  });
};
/* 获取手机区号列表 */
export const requestCountryCode = (options) => {
  return request({
    url: "/country_code_list",
    method: "GET",
    data: options,
  });
};
