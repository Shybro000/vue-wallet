import { request } from "@/utils/request.js";
/* 查询用户当前货币列表 */
export const requestUserCoinList = (options) => {
  return request({
    url: "/wallet/list",
    method: "POST",
    data: options,
  });
};

/* 修改用户当前使用货币 */
export const requestUserCurrentCoin = (options) => {
  return request({
    url: "/userinfo/update_currency",
    method: "POST",
    data: options,
  });
};

/* 删除用户当前货币 */
export const requestDeleteCurrentCoin = (options) => {
  return request({
    url: "/wallet/delete_wallet",
    method: "POST",
    data: options,
  });
};

/* 删除用户当前货币 */
export const requestAddCurrentCoin = (options) => {
  return request({
    url: "/wallet/add_wallet",
    method: "POST",
    data: options,
  });
};

/* 货币钱包排序 */
export const requestOrdinalWallet = (options) => {
  return request({
    url: "/wallet/ordinal_wallet",
    method: "POST",
    data: options,
  });
};
