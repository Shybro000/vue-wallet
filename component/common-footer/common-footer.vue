<template>
  <view class="common-footer-wrap fz14 fc9 lh-21">
    <view class="model-box p-16">
      <view class="fz16 fw fc3 lh-24">特别优惠</view>
      <view class="grid grid-cols-2 mt12">
        <view @click="promotionDetail()">世界杯存款 每星期六免费领豪礼</view>
        <view @click="promotionList()">最新优惠</view>
      </view>
    </view>
    <view class="model-box p-16">
      <view class="fz16 fw fc3 lh-24">比分与赛果</view>
      <view class="grid grid-cols-2 mt12">
        <view @click="onLogin()">现场比分</view>
        <view @click="gameResult()">赛果查询</view>
      </view>
    </view>
    <view class="model-box p-16 relative" @click="endorsement()">
      <view class="fz16 fw fc3 lh-24">品牌大使</view>
      <view class="grid grid-cols-2 mt12">
        <view>泰迪·谢林厄姆</view>
        <image class="absolute t0 r40" src="../../static/img/footer/pinpaidashi.png" alt="" />
      </view>
    </view>
    <view class="model-box p-16 relative" @click="partnership()">
      <view class="fz16 fw fc3 lh-24">官方合作伙伴</view>
      <view class="grid grid-cols-2 mt12">
        <view>曼彻斯特城足球俱乐部</view>
        <image class="absolute t0 r40" src="../../static/img/footer/officialPartner.png" alt="" />
      </view>
    </view>
    <view class="model-box p-16">
      <view class="fz16 fw fc3 lh-24">帮助</view>
      <view class="grid grid-cols-2">
        <view class="mt12" @click="customerService()">7x24客服</view>
        <view class="mt12" @click="onLogin()">玩法规则</view>
        <view class="mt12" @click="rulesTerms()">规则条款</view>
        <view class="mt12" @click="aboutUs()">关于我们</view>
      </view>
    </view>
    <view class="row-center-between p35">
      <image class="t1" src="../../static/img/footer/feishu.png" alt="" />
      <image class="t1" src="../../static/img/footer/fp2.png" alt="" />
      <image class="t1" src="../../static/img/footer/douyin.png" alt="" />
      <image class="t1" src="../../static/img/footer/utobe.png" alt="" />
      <image class="t1" src="../../static/img/footer/ls.png" alt="" />
    </view>
    <view class="row-center-between p28">
      <image class="t2" src="data:image/png;base64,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" alt="testing" />
      <image
        class="t2"
        src="data:image/png;base64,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"
        alt="gamecare"
      />
      <image
        class="t2"
        src="data:image/png;base64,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"
        alt="aware"
      />
      <image class="t2" src="data:image/png;base64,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" alt="18" />
    </view>
    <view class="row-center mt20 mb20 pl16 pr16">
      <image alt="" class="t3" width="50" height="50" src="../../static/img/footer/Antillephone.png" />
      <span class="ml12 mr12 fz12 lh-18 fc6">Antillephone 牌照由库拉索政府授权和监管</span>
    </view>
    <view class="model-box p-16">
      <image class="t4" src="../../static/img/footer/primary_logo.png" alt="" />
      <view>8Xbet 是亚洲值得信赖的在线赌博网站，自从正式投入服务至今最完整和最新的在线赌博游戏。 8Xbet有一个简单的使命和愿景是提供诚实和信任的服务。在近期与曼彻斯特城足球俱乐部达成赞助伙伴协议，进一步加深了“8Xbet”的国际知名度，让平台的名声遍布全球。</view>
      <view class="mt20 mb20"><view>为了提升用户体验，使用本网站后，我们可能使用Cookies技术从服务器中收集客户信息。如果您在8Xbet注册或者继续使用网站，则您将被视为同意我们使用Cookies。 </view><view>如果删除我们的Cookies或禁用我们之后的Cookies，将导致您无法使用平台的某些区域或特色功能。</view></view>
      <view><view>服务器时间: 21:35:06 (GMT+08:00)</view><span>Copyright © 2023 8Xbet Group. All Rights Reserved.</span></view>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
    promotionList() {
      this.$router.push("/promotion");
    },
    promotionDetail() {
      this.$router.push("/promotion/detail");
    },
    customerService() {
      this.$router.push("/customerService");
    },
    onLogin() {
      let userInfo = localStorage.getItem("userInfo");
      if (!userInfo) {
        this.$router.push("/login");
      }
    },
    rulesTerms() {
      this.$router.push("/information/rulesTerms");
    },
    aboutUs() {
      this.$router.push("/information/aboutUs");
    },
    gameResult() {
      let userInfo = localStorage.getItem("userInfo");
      if (!userInfo) {
        this.$router.push("/login");
      }
    },
    endorsement() {
      this.$router.push("/information/endorsement");
    },
    partnership() {
      this.$router.push("/information/partnership");
    },
  },
};
</script>

<style lang="scss" scoped>
.model-box {
  padding: 32upx;
}
.t0 {
  width: 160upx;
  height: 160upx;
}
.t1 {
  width: 40upx;
  height: 40upx;
}
.t2 {
  width: 100upx;
  height: 60upx;
}
.t3 {
  width: 100upx;
  height: 100upx;
}
.t4 {
  width: 276upx;
  height: 64upx;
}
</style>
