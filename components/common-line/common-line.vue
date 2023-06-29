<template>
  <view class="line-wrap"> </view>
</template>
<script>
export default {
  props: {
    color: { type: String, default: "text" },
  },
  data() {
    return {};
  },
};
</script>

<style scoped lang="scss">
.line-wrap {
  width: 100%;
  height: 2upx;
  margin: 20upx 0;
  background-color: rgba(51, 51, 51, 0.2);
}
</style>
