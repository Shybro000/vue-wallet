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
          :class="['header-selection fz14', activeType == item ? 'selected' : '']"
          @click="handleSelection(item)"
          >{{ $t(`mine.` + item) }}</view
        >
      </view>
      <view class="cooperation-body" v-if="activeType == 'BTC'">
        <view class="franchise-body">
          <view class="tips fz20">「终身获益」于玩家「一切投注」！</view>
          <image
            class="bg-img"
            src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/cooperationBg.e0969b3d213a1a3133b1.png"
            mode="widthFix"
            :lazy-load="true"
          ></image>
          <image
            class="left-img"
            src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/leftBg.e5b1a8223a8e87733d98.png"
            mode="widthFix"
            :lazy-load="true"
          ></image>
          <image
            class="right-img"
            src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/rightBg.add057e482284b4c641a.png"
            mode="widthFix"
            :lazy-load="true"
          ></image>
          <view class="content">
            <view class="val">
              <view class="step">
                <image
                  class="step-icon"
                  mode="widthFix"
                  :lazy-load="true"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzYiIGhlaWdodD0iMzYiIHZpZXdCb3g9IjAgMCAzNiAzNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzQuODcyIDEzLjI1OWwtOC40MzctOC40OTdhMy45ODUgMy45ODUgMCAwIDAtNS42MjUgMGwtMi43OCAyLjg3Mi0yLjgxMi0yLjg2YTQuMDQgNC4wNCAwIDAgMC01LjYyNSAwTDEuMTU2IDEzLjI3YTQuMDQ4IDQuMDQ4IDAgMCAwIDAgNS42NjVsMTQuMDI5IDE0LjA5OWEzLjk3NCAzLjk3NCAwIDAgMCA1LjYyNSAwbDIuMDk4LTIuMTI1IDMuNTA0LTMuNTQgOC40MzgtOC40OTdhNC4wNDIgNC4wNDIgMCAwIDAgLjAzOS01LjYwOGwtLjAxNy0uMDA1em0tOS4xMjQgMTIuMDE0bC0yLjgxMi0yLjgzMmEuOTk2Ljk5NiAwIDAgMC0xLjMwNC4wOTdjLS4zNTEuMzUzLS4zOTIuOTEyLS4wOTcgMS4zMTNsMi44MTMgMi44MzMtMi4xMSAyLjEwNy0yLjgxMi0yLjgzMmEuOTk2Ljk5NiAwIDAgMC0xLjI5NC4xMDdjLS4zNDYuMzUtLjM5LjkwMi0uMTAxIDEuMzAzbDIuODEyIDIuODMyLTEuNDA2IDEuNDMzYTEuOTk4IDEuOTk4IDAgMCAxLTIuODEyIDBMMi42MTggMTcuNTNhMi4wMzIgMi4wMzIgMCAwIDEgMC0yLjgzM2w4LjQwNC04LjQ5NmExLjk5MyAxLjk5MyAwIDAgMSAyLjgxMyAwbDIuODEyIDIuODMyLTQuMjQxIDQuMjI2YTEuMDAyIDEuMDAyIDAgMCAwIDAgMS40MDRsLjY5Ny43MDlhNC45NzYgNC45NzYgMCAwIDAgNy4wMDMgMGwxLjQwMS0xLjQxMSA3Ljc3NCA3Ljc3Ny0zLjUzMyAzLjUzNXptNy43MjMtNy43NzdsLTIuODEyIDIuODMyLTguNDM4LTguNDk3YS45OS45OSAwIDAgMC0xLjQgMGwtMi4xMSAyLjExM2EyLjk4MyAyLjk4MyAwIDAgMS00LjIxMyAwbDQuMjEzLTQuMjQzIDMuNTI3LTMuNTE3YTEuOTkzIDEuOTkzIDAgMCAxIDIuODEzIDBsOC40MzcgOC40OTZjLjc3Ni43ODMuNzc2IDIuMDUgMCAyLjgzM2wtLjAxNy0uMDE3eiIgZmlsbD0iIzBDMTg2QyIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+"
                ></image>
                <view class="content-title">
                  <view class="fz14">第一步</view>
                  <view class="fz13 ftTips">即刻获取加盟</view>
                </view>
              </view>
              <view class="step">
                <image
                  class="step-icon"
                  mode="widthFix"
                  :lazy-load="true"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzYiIGhlaWdodD0iMzYiIHZpZXdCb3g9IjAgMCAzNiAzNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTYuOTIgMS4zNWMxLjk0MyAwIDMuNjYgMS4xOCA0LjM5NCAyLjkxNmwuMTE5LjMxIDYuOTk2IDEuMDI2LjA2Ny0uMDY0YTMuNjgzIDMuNjgzIDAgMCAxIDEuNzg0LS44ODVsLjMzNy0uMDQ3LjM0My0uMDE2YTMuNjk4IDMuNjk4IDAgMCAxIDMuNjkgMy42OWMwIDEuMjQ1LS42MyAyLjM4NS0xLjYzOSAzLjA2NGwtLjA0OC4wMjgtLjIwNSAyLjYzMmEuOTkuOTkgMCAwIDEtLjI3Ny42NThsLS4xMzguMTItLjEzMy4wNzlhLjk5Ljk5IDAgMCAxLTEuMDEzLS4wNzcuOTc0Ljk3NCAwIDAgMS0uMzg1LS41NzJsLS4wMzEtLjE5Mi4wMDItLjE0Ni4xNDYtMS45MDYtLjMxNC0uMDE0YTMuNjU5IDMuNjU5IDAgMCAxLS40NS0uMDdsLS4yMi0uMDU3LS4wMzgtLjAxNC02LjM5NyA2LjM5Ni4xMDMuMjEzYy4wNzcuMTg4LjEzNy4zODQuMTc3LjU4NGwuMDQ1LjMwNC4wMTUuMzFjMCAuMjkyLS4wNC41NzgtLjExOC44NTNsLS4wOS4yNzEtLjA0OC4xMDUgNC4xOSAyLjUxNS4wMTktLjAxYy4yNzgtLjE1Ny41NzktLjI3Ljg5My0uMzM2bC4zMTgtLjA1LjMyNi0uMDE4LjI3OC4wMTIuMjc0LjAzNy4xODguMDQxLjQzMy01LjY0N2EuOTkuOTkgMCAwIDEgLjYyNi0uODYzbC4xNTYtLjA0Ni4xNjUtLjAyMWEuOTkuOTkgMCAwIDEgLjc1OC4zMDcuOTYuOTYgMCAwIDEgLjIzNC40MjZsLjAzNC4xODN2LjE1N2wtLjUyNSA2LjgyNS4wNjIuMDkyYy4yMDIuMzI3LjM0Mi42ODguNDEzIDEuMDY3bC4wNC4yODcuMDE0LjI5M2EzLjE1OSAzLjE1OSAwIDAgMS0zLjE1IDMuMTUgMy4xMjcgMy4xMjcgMCAwIDEtMS42MTktLjQ1bC0uMDM3LS4wMjUtMTAuMzkxIDMuNDY1LS4wMTcuMDA5LS4wNjcuMjQzYTMuMTY5IDMuMTY5IDAgMCAxLTIuNDUgMi4xMTFsLS4yNjcuMDM1LS4yNzIuMDEyYTMuMTU5IDMuMTU5IDAgMCAxLTMuMTUtMy4xNTFjLjAwMS0uNDM4LjA5Mi0uODY0LjI3LTEuMjY1bC4xNDItLjI4Ni0uMDA3LS4wMTgtNS42NDUtOS40MS0uMjA5LjA0NC0uMTQzLjAyLS4xNDUuMDE0LS4yOTMuMDEyYTMuNyAzLjcgMCAwIDEtMy42OS0zLjY5IDMuNjk4IDMuNjk4IDAgMCAxIDMuNjktMy42OWMuMjQzIDAgLjQ4My4wMjQuNzI0LjA3M2wuMzYzLjA5Mi4wNDIuMDE1IDYuMzQzLTUuNDM2YTUuMzU4IDUuMzU4IDAgMCAxLS4zMDItMS4xbC0uMDQ1LS4zNzQtLjAxNS0uMzhhNC43NzggNC43NzggMCAwIDEgNC43Ny00Ljc3em0tMi43IDI4Ljk4Yy0uNjUzIDAtMS4xNy41MTctMS4xNyAxLjE3IDAgLjY1Mi41MTggMS4xNyAxLjE3IDEuMTcuNjUyIDAgMS4xNy0uNTE4IDEuMTctMS4xNyAwLS42NTMtLjUxNy0xLjE3LTEuMTctMS4xN3pNOC4wMzIgMTkuMDY3bC0uMDMyLjA1YTMuNzI5IDMuNzI5IDAgMCAxLS4yMi4yNjhsLS4yLjIgNS40MSA5LjAxOS4xMDYtLjA0NWMuMjY1LS4xMDIuNTQ1LS4xNjguODMzLS4xOTVsLjI5MS0uMDE0YzEuMTQgMCAyLjE2OS42MTcgMi43MjggMS41ODJsLjE0Ny4yODggOS4yNzEtMy4wOS0uMDMyLS4wOWEzLjEyMiAzLjEyMiAwIDAgMS0uMTI4LS42MmwtLjAxNi0uMzIxYy4wMDEtLjM5LjA3My0uNzY5LjIxLTEuMTIzbC4wNDQtLjEwNS00LjE5Mi0yLjUxNS0uMDE2LjAxMmMtLjM3Mi4yMDktLjc4My4zNC0xLjIxMi4zODVsLS4zMjQuMDE3YTMuMTYxIDMuMTYxIDAgMCAxLTMuMTA5LTIuNjRsLS4wMjUtLjE5Ny05LjUzNC0uODY2ek0yOS4zNCAyNC45M2MtLjY1MyAwLTEuMTcuNTE3LTEuMTcgMS4xNyAwIC42NTIuNTE4IDEuMTcgMS4xNyAxLjE3LjY1MiAwIDEuMTctLjUxOCAxLjE3LTEuMTcgMC0uNjUzLS41MTctMS4xNy0xLjE3LTEuMTd6bS04LjY0LTYuNDhjLS42NTMgMC0xLjE3LjUxNy0xLjE3IDEuMTcgMCAuNjUyLjUxOCAxLjE3IDEuMTcgMS4xNy42NTIgMCAxLjE3LS41MTggMS4xNy0xLjE3IDAtLjY1My0uNTE3LTEuMTctMS4xNy0xLjE3ek01LjA0IDE1LjIxYy0uOTUgMC0xLjcxLjc2LTEuNzEgMS43MXMuNzYgMS43MSAxLjcxIDEuNzEgMS43MS0uNzYgMS43MS0xLjcxLS43Ni0xLjcxLTEuNzEtMS43MXptMTYuNjIxLTguNTk3bC0uMDA4LjFhNC43ODggNC43ODggMCAwIDEtNC4xMTIgNC4xMzVsLS4zMS4wMzItLjMxMS4wMWE0Ljc1MSA0Ljc1MSAwIDAgMS0zLjA4NS0xLjEzN2wtLjE3MS0uMTU1LTUuNzk0IDQuOTY0LjA3Mi4wODNjLjQ0LjU2MS43MTQgMS4yNC43NzUgMS45NjNsLjAxMy4zMTItLjAwOS4yMjMgOS4yOS44NDMuMTI2LS4xOTJhMy4xNTggMy4xNTggMCAwIDEgMi4yODMtMS4zMWwuMjgtLjAxNGMuNDE3IDAgLjgyMy4wODIgMS4yMS4yNDRsLjE5NC4wOTMuMDIxLS4wMTkgNi4wNzQtNi4wNy0uMS0uMTEzYTMuNjc2IDMuNjc2IDAgMCAxLS44MTUtMi4wMDVsLS4wMTQtLjMyYzAtLjIzNy4wMjMtLjQ3Mi4wNy0uNzA4bC4wMjktLjEyMi01LjcwOC0uODM3em05LjI5OS0uMDQzYy0uOTUgMC0xLjcxLjc2LTEuNzEgMS43MXMuNzYgMS43MSAxLjcxIDEuNzEgMS43MS0uNzYgMS43MS0xLjcxLS43Ni0xLjcxLTEuNzEtMS43MXpNMTYuOTIgMy4zM2EyLjc4MiAyLjc4MiAwIDAgMC0yLjc5IDIuNzkgMi43ODIgMi43ODIgMCAwIDAgMi43OSAyLjc5IDIuNzgyIDIuNzgyIDAgMCAwIDIuNzktMi43OSAyLjc4MiAyLjc4MiAwIDAgMC0yLjc5LTIuNzl6IiBmaWxsPSIjMEMxODZDIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4="
                ></image>
                <view class="content-title">
                  <view class="fz14">第二步</view>
                  <view class="fz13 ftTips">领取加盟宣传链接</view>
                </view>
              </view>
              <view class="step">
                <image
                  class="step-icon"
                  mode="widthFix"
                  :lazy-load="true"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzYiIGhlaWdodD0iMzYiIHZpZXdCb3g9IjAgMCAzNiAzNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjIuNzQyIDI4LjgwN2ExLjEzNSAxLjEzNSAwIDAgMSAuMTY3IDIuMjU3bC0uMTY3LjAxMmgtOS40ODRhMS4xMzUgMS4xMzUgMCAwIDEtLjE2Ny0yLjI1N2wuMTY3LS4wMTJoOS40ODR6bTUuNjYyLTE5Ljk1Yy41MS0uMzYzIDEuMTUyLS4xMyAxLjQxNi40NTMuNTgxIDEuMzQuOTIgMi44MzMuOTkyIDQuMzY1bC4wMTUuNTc3di4yNzhsLjA2LjAzM2MyLjA4MyAxLjI0MiAzLjQ5IDMuODAyIDMuNzQ3IDYuNzI0bC4wMzEuNDY1LjAxMS40NDdjLS4wNTggNC42MDQtMi44OCA4LjM0Ni02LjQzMiA4LjQ5N2wtLjMyNC4wMDMtLjUwOS0uMDAzYy0uNTMyLS4wNjYtLjg4Ny0uNTgtLjg4Ny0xLjE1MyAwLS41MS4yOC0uOTcyLjc1Ny0xLjExOGwuMTg5LS4wMzloLjQ2YzIuNTM4LjA1NyA0LjY5Mi0yLjY4MiA0Ljc0NS02LjE3MS0uMDI0LTIuNy0xLjM0My01LjA1NC0zLjIyNS01Ljg0Ny0uNDQ2LS4xODMtLjY5NC0uNjktLjY0NS0xLjIwMS4wMjYtLjI5OC4wMzgtLjU5OC4wMzgtLjg5Ny0uMDAyLTEuMzc2LS4yNzQtMi43MjYtLjc4OC0zLjkxM2ExLjMzOCAxLjMzOCAwIDAgMS0uMDgxLS44Yy4wNDYtLjIyNi4xNS0uNDMuMy0uNTg3bC4xMy0uMTE0em0tMjMuMzIgMTlhLjgyOC44MjggMCAwIDEgMS4yMy0uMTZjLjI4NS4yNTIuODQuNDc4IDEuNjU0LjY1OWwuNDYzLjA5MS4yNzguMDNjLjM1Mi4wNC42Mi4yOTYuNzIzLjYyNmwuMDMzLjE0NS4wMTEuMTUxYzAgLjQxLS4yNDguNzgtLjY1OC44OTVsLS4xNjEuMDNoLS4zMTFjLTEuMTI1LjAwNS0yLjIxNi0uNDIzLTMuMTA1LTEuMjFhLjk3Ni45NzYgMCAwIDEtLjI1Mi0xLjA3NmwuMDc2LS4xNTQuMDE4LS4wMjh6bTkuODM4LTIxLjM4NGMyLjU1Mi0xLjg5NiA1Ljc2LTIuMDYzIDguNDUyLS40MzUuNDYuMjg5LjYyNy45MTguNDA1IDEuNDMyLS4yNDIuNTU3LS44NjcuODAyLTEuMzg4LjQ5M2E1LjU3OSA1LjU3OSAwIDAgMC0yLjkyNy0uODNjLTIuNTgxLS4wMTQtNC45MzIgMS44NzUtNS45MiA0Ljc5OWExLjA2MyAxLjA2MyAwIDAgMS0uNjU4LjY4Ljk2OC45NjggMCAwIDEtLjkyMi0uMjEzYy0uNTE3LS40OC0xLjE0My0uNzM1LTEuNzkzLS43MzMtMS40NzQtLjAzLTIuNzM4IDEuMzQxLTIuODkxIDMuMTQ2bC0uMDE1LjI4OC0uMDAxLjNjLjAzOC40ODctLjIyLjk1Ni0uNjU3IDEuMTI2LTEuOTE4Ljc0Ny0zLjI0NyAyLjkxLTMuMjcyIDUuMzhhNi4zNTggNi4zNTggMCAwIDAgLjcyNiAyLjk5NmMuMTIzLjIzLjE2OC41LjEyNi43OC0uMDUxLjI4LS4xOTkuNTI5LS40MjEuNjk1YS45My45MyAwIDAgMS0uNTM2LjE4NWMtLjM3Ni4wMTctLjcxNy0uMTk2LS45MDItLjUzOWE4Ljc4MyA4Ljc4MyAwIDAgMS0xLjAwNC00LjEyYy4wMi0zLjA3IDEuNTM4LTUuODQ0IDMuODg4LTcuMTE1bC4wNjQtLjAzMy4wMDMtLjA0MmMuMTk3LTIuNzQgMi4wMTctNC45MzUgNC4zMjgtNS4yMjVsLjI5MS0uMDI2LjI4NC0uMDA2Yy40OTUtLjAwMi45ODUuMDgyIDEuNDU0LjI0OWwuMzQ3LjE0LjE4LjA5LjIyMi0uNDQ1YTkuNDA4IDkuNDA4IDAgMCAxIDEuNzk2LTIuMzg3bC4zNi0uMzI2LjM4LS4zMDR6IiBmaWxsPSIjMEMxODZDIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4="
                ></image>
                <view class="content-title">
                  <view class="fz14">第三步</view>
                  <view class="fz13 ftTips">在互联网上宣传</view>
                </view>
              </view>
            </view>

            <view class="btn">
              <common-button>{{ $t("mine.applyNow") }}</common-button>
              <common-button class="btn-margin">进入代理系统</common-button>
            </view>
          </view>
        </view>
        <view class="franchise-title">
          <view class="fz14 tips">完成以上三步，超高佣金，触手可得！</view>
          <view class="fz13 content">
            8Xbet在业界享誉10余载，拥有绝佳口碑！根据代理业主每月体育博彩、真人荷官、老虎机、彩票、捕鱼游戏的净收入按百分比计算佣金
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
            <image mode="heightFix" :src="item.img" class="produce-icon"></image>m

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
        <view v-for="(item, index) in planList" :key="item.title" class="plan-item">
          <view :class="['plan-header', index == 0 ? 'header0 fz18' : 'fz16']">{{
            item.title
          }}</view>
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
          <view class="plan-content fz12" v-if="!item.child">{{ item.content }}</view>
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
        <view class="title">亚洲代理电话：0063-9171485555 欧洲代理电话：0044-7897897777</view>
        <view class="connect-content">
          <view class="connect-item" v-for="item in connectList" :key="item.title">
            <image :src="item.img" mode="widthFix" class="connect-icon"></image>
            <view class="connect-body">
              <view class="tips">{{ item.title }}</view>
              <view class="connect-title">{{ item.phone }}</view>
            </view>
            <view class="copy fz16" @click="handleCopy(item.phone)">{{ $t("mine.copy") }}</view>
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
          <image class="curency-icon" src="https://fe-source.czcbnnm.com/frontend/prod/fe-images/currency/kVND.png"></image>
          {{ child.name }}<view class="curency-tip fz13">({{ child.code }})</view>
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
	  currencyColumns:[],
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
	handleSetCurency(){

	},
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
  },
};
</script>

