import { request } from "@/utils/request.js";

/* 查询VIP列表 */
export const requestVIPList = (options) => {
  return request({
    url: "/vip/list",
    method: "GET",
    data: options,
  });
};

/* 查询规则说明 */
export const requestVIPRules = (options) => {
  return request({
    url: "/vip/rule_description",
    method: "GET",
    data: options,
  });
};

/* 查询积分规则 */
export const requestScoreRules = (options) => {
  return request({
    url: "/vip/score_rules",
    method: "GET",
    data: options,
  });
};

/* 查询用户等级 */
export const requestVIPLevel = (options) => {
  return request({
    url: "/user_level/overview",
    method: "GET",
    data: options,
  });
};

/* 领取福利 */

export const requestGeTReward = (options) => {
  return request({
    url: "/user_level/collect_award",
    method: "POST",
    data: options,
  });
};
