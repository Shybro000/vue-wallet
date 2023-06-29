<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.cooperation')">
      <template v-slot:rightTemp>
        <view @click="onClickRight" class="nav-img">
          <image
            mode="widthFix"
            src="https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/kVND.png"
          ></image>
        </view>
      </template>
    </custom-navbar>
    <view class="cooperation-content">
      <view class="cooperation-header">
        <view
          v-for="item in CurrencyList"
          :key="item"
          :class="[
            'header-selection fz14',
            activeType == item ? 'selected' : '',
          ]"
          @click="handleSelection(item)"
          >{{ $t(`mine.` + item) }}</view
        >
      </view>
      <view class="cooperation-body" v-if="activeType == 'BTC'">
        <view class="franchise-body">
          <view class="tips fz20">
            <view class="tips-left">
              <view class="tips-onTitle fz21">
                Earn for life
                <view class="border"></view>
              </view>
              <view class="tips-bnTitle fz21">
                on your player bets !
                <view class="border"></view>
              </view>
            </view>
            <view class="tips-right"> </view>
          </view>
          <!-- <image
            class="bg-img"
            src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/cooperationBg.e0969b3d213a1a3133b1.png"
            mode="widthFix"
            :lazy-load="true"
          ></image> -->
          <view class="franchise-body-content">
            <image
              class="right-img"
              src="../../../../static/img/cooperation/god.png"
              mode="widthFix"
              :lazy-load="true"
            ></image>
            <view class="content">
              <view class="val">
                <view class="step">
                  <view class="step-top">
                    <view class="step-view fz14">1</view>
                    <view class="fz14">Step 1</view>
                  </view>
                  <view class="content-title">
                    <view class="fz14 ftTips">Get Affiliate Now</view>
                  </view>
                </view>
                <view class="step">
                  <view class="step-top">
                    <view class="step-view fz14">2</view>
                    <view class="fz14">Step 2</view>
                  </view>
                  <view class="content-title">
                    <view class="fz14 ftTips"
                      >Get Affiliation Promotion Link</view
                    >
                  </view>
                </view>
                <view class="step">
                  <view class="step-top">
                    <view class="step-view fz14">3</view>
                    <view class="fz14">Step 3</view>
                  </view>
                  <view class="content-title">
                    <view class="fz14 ftTips"
                      >Promote 8Xbet on the Internet</view
                    >
                  </view>
                </view>
              </view>

              <view class="btn">
                <common-button type="default" @click="handlePush">{{
                  $t("mine.Apply Now")
                }}</common-button>
                <common-button type="default">{{
                  $t("mine.Affliate System")
                }}</common-button>
              </view>
            </view>
            <view class="franchise-title">
              <view class="fz12"
                >Complete three easy steps to start earning high
                commission!</view
              >
              <view class="fz10">
                8Xbet has been well-known in the industry for more than 10 years
                and has an excellent reputation! Calculate the commission as a
                percentage based on the monthly net income of the agent owner
                from sports betting, live dealers, slot machines, lotteries, and
                fishing games.
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="cooperation-produce" v-if="activeType == 'IDR'">
        <view class="produce-header">
          <span class="fz20">最给力的手机博彩游戏</span>
          <span class="fz16 primary">所有设备一次满足</span>
          <view class="header-content">
            <span class="fz14">PC端 / H5 / 移动端 独家开发给您最好体验</span>
            <span class="fz14">全面支持iOS及安卓系统下全部移动设备</span>
          </view>
        </view>
        <view class="produce-content">
          <view v-for="item in produceList" :key="item.name" class="item">
            <image mode="heightFix" :src="item.img" class="produce-icon"></image
            >m

            <view class="fz14">{{ item.name }}</view>
          </view>
        </view>
      </view>
      <view class="cooperation-serve" v-if="activeType == 'nIDR'">
        <view class="serve-header">
          <span class="fz20">六大特色</span>
          <span class="fz16">告诉您选择我们的优势</span>
        </view>
        <view class="serve-content">
          <view v-for="item in serveList" :key="item.title" class="serve-item">
            <view class="icon-view">
              <image mode="witdhFix" class="item-icon" :src="item.img"></image>
            </view>
            <view class="value">
              <view class="tips fz14">{{ item.title }}</view>
              <view class="title fz13">{{ item.content }}</view>
            </view>
          </view>
        </view>
      </view>
      <view class="cooperation-plan" v-if="activeType == 'VND'">
        <view
          v-for="(item, index) in planList"
          :key="item.title"
          class="plan-item"
        >
          <view
            :class="['plan-header', index == 0 ? 'header0 fz18' : 'fz16']"
            >{{ item.title }}</view
          >
          <view v-if="item.child" class="plan-commission fz14">
            <view class="commission-head">
              <view>当月有效会员</view>
              <view>当月盈利</view>
              <view>佣金百分比</view>
            </view>
            <view
              class="commission-body"
              v-for="childItem in item.child"
              :key="childItem.commissionRate"
            >
              <view>{{ childItem.activeMember }}</view>
              <view>{{ childItem.monetize }}</view>
              <view>{{ childItem.commissionRate }}</view>
            </view>
          </view>
          <view class="plan-content fz12" v-if="!item.child">{{
            item.content
          }}</view>
        </view>
      </view>
      <view class="cooperation-join" v-if="activeType == 'nVND'">
        <view class="join-menu">
          <view
            :class="['li fz13', activeJoinMenu == item ? 'acitve-li' : '']"
            v-for="item in joinList"
            :key="item"
            @click="handleSelectJoinMenu(item)"
            >{{ item }}</view
          >
        </view>
        <view class="join-content">
          <view class="content-header fz18">{{ activeJoinMenu }}</view>
          <common-line></common-line>
          <view class="content">
            <view class="value">
              <view class="tips fz16">什么是8Xbet 合营计划?</view>
              <view class="title"
                >8Xbet
                是一个合作盈利项目，玩家只要通过您任何一条的宣传条幅或推广链接成功注册成为8Xbet玩家，
                并进行存款和有效的游戏投注，您就可以从玩家的投注纯盈利中获得收益。一旦您注册成为我们的合营伙伴，您就可以从您的客户玩家投注中赚取合营酬金。</view
              >
            </view>
          </view>
        </view>
      </view>
      <view class="cooperation-connect" v-if="activeType == 'THB'">
        <view class="connect-header fz18">联系我们</view>
        <view class="title"
          >亚洲代理电话：0063-9171485555 欧洲代理电话：0044-7897897777</view
        >
        <view class="connect-content">
          <view
            class="connect-item"
            v-for="item in connectList"
            :key="item.title"
          >
            <image :src="item.img" mode="widthFix" class="connect-icon"></image>
            <view class="connect-body">
              <view class="tips">{{ item.title }}</view>
              <view class="connect-title">{{ item.phone }}</view>
            </view>
            <view class="copy fz16" @click="handleCopy(item.phone)">{{
              $t("mine.copy")
            }}</view>
          </view>
        </view>
      </view>
      <common-modal title="复制成功" :show.sync="copyModalShow" type="success">
        <template v-slot:body>
          <view class="modal-view">
            <view class="modal-title fz16">复制账号成功</view>
            <common-button class="btn" @click="handleCopy">确定</common-button>
          </view>
        </template></common-modal
      >
    </view>
    <common-popup size="lg" :show.sync="curencyShow" title="筛选币种">
      <view class="curency-wrap">
        <view
          @click="handleSetCurency(child, i)"
          class="curency-item fz15"
          v-for="(child, i) in currencyColumns"
          :key="i"
          :class="currentCurencyIndex == i ? 'active' : ''"
        >
          <image
            class="curency-icon"
            src="https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/kVND.png"
          ></image>
          {{ child.name
          }}<view class="curency-tip fz13">({{ child.code }})</view>
        </view>
      </view>
    </common-popup>
  </view>
