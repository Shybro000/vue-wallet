import { request } from "@/utils/request.js";

/* 查询用户信息 */
export const requestUserInfo = (options) => {
  return request({
    url: "/userinfo/index",
    method: "GET",
    data: options,
  });
};

/* 用户注册 */
export const requestRegister = (options) => {
  return request({
    url: "/user/register",
    method: "POST",
    data: options,
  });
};

/* 用户登录 */
export const requestLogin = (options) => {
  return request({
    url: "/user/login",
    method: "POST",
    data: options,
  });
};

/* 获取头像列表 */
export const requestAvatarList = (options) => {
  return request({
    url: "/avatar_list",
    method: "GET",
    data: options,
  });
};

/* 修改头像 */
export const requestEditAvatar = (options) => {
  return request({
    url: "/userinfo/update_avatar",
    method: "POST",
    data: options,
  });
};

/* 修改性别 */
export const requestEditSex = (options) => {
  return request({
    url: "/userinfo/update_sex",
    method: "POST",
    data: options,
  });
};

/* 修改名称 */
export const requestEditName = (options) => {
  return request({
    url: "/userinfo/update_nickname",
    method: "POST",
    data: options,
  });
};

/* 修改生日 */
export const requestEditBirthday = (options) => {
  return request({
    url: "/userinfo/update_birthday",
    method: "POST",
    data: options,
  });
};

/* 修改登录密码 */
export const requestEditPassword = (options) => {
  return request({
    url: "/userinfo/update_login_password",
    method: "POST",
    data: options,
  });
};

/* 修改手机号 */
export const requestEditPhoneNumber = (options) => {
  return request({
    url: "/userinfo/update_phone",
    method: "POST",
    data: options,
  });
};

/** 查询提现地址 */
export const requestAddress = (options = {}) => {
  return request({
    url: "/address/withdraw_address_all",
    method: "POST",
    data: options,
  });
};
/* 新增用户提现地址 */
export const requestAddWithDrawAddress = (options) => {
  return request({
    url: "/address/add_withdraw_address",
    method: "POST",
    data: options,
  });
};
/* 删除用户提现地址 */
export const requestDeleteWithDrawAddress = (options) => {
  return request({
    url: "/address/delete_withdraw_address",
    method: "POST",
    data: options,
  });
};

/** 分享赚钱 查询本月会员人数和佣金 */
export const requestMemberCommission = (options) => {
  return request({
    url: "/share/stakeholder_summary",
    method: "POST",
    data: options,
  });
};

/** 分享赚钱 获取邀请码 */
export const requestCode = (options) => {
  return request({
    url: "/share/get_invite_code",
    method: "POST",
    data: options,
  });
};

/** 分享赚钱 佣金明细 */
export const requestCommissionDetails = (options) => {
  return request({
    url: "/share/commission_list",
    method: "POST",
    data: options,
  });
};

/** 分享赚钱 佣金体制列表 */
export const requestCommissionConfig = (options) => {
  return request({
    url: "/share/commission_config",
    method: "POST",
    data: options,
  });
};

/** 分享赚钱 会员列表 */
export const requestMember = (options) => {
  return request({
    url: "/share/member_list",
    method: "POST",
    data: options,
  });
};
