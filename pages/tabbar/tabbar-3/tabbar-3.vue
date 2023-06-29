<template>
  <view class="page-wrap" v-if="loaded">
    page3
    <custom-tabbar></custom-tabbar>
  </view>
</template>

<script lang="js">
 export default {
data() {
  return {
	title: "Hello",
  };
},

onLoad() {  uni.hideTabBar()
},

methods: {},
computed: {
    loaded() {
      return this.$store.state.app.loaded;
    },
  },
 };
</script>

<style lang="scss">
.page-warp {
  width: 750upx;
  height: 100%;
  position: relative;
}
</style>
