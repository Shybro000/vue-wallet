const url_all = {
  DEV: "http://192.168.10.13:9100/app", // 开发
  COMPARE: "http://172.23.44.17:9100/app",
};

let BASEURL = url_all["DEV"];

const handleRequest = (options, resolve, reject) => {
  uni.request({
    url: BASEURL + options.url,
    method: options.method,
    data: options.data||{},
    header: {
      Authorization: uni.getStorageSync("token"),
    },
    success: (response) => {
      return resolve(response.data);
    },
    fail: (fail) => {
      console.log("fail", fail);
      uni.showToast({
        title: "登录已过期，请重新登录",
        duration: 2000,
        icon: "none",
      });
     uni.removeStorageSync('token')
      setTimeout(() => {
        uni.redirectTo({
          url: "/pages/login/login",
        });
      }, 2000);

      return reject(fail);
    },
  });
};

export const request = (options = {}) => {
  return new Promise((resolve, rejects) => {
    handleRequest(options, resolve, rejects);
  });
};