</template>

<script>
export default {
  data() {
    return {
      CurrencyList: ["BTC", "IDR", "nIDR", "VND", "nVND", "THB"],
      produceList: [
        { name: "体育赛事", img: "" },
        { name: "真人荷官", img: "" },
        { name: "捕鱼游戏", img: "" },
        { name: "棋牌游戏", img: "" },
        { name: "老虎机", img: "" },
        { name: "彩票", img: "" },
        { name: "赛马", img: "" },
      ],
      serveList: [
        {
          title: "个人化账户管理",
          content: "实时追踪玩家动向 掌握最新资讯 个人客制化服务",
          img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOS43OTcgMTEuNTU2Yy0uNzc4IDAtMS4zOTcuNjE1LTEuMzk3IDEuMzU3IDAgLjQxMS4xOS43OTQuNTE1IDEuMDUyYS44MzMuODMzIDAgMCAxIC4yMTggMS4wMjVsLS4wMy4wNTgtLjQxMi45MmEuMzQyLjM0MiAwIDAgMC0uMDMuMTRjMCAuMTg0LjE0NC4zMzMuMzIyLjMzM2gxLjYyOGMuMDQ2IDAgLjA5Mi0uMDEuMTM1LS4wMzFhLjMzOC4zMzggMCAwIDAgLjE1Ny0uNDQybC0uNDEyLS45Mi0uMDA3LS4wMTVhLjgzMy44MzMgMCAwIDEgLjE5NS0xLjA2OGMuMzI1LS4yNTguNTE1LS42NC41MTUtMS4wNTIgMC0uNzQyLS42MTktMS4zNTctMS4zOTctMS4zNTd6TTEwIDFjMi44OTcgMCA1LjI0NSAyLjQzIDUuMjQ1IDUuNDI4di45MDVoLjIxYzEuMzUxIDAgMi40NTcgMS4wNzUgMi41NCAyLjQzMmwuMDA1LjE2NHYyLjg0N2MwIDIuNzU4LTEuNTk0IDUuMjU2LTQuMDY2IDYuMzc0YTkuNTM0IDkuNTM0IDAgMCAxLTcuODY4IDBDMy41OTQgMTguMDMyIDIgMTUuNTM0IDIgMTIuNzc2VjkuOTNjMC0xLjQzMyAxLjE0LTIuNTk2IDIuNTQ1LTIuNTk2aC4yMDl2LS45MDVjMC0yLjkyMyAyLjIzMy01LjMwNiA1LjAzLTUuNDIzem0wIDEuNjI4Yy0yLjAyOCAwLTMuNjcyIDEuNzAxLTMuNjcyIDMuOHYuOTA1aDcuMzQzdi0uOTA1YzAtMi4wMy0xLjUzOS0zLjY5LTMuNDc2LTMuNzk0eiIgZmlsbD0iI0ZGOEMwMCIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+",
        },
        { title: "真人荷官", img: "" },
        { title: "捕鱼游戏", img: "" },
        { title: "棋牌游戏", img: "" },
        { title: "老虎机", img: "" },
        { title: "彩票", img: "" },
        { title: "赛马", img: "" },
      ],
      planList: [
        {
          title: "业界最佳佣金制度给你绝对的诚意",
          content:
            "8Xbet在业界享誉10余载，拥有绝佳口碑。无论玩家使用手机、智能电脑、笔记本电脑还是普通台机，都能享受绝佳的游戏体验。这是你赢利的可靠保障。精心设计的佣金制度让你赚钱更容易。每月享有高达50%佣金。",
        },
        {
          title: "佣金计划",
          content:
            "8Xbet会根据每月体育博彩、真人荷官、老虎机以及彩票的净收入按百分比计算佣金，净收益的定义为:公司在体育博彩、真人荷官、老虎机以及彩票中所得的毛利减去顾客的交易费用、错误款项追讨、税收、平台费、红利及其它奖赏等。参照费用及佣金是根据8Xbet的统计方法及收集资料途径计算。%佣金。",
        },
        {
          title: "佣金对应表 (8Xbet拥有最终解释权) ",
          child: [
            {
              activeMember: "≧5",
              commissionRate: "20%",
              monetize: "1000000~50000000",
            },
            {
              activeMember: "≧10",
              commissionRate: "30%",
              monetize: "50000001~500000000",
            },
            {
              activeMember: "≧21",
              commissionRate: "40%",
              monetize: "500000001~999999999999",
            },
          ],
        },
        {
          title: "有效会员定义",
          content:
            "在月结区间内进行过最少300000元或以上有效投注的会员，如代理当月未达【当月最低有效会员】最低门槛5人，将无法进行计算佣金。您的代理账号的盈利都由公司承担，您不用承担任何客户赢输钱的风险，当月盈利按照所有玩法总盈利进行计算，佣金每月7日结算一次。您的所有提款将在3个工作日内到达您指定的收款银行账号。以上计算方式仅供参考，具体参照详细规定。",
        },
        {
          title: "佣金支付",
          content:
            "联盟佣金计算，结算区间为本月第1天到本月的最后一天，将会员盈利，以联盟方案分红公式计算，扣除联盟体系会员相应的优惠、行政费用后，佣金由承办客服于每个月的2-3号开始与代理确认金额后，5号将佣金直接汇入代理联盟登记之银行账号。每月代理联盟业绩于结算后归零重新开始。以上计算方式仅供参考，具体参照详细规定。",
        },
      ],
      joinList: ["基本信息", "推广方式", "盈利以及支付", "其他问题"],
      connectList: [
        {
          title: "Line",
          img: "https://be-source.czcbnnm.com/tiger/prod/common/communication/line.png",
          phone: "639171485555",
        },
      ],
      currencyColumns: [],
      activeJoinMenu: "",
      activeType: "",
      modelState: false,
      copyModalShow: false,
      curencyShow: false,
    };
  },
  methods: {
    handleSelection(params) {
      console.log(params);
      this.activeType = params;
    },
    onClickRight() {
      this.curencyShow = true;
    },
    handleSetCurency() {},
    handleSelectJoinMenu(params) {
      this.activeJoinMenu = params;
    },
    handleCopy(payload) {
      this.copyModalShow = !this.copyModalShow;
      if (payload)
        uni.setClipboardData({
          data: payload,
        });
    },
    handlePush() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/cooperation/push/push",
      });
    },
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
  .cooperation-content {
    width: 100%;
    height: 100%;
    .cooperation-header {
      width: 100%;
      display: flex;
      height: 90upx;
      flex-wrap: nowrap;
      box-sizing: border-box;
      padding: 0 30upx;
      overflow-x: auto;
      justify-content: space-between;
      align-items: center;
      .header-selection {
        background: $uni-bg-color-gray;
        border-radius: 16upx;
        align-items: center;
        display: flex;
        justify-content: center;
        transition-duration: 0.15s;
        text-align: center;
        white-space: nowrap;
        margin-right: 16upx;
        box-sizing: border-box;
        padding: 20upx 28upx;
        color: $uni-text-color-title;
        font-weight: 400;
      }
      .selected {
        background: $uni-bg-color-div;
        color: $uni-color-primary;
      }
    }
    .cooperation-body {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;

      .franchise-body {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        position: relative;
        margin-top: 82upx;
        .tips {
          width: 100%;
          height: 390upx;
          display: flex;
          justify-content: space-between;
          align-items: center;
          text-align: center;
          color: $uni-text-color;
          font-weight: 600;
          position: relative;
          .tips-left {
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: flex-start;
            padding-left: 40upx;
            .tips-onTitle,
            .tips-bnTitle {
              position: relative;
              font-weight: 700;
              line-height: 55upx;
              color: $uni-text-color;
              .border {
                width: 220upx;
                height: 8upx;
                background: $uni-color-primary;
                opacity: 0.19;
                position: absolute;
                bottom: 10upx;
                right: 0;
              }
            }
            .tips-bnTitle {
              margin-top: 34upx;
              .border {
                right: 20upx;
              }
            }
          }
          .tips-right {
            width: 286upx;
            height: 100%;
            background-image: url("../../../../static/img/cooperation/mesi.png");
            background-size: cover;
            position: absolute;
            right: 0;
            top: -58upx;
          }
        }
        .bg-img {
          max-width: 100%;
          width: 722upx;
          height: auto;
          position: absolute;
          top: 170upx;
          z-index: 1;
        }
        .left-img {
          position: absolute;
          left: 0;
          width: 136upx;
          top: 68%;
          max-width: 100%;
          height: auto;
          z-index: 3;
        }
      }
      .franchise-body-content {
        width: 100%;
        position: absolute;
        // min-height: 1390upx;
        top: 45upx;
        display: flex;
        flex-direction: column;
        align-items: center;
        background-image: url("../../../../static/img/cooperation/bg.png");
        background-size: cover;
        .right-img {
          width: 120upx;
          height: 214upx;
          position: absolute;
          top: 240upx;
          right: 0;
          z-index: 3;
          max-width: 100%;
        }
        .content {
          width: 100%;
          margin-top: 252upx;
          z-index: 2;
          border-radius: 20upx;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          justify-content: space-between;
          .val {
            padding-left: 116upx;
            display: flex;
            flex-direction: column;
            justify-content: center;
            color: $uni-text-color-inverse;

            .step {
              width: 100%;
              height: 186upx;
              margin-bottom: 16upx;

              .step-top {
                display: flex;
                align-items: center;
                .step-view {
                  width: 50upx;
                  height: 50upx;
                  color: $uni-text-color-inverse;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  font-weight: 400;
                  line-height: 28upx;
                  border-radius: 50%;
                  background: rgba(255, 255, 255, 0.4);
                  margin-right: 28upx;
                }
              }

              .content-title {
                width: 100%;
                height: 120upx;
                margin: 16upx 0 0 24upx;
                border-left: 2upx dashed rgba(255, 255, 255, 0.4);
                padding-left: 53upx;
                box-sizing: border-box;

                .ftTips {
                  line-height: 40upx;
                  font-weight: 400;
                }
              }
            }
            .step:last-of-type .content-title {
              border-left: 0;
            }
            .step:last-of-type {
              height: 150upx;
            }
          }
          .btn {
            padding: 0 40upx;
            & :first-of-type {
              margin-bottom: 28upx;
            }
            & :last-of-type {
            }
          }
        }
      }
      .franchise-title {
        // padding: 94upx 40upx 52upx 40upx;
        display: flex;
        flex-direction: column;
        align-items: center;
        color: $uni-text-color-inverse;
        font-weight: 400;
        padding: 0 40upx;

        & :first-child {
          line-height: 36upx;
          text-align: center;
          box-sizing: border-box;
          padding: 30upx 0;
          padding-top: 0;
        }
        & :last-child {
          line-height: 64upx;
          text-align: left;
          padding-bottom: 50upx;
        }
      }
    }
    .cooperation-produce,
    .produce-header,
    .cooperation-serve,
    .serve-header,
    .header-content {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .cooperation-produce {
      .produce-header {
        padding: 94upx 0;
        text-align: center;
        & :not(:first-child) {
          margin-top: 32upx;
        }
        > span {
          font-weight: 600;
          line-height: 58upx;
          color: $uni-text-color;
        }
        .primary {
          line-height: 48upx;
          color: $uni-text-color-mark;
        }
        .header-content {
          line-height: 42upx;
          color: $uni-text-color-title;
          & :last-child {
            margin: 0;
          }
        }
      }

      .produce-content {
        width: 100%;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        padding: 0 60upx;
        box-sizing: border-box;
        justify-content: space-between;

        .item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 33.3% 1;
          font-weight: 600;
          color: $uni-text-color;
          flex-grow: 0;
          flex-shrink: 0;
          .produce-icon {
            width: 155upx;
            height: 170upx;
          }
        }
      }
    }
    .cooperation-serve {
      .serve-header {
        padding: 80upx 0 94upx 0;
        text-align: center;
        span {
          font-weight: 600;
          line-height: 48upx;
        }
        & :last-of-type {
          line-height: 60upx;
          color: $uni-color-primary;
          margin-top: 32upx;
        }
      }
      .serve-content {
        width: 100%;

        padding: 20upx;
        box-sizing: border-box;
        .serve-item {
          display: flex;
          justify-content: flex-start;
          margin: 0 0 16upx 40upx;
          .icon-view {
            width: 60upx;
            height: 60upx;
            display: flex;
            justify-content: center;
            align-items: center;
            margin-top: 16upx;
            box-shadow: 2upx 2upx 12upx 0 rgba(0, 0, 0, 0.1);
            border-radius: 10upx;
            .item-icon {
              width: 40upx;
              height: 40upx;
            }
          }

          .value {
            margin-left: 24upx;
            font-weight: 600;
            .tips {
              align-items: center;
              border-radius: 10upx;
              display: flex;
              line-height: 48upx;
              padding-left: 10upx;
              padding-right: 10upx;
              color: $uni-text-color;
            }
            .title {
              margin: 8upx 10upx 34upx 10upx;
              color: $uni-text-color-grey;
              line-height: 32upx;
            }
          }
        }
      }
    }
    .cooperation-plan {
      padding: 30upx;
      width: 100%;
      box-sizing: border-box;
      .plan-item {
        width: 100%;
        display: flex;
        flex-direction: column;
        .plan-header {
          line-height: 48upx;
          font-weight: 600;
          color: $uni-text-color;
          margin-bottom: 20upx;
        }
        .plan-commission {
          display: flex;
          flex-direction: column;
          border-radius: 20upx;
          border: 2upx solid $uni-border-color-grey;
          border-bottom: none;
          line-height: 28upx;
          margin-bottom: 40upx;
          & :last-child {
            border-bottom-left-radius: 20upx;
            border-bottom-right-radius: 20upx;
          }
          .commission-head,
          .commission-body {
            border-top-left-radius: 20upx;
            border-top-right-radius: 20upx;
            width: 100%;
            display: flex;
            color: $uni-text-color-inverse;
            background: $uni-color-primary;
            view {
              display: flex;
              justify-content: center;
              flex: 33.3%;
              width: 33%;
              align-items: center;
              height: 70upx;
            }
          }
          .commission-body {
            background: $uni-bg-color;
            border-bottom: 2upx solid $uni-border-color-grey;
            color: #3a3a3a;
            & :last-child {
              color: #c80000;
            }
          }
        }
        .header0 {
          margin-bottom: 30upx;
          text-align: center;
        }
        .plan-content {
          line-height: 32upx;
          padding-bottom: 40upx;
          color: $uni-text-color-title;
        }
      }
    }
    .cooperation-join {
      border-top: 2upx solid $uni-border-color-grey;
      padding: 15upx 30upx;
      box-sizing: border-box;
      .join-menu {
        width: 100%;
        height: 90upx;
        display: flex;
        justify-content: space-between;
        align-items: center;
        overflow-x: auto;
        box-sizing: border-box;
        & :not(:first-of-type) {
          margin-left: 10upx;
        }
        .li {
          align-items: center;
          display: flex;
          justify-content: center;

          padding: 16upx;
          background: #eeeeee;
          color: $uni-text-color;
          white-space: nowrap;
          border-radius: 44upx;
          flex: 1 1 auto;
        }
        .acitve-li {
          border: 2upx solid $uni-color-primary;
          background: $uni-bg-color;
          font-weight: 600;
          color: $uni-color-primary;
        }
      }
      .join-content {
        box-sizing: border-box;
        padding: 0 32upx;
        .content-header {
          padding: 30upx 0;
          font-weight: 600;
          color: $uni-text-color;
        }
        .content {
          margin-top: 40upx;
          .value {
            .tips {
              color: $uni-text-color;
              font-weight: 600;
              padding-bottom: 20upx;
            }
            .title {
              padding-bottom: 40upx;
              font-size: 24upx;
              line-height: 32upx;
              color: $uni-text-color-title;
            }
          }
        }
      }
    }
    .cooperation-connect {
      padding: 50upx 50upx 40upx 50upx;
      box-sizing: border-box;
      width: 100%;
      .connect-header {
        width: 100%;
        text-align: center;
        font-weight: 600;
        margin-top: 80upx;
        padding-bottom: 30upx;
        color: $uni-text-color;
      }
      .title {
        width: 100%;
        margin: 20upx 0 60upx 0;
        font-size: 24upx;
        line-height: 32upx;
      }
      .connect-content {
        width: 100%;
        .connect-item {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 40upx;
          .connect-icon {
            width: 100upx;
            height: 100upx;
            margin-right: 20upx;
          }
          .connect-body {
            font-size: 24upx;
            .tips {
              padding-bottom: 10upx;
              font-weight: 600;
              line-height: 42upx;
              color: $uni-text-color;
            }
            .connect-title {
              line-height: 24upx;
              color: $uni-text-color-title;
            }
          }
          .copy {
            width: 120upx;
            height: 60upx;
            display: flex;
            margin-left: auto;
            border-radius: 28upx;
            line-height: 32upx;
            background: $uni-color-primary;
            color: $uni-text-color-inverse;
            justify-content: center;
            align-items: center;
          }
        }
      }
    }
  }
  .modal-view {
    width: 100%;
    .modal-title {
      width: 100%;
      text-align: center;
      color: $uni-color-primary;
      padding: 20upx 20upx 20upx 0;
    }
    .btn {
      margin: 40upx 20upx;
    }
  }
}
</style>
