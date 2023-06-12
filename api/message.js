import { request } from "@/utils/request.js";

/* 查询未读消息概况 */
export const handleRequestMessageCount = (options) => {
  return request({
    url: "/message/message_summary",
    method: "POST",
    data: options,
  });
};

/* 分页查询消息列表 */
export const handleRequestMessagePage = (options) => {
  return request({
    url: "/message/message_list",
    method: "POST",
    data: options,
  });
};

/* 删除消息 */
export const handleRequestDeleteMessage = (options) => {
  return request({
    url: "/message/delete_message",
    method: "POST",
    data: options,
  });
};

/* 删除所有消息 */
export const handleRequestDeleteAllMessage = (options) => {
  return request({
    url: "/message/delete_all_message",
    method: "POST",
    data: options,
  });
};

/* 更新消息为已读 */
export const handleRequestUpdateMessage = (options) => {
  return request({
    url: "/message/update_read_status",
    method: "POST",
    data: options,
  });
};

/* 更新所有消息为已读 */
export const handleRequestUpdateAllMessage = (options) => {
  return request({
    url: "/message/update_read_all_status",
    method: "POST",
    data: options,
  });
};
