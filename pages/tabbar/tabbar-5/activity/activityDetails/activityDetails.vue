<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.activityDetails')">
      <template v-slot:rightTemp>
        <view class="nav-img">
          <image
            mode="widthFix"
            src="https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/kVND.png"
          ></image>
        </view>
      </template>
    </custom-navbar>
    <view>
      <!-- <rich-text :nodes="textContent.promotionDmHtml"></rich-text> -->
      <!-- <rich-text :nodes="textContent.master.content"></rich-text> -->
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {};
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  .nav-img {
    width: 60upx;
    height: 60upx;
    image {
      width: 100%;
    }
  }
}
</style>
