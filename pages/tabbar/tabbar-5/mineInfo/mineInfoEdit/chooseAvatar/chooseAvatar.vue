<template>
  <view class="page-wrap">
    <custom-navbar title="头像" :isGoBack="false" :isNotice="true">
    </custom-navbar>
    <scroll-view class="scroll-view" scroll-y="true">
      <view class="list-wrap">
        <view
          @click="setCheckedAvatar(i)"
          class="list-item"
          v-for="(child, i) in avatarList"
          :key="i"
        >
          <view class="avatar" :class="i == checkedIndex ? 'active' : ''">
            <view v-show="i == checkedIndex" class="icon">
              <image src="../../../../../../static/img/common/checked-circle.png"></image>
            </view>
            <image :src="child.pic"></image>
          </view>
        </view>
      </view>
    </scroll-view>
    <view class="footer">
      <common-button @click="handleEditAvatar" :disabled="checkedIndex == null">
        确认提交
      </common-button>
    </view>
    <common-modal type="success" title="更新成功" :show.sync="modalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="handleGoBack"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import {
  requestAvatarList,
  requestEditAvatar,
  requestUserInfo,
} from "../../../../../../api/user.js";
import commonButton from "../../../../../../component/common-button/common-button.vue";
import CommonModal from "../../../../../../component/common-modal/common-modal.vue";
export default {
  components: { commonButton, CommonModal },
  data() {
    return {
      avatarList: [],
      checkedIndex: null,
      modalShow: false,
    };
  },
  mounted() {
    this.handleGetAvatarList();
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    setCheckedAvatar(payload) {
      this.checkedIndex = payload;
    },
    handleGetAvatarList() {
      requestAvatarList().then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        this.avatarList = data;
        data.some((value, index) => {
          if (value.pic == this.userInfo.avatar) {
            this.checkedIndex = index;
          }
        });
      });
    },
    handleEditAvatar() {
      requestEditAvatar({ avatar: this.avatarList[this.checkedIndex].pic }).then((res) => {
        const { code } = res;
        if (code == 200) {
          this.handleUpdateUser();
        }
        console.log(res);
      });
    },
    handleUpdateUser() {
      requestUserInfo().then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        this.modalShow = true;
        this.$store.commit("user/SET_USERINFO", data);
      });
    },
    handleGoBack() {
      this.modalShow = false;
      setTimeout(() => {
        uni.navigateBack({
          delta: 1,
        });
      }, 100);
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100vh;

  .scroll-view {
    flex: 1;
    width: auto;
    overflow: scroll;
    border-radius: 20upx;
    background-color: $uni-bg-color;
    margin: 0 20upx;
    margin-top: 20upx;
    box-sizing: border-box;
    .list-wrap {
      flex-wrap: wrap;
      display: flex;
      padding: 30upx;
      box-sizing: border-box;
      // min-height: 90vh;
      .list-item {
        width: 25%;
        display: flex;
        align-items: center;
        justify-content: center;
        .avatar {
          margin: 18upx 10upx;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          .icon {
            position: absolute;
            right: 0;
            top: 0;
            z-index: 99;
            width: 40upx;
            height: 40upx;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: $uni-bg-color;
            border-radius: 50%;
            image {
              width: 34upx;
              height: 34upx;
            }
          }
          image {
            width: 136upx;
            height: 136upx;
            border-radius: 50%;
          }
          &.active {
            border: 4upx solid $uni-color-primary;
            border-radius: 50%;
            padding: 2upx;
            image {
              width: 122upx;
              height: 122upx;
            }
            .icon {
              image {
                width: 34upx;
                height: 34upx;
              }
            }
          }
        }
      }
    }
  }

  .footer {
    width: 100%;
    height: 260upx;
    border-radius: 60upx 60upx 0 0;
    padding: 32upx 24upx 0;
    box-sizing: border-box;
    background-color: $uni-bg-color;
    box-shadow: 0 0 20upx rgba(0, 0, 0, 0.1);
  }
}
</style>
