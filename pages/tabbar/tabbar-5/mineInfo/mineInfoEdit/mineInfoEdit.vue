<template>
  <view class="page-wrap">
    <custom-navbar title="个人信息" :isGoBack="false" :isNotice="true"> </custom-navbar>
    <view class="card-wrap">
      <view @click="handleNavToAvatar" class="card-item">
        <view class="card-l fz14">头像</view>
        <view class="card-r fz14">
          <image v-if="userInfo.avatar" :src="userInfo.avatar" class="avatar" />
          <view v-else class="avatar">{{ userInfo.loginName.charAt(0) }}</view>
        </view>
      </view>
      <picker @change="handleSelectSex" v-model="sex" :range="sexColumns">
        <view class="card-item border-item">
          <view class="card-l fz14">性别</view>
          <view class="card-r fz14">{{ userInfo.sex }}</view>
        </view>
      </picker>
      <view class="card-item" @click="nameModalShow = true">
        <view class="card-l fz14">姓名</view>
        <view class="card-r fz14">
          <view v-if="userInfo.username">{{ userInfo.username }}</view>
          <view v-else class="name">未设置</view>
        </view>
      </view>
      <view class="card-item border-item" @click="handleNavToSetName">
        <view class="card-l fz14">昵称</view>
        <view class="card-r fz14">
          <view v-if="userInfo.nickname">{{ userInfo.nickname }}</view>
          <view v-else class="name">未设置</view>
        </view>
      </view>
      <picker
        mode="date"
        :value="date"
        :start="startDate"
        :end="endDate"
        @change="handleDateChange"
        :disabled="!!userInfo.birthday"
      >
        <view class="card-item">
          <view class="card-l fz14">生日</view>
          <view class="card-r fz14">
            <view v-if="userInfo.birthday">已完善</view>
            <view v-else class="name">未设置</view>
          </view>
        </view>
      </picker>
    </view>
    <common-modal title="温馨提示" :show.sync="nameModalShow">
      <template v-slot:body>
        <view class="modal-body-text fz16">为保护您的账号安全，姓名不可修改</view>
        <view class="modal-body-text fz16">如有疑问，请联系7x24客服</view>
      </template>
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="nameModalShow = false"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
    <common-modal type="success" title="更新成功" :show.sync="commonModalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="commonModalShow = false"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestEditSex, requestEditBirthday, requestUserInfo } from "../../../../../api/user.js";

export default {
  data() {
    return {
      sexColumns: ["男", "女", "保密"],
      sex: null,
      nameModalShow: false,
      commonModalShow: false,
      date: "",
    };
  },
  onShow() {
    // let userInfo = uni.getStorage({ key: `userInfo` });
    // console.log(userInfo);
  },
  computed: {
    startDate() {
      return this.handleGetDate("start");
    },
    endDate() {
      return this.handleGetDate("end");
    },
    userInfo() {
      console.log(this.$store.state.user.userInfo);
      return this.$store.state.user.userInfo;
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleNavToAvatar() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/chooseAvatar/chooseAvatar",
      });
    },
    handleSelectSex(payload) {
      const {
        detail: { value },
      } = payload;
      requestEditSex({ sex: value == 0 ? "MALE" : value == 1 ? "FEMALE" : "SECRET" }).then(
        (res) => {
          const { code, data } = res;
          if (code != 200) return;
          requestUserInfo().then((res) => {
            const { code, data } = res;
            console.log(data);
            if (code != 200) return;
            this.commonModalShow = true;
            this.$store.commit("user/SET_USERINFO", data);
          });
          console.log(res);
        }
      );
      console.log(value);
    },
    handleNavToSetName() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/setName/setName",
      });
    },
    handleGetDate(type) {
      const date = new Date();
      let year = date.getFullYear();
      let month = date.getMonth() + 1;
      let day = date.getDate();
      if (type === "start") {
        year = year - 60;
      } else if (type === "end") {
        year = year + 2;
      }
      month = month > 9 ? month : "0" + month;
      day = day > 9 ? day : "0" + day;
      return `${year}-${month}-${day}`;
    },
    handleDateChange: function (e) {
      const {
        detail: { value },
      } = e;
      requestEditBirthday({ birthday: value }).then((res) => {
        console.log(res);
        const { code, data } = res;
        if (code != 200) return;
        requestUserInfo().then((res) => {
          const { code, data } = res;
          if (code != 200) return;
          this.commonModalShow = true;
          this.$store.commit("user/SET_USERINFO", data);
        });
      });
      console.log(value);
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;

  .card-wrap {
    display: flex;
    flex-direction: column;
    border-radius: 40upx;
    padding: 0 20upx;
    background-color: $uni-bg-color;
    margin: 20upx;
    .card-item {
      padding: 30upx 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 50upx;
      border-bottom: 2upx solid rgba(221, 221, 211, 1);
      .card-l {
        margin-left: 20upx;
      }
      .card-r {
        margin-right: 40upx;
        display: flex;
        align-items: center;
        justify-content: center;
        .avatar {
          height: 50upx;
          width: 50upx;
          border-radius: 50upx;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: $uni-color-primary;
          color: white;
          font-size: 40upx;
        }
        .name {
          color: $uni-color-primary;
        }
      }
    }
    .card-item:last-of-type {
      border: none;
    }
    .border-item {
      border-bottom: 2upx solid rgba(221, 221, 211, 1) !important;
    }
  }
}
</style>
