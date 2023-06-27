<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.languageChange')"> </custom-navbar>
    <view class="page-tips">{{ $t("mine.selectLanguage") }}</view>
    <custom-skeleton :isDefault="true" :show="showSkeleton"></custom-skeleton>
    <common-scroll
      v-if="!showSkeleton"
       :propList="list"
      @commonFn="handleSelect"
      :defaultSelect="defaultSelect"
      :commonType="'Select'"
    >
    </common-scroll>
  </view>
</template>

<script>
import { requestLanguageList, requestSetLanguage } from "../../../../api/app";
import CustomSkeleton from "../../../../component/custom-skeleton/custom-skeleton.vue";
export default {
  components: { CustomSkeleton },

  data() {
    return {
      list: [],
      showSkeleton: true,
      defaultSelect: this.$store.state.user.userInfo.language,
    };
  },
  mounted() {
    let {language} = uni.getSystemInfoSync();
    if (!this.$store.state.user.userInfo.language) this.defaultSelect = language.replace('-','_');
    requestLanguageList().then((res) => {
      const { code } = res;
      if (code != 200) return;
      this.list = res.data;
      this.showSkeleton = false;
    });
  },
  methods: {
    handleSelect(payload) {
      const { userInfo } = this.$store.state.user;
      const {
        params: { code },
      } = payload;
      if (userInfo.language != code) {
        requestSetLanguage({ language: code }).then((res) => {
          const { code } = res;
          if (code != 200) return;
        });
        userInfo.language = code;
        this.$store.commit("user/SET_USERINFO", userInfo);
        uni.setLocale(code);
      }
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  .page-tips {
    box-sizing: border-box;
    padding: 40upx 30upx;
    font-size: 28upx;
    line-height: 40upx;
  }
}
</style>
