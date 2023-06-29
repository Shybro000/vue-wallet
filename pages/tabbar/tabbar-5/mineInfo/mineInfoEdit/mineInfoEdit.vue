<template>
  <view class="page-wrap">
    <custom-navbar title="Profile" :isGoBack="false" :isNotice="true"> </custom-navbar>
    <view class="card-wrap">
      <view @click="handleNavToAvatar" class="card-item spe">
        <view class="card-l fz14">Avatar</view>
        <view class="card-r fz14">
          <view class="avatar_wrap">
            <image v-if="userInfo.avatar" :src="userInfo.avatar" class="avatar" />
            <view v-else class="avatar">{{ userInfo.loginName.charAt(0) }}</view>
            <image class="edit_icon" src="../../../../../static/img/common/edit.png"></image
          ></view>
        </view>
      </view>
      <picker @change="handleSelectSex" v-model="sex" :range="sexColumns">
        <view class="card-item border-item">
          <view class="card-l fz14">Gender</view>
          <view class="card-r fz14">
            {{ userInfo.sex }}
            <image src="../../../../../static/img/mine/arrow-r.png"></image>
          </view>
        </view>
      </picker>
      <view class="card-item" @click="nameModalShow = true">
        <view class="card-l fz14">Name</view>
        <view class="card-r fz14">
          <view>
            <view v-if="userInfo.username">{{ userInfo.username }}</view>
            <view v-else>Not Set</view></view
          >
          <image src="../../../../../static/img/mine/arrow-r.png"></image>
        </view>
      </view>
      <view class="card-item border-item" @click="handleNavToSetName">
        <view class="card-l fz14">Nickname</view>
        <view class="card-r fz14">
          <view>
            <view v-if="userInfo.nickname">{{ userInfo.nickname }}</view>
            <view v-else>Not Set</view></view
          >
          <image src="../../../../../static/img/mine/arrow-r.png"></image>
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
          <view class="card-l fz14">Birthday</view>
          <view class="card-r fz14">
            <view>
              <view v-if="userInfo.birthday">Setted</view>
              <view v-else class="name">Not Set</view></view
            >
            <image src="../../../../../static/img/mine/arrow-r.png"></image>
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
    border-radius: 16upx;
    padding: 32upx;
    background-color: $uni-bg-color;
    margin: 0 40upx;
    margin-top: 32upx;
    .card-item {
      display: flex;
      align-items: flex-start;
      border-bottom: 1upx solid #f3f3f3;
      padding: 30upx 0;
      flex-direction: column;
      .card-l {
        color: $uni-text-color-grey;
      }
      .card-r {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        margin-top: 16upx;
        .avatar_wrap {
          position: relative;
          .avatar {
            height: 80upx;
            width: 80upx;
            border-radius: 80upx;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: $uni-color-primary;
            color: white;
            font-size: 40upx;
            position: relative;
          }
        }

        .edit_icon {
          height: 32upx;
          width: 32upx;
          position: absolute;
          right: 0;
          bottom: 0;
        }
        image {
          width: 24upx;
          height: 24upx;
        }
      }
      &.spe {
        padding-top: 0;
        .card-l {
          color: $uni-text-color;
          margin-bottom: 20upx;
        }
        .card-r {
          margin-top: 0;
        }
      }
    }

    .card-item:last-of-type {
      border: none;
    }
    .border-item {
      border-bottom: 1upx solid #f3f3f3 !important;
    }
  }
}
</style>
