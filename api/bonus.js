import { request } from "@/utils/request.js";
/* 查询红利比利 */
export const requestBonusProportion = (options) => {
  return request({
    url: "/bonus/convert_bonus",
    method: "POST",
    data: options,
  });
};


/* 查询用户红利 */
export const requestCheckBonus = (options) => {
  return request({
    url: "/bonus/user_bonus",
    method: "POST",
    data: options,
  });
};


/* 兑换用户红利 */
export const requestExchangeBonus = (options) => {
  return request({
    url: "/bonus/exchange_bonus",
    method: "POST",
    data: options,
  });
};

