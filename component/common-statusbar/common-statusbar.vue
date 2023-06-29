<template>
  <view class="status_bar" :class="fixed ? 'fixed' : ''"></view>
</template>

<script>
export default {
  props: {
    fixed: Boolean,
  },
  data() {
    return {};
  },
};
</script>

<style scoped lang="scss">
.status_bar {
  height: var(--status-bar-height);
  width: 100%;
  color: transparent;
  background-color: $uni-bg-color;
  z-index: 999;
  transition: linear all 0.3s;
  position: sticky;
  top: 0;
}  
</style>
