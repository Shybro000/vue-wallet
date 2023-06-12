<template>
  <uni-popup
    :duration="duration"
    ref="popup"
    background-color="#fff"
    type="center"
    @change="changeShow"
  >
    <view class="modal-wrap">
      <slot name="modalContent"></slot>
      <view @click="bodyClick" class="modal-content" v-if="!isModalContent">
        <view class="modal-icon">
          <image v-if="type == 'success'" src="../../static/img/common/success.png"></image>
          <image v-else-if="type == 'sign'" src="../../static/img/common/sign.png"></image>
          <image v-else-if="type == 'error'" src="../../static/img/common/error.png"></image>
        </view>
        <view class="modal-head fz18">{{ title }}</view>
        <view class="modal-body">
          <slot name="body"></slot>
        </view>
        <view class="modal-footer">
          <slot name="footer"></slot>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script>
export default {
  props: {
    show: { type: Boolean, default: false },
    isModalContent: { type: Boolean, default: false },
    title: String,
    type: { type: String, default: "sign" },
    duration: { type: Number, default: 200 },
  },
  data() {
    return {};
  },
  created() {},
  methods: {
    closeModal(e) {
      this.$emit("update:show", false);
    },
    bodyClick(e) {},
    changeShow(e) {
      const { show } = e;
      if (!show) {
        this.$emit("update:show", false);
      }
    },
  },
  watch: {
    show: {
      handler: function (newNum, oldNum) {
        if (!this.$refs.popup) return;
        if (newNum) {
          this.$refs.popup.open();
        } else {
          this.$refs.popup.close();
        }
      },
      immediate: true,
      deep: true,
    },
  },
};
</script>

<style scoped lang="scss">
.modal-wrap {
  z-index: 9999;
  width: 100%;
  // height: 100vh;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);
  // backdrop-filter: blur(10upx);
  transition: linear opacity 0.1s;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 1;
  .modal-content {
    background-color: $uni-bg-color;
    z-index: 999;
    border-radius: 20upx;
    width: 75%;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 80upx 20upx 20upx 20upx;
    box-sizing: border-box;
    .modal-icon {
      position: absolute;
      top: -40upx;
      height: 110upx;
      width: 110upx;
      border-radius: 110upx;
      background-color: $uni-bg-color;
      display: flex;
      justify-content: center;
      align-items: center;
      image {
        width: 100upx;
        height: 100upx;
      }
    }
    .modal-head {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      font-weight: 600;
      padding-bottom: 30upx;
    }
    .modal-body {
      width: 100%;
      display: flex;
      justify-content: center;
      flex-direction: column;
      align-items: center;
    }
    .modal-footer {
      width: 100%;
      display: flex;
      align-items: center;
    }
  }
}
</style>