<style lang="scss">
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
    background: $uni-bg-color;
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
        width: 160upx;
        min-width: 160upx;
        align-items: center;
        display: flex;
        justify-content: center;
        transition-duration: 0.15s;
        text-align: center;
        white-space: nowrap;
        margin: 0 10upx;
        box-sizing: border-box;
        padding: 24upx 16upx;
        height: 60upx;
        border-radius: 28upx;
      }
      .selected {
        background: $uni-color-primary;
        color: $uni-text-color-inverse;
        font-weight: 600;
      }
    }
    .cooperation-body {
      display: flex;
      flex-direction: column;

      .franchise-body {
        padding-top: 80upx;
        display: flex;
        flex-direction: column;
        position: relative;
        .tips {
          width: 100%;
          text-align: center;
          color: $uni-text-color;
          font-weight: 600;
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
        .right-img {
          width: 180upx;
          position: absolute;
          top: 44%;
          right: 0;
          z-index: 3;
          max-width: 100%;
          height: auto;
        }
        .content {
          margin: 260upx 90upx 0 90upx;
          z-index: 2;
          border-radius: 20upx;
          background: $uni-bg-color;
          padding: 0 32upx;
          box-shadow: 2upx 2upx 12upx 0 rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          .val {
            padding-left: 18%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            margin-top: 40upx;

            .step {
              display: flex;
              &:not(:first-of-type) {
                margin-top: 70upx;
              }
              .step-icon {
                width: 72upx;
                height: 72upx;
              }
              .content-title {
                margin-left: 46upx;

                .ftTips {
                  line-height: 32upx;
                }
              }
            }
          }
          .btn {
            margin-top: 28upx;
            & :first-of-type {
              top: 40upx;
              margin-bottom: 0;
            }
            & :last-of-type {
              top: 80upx;
            }
          }
        }
      }
      .franchise-title {
        padding: 94upx 40upx 52upx 40upx;
        display: flex;
        flex-direction: column;
        align-items: center;
        .tips {
          color: $uni-text-color;
          line-height: 40upx;
        }
        .content {
          color: $uni-text-color-grey;
          text-align: center;
          margin-top: 8upx;
          line-height: 32upx;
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
