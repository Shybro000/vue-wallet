<template>
  <view class="page-wrap" v-if="loaded">
    <!-- <view catchtouchmove="true" class="dropdown-mask" :class="dropdownShow ? 'show' : ''"></view>
    <common-statusbar></common-statusbar>
    <view class="header-container" :class="headHide ? 'hide' : ''">
      <view class="header-btn fz14" :class="{ active: headerActive == 1 }" @click="headerActive = 1"
        >动漫</view
      >
      <view class="header-btn fz14" :class="{ active: headerActive == 2 }" @click="headerActive = 2"
        >鬼畜</view
      >
      <view class="header-btn fz14" :class="{ active: headerActive == 3 }" @click="headerActive = 3"
        >其他</view
      >
      <view @click="onTypeShow" class="ying-yong-img">
        <image
          src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiPjxwYXRoIGQ9Ik00MTYgMTkydjIyNEgxOTJWMTkyaDIyNG00OC02NEgxNDRjLTguOCAwLTE2IDcuMi0xNiAxNnYzMjBjMCA4LjggNy4yIDE2IDE2IDE2aDMyMGM4LjggMCAxNi03LjIgMTYtMTZWMTQ0YzAtOC44LTcuMi0xNi0xNi0xNnptLTQ4IDQ4MHYyMjRIMTkyVjYwOGgyMjRtNDgtNjRIMTQ0Yy04LjggMC0xNiA3LjItMTYgMTZ2MzIwYzAgOC44IDcuMiAxNiAxNiAxNmgzMjBjOC44IDAgMTYtNy4yIDE2LTE2VjU2MGMwLTguOC03LjItMTYtMTYtMTZ6bTM2OC0zNTJ2MjI0SDYwOFYxOTJoMjI0bTQ4LTY0SDU2MGMtOC44IDAtMTYgNy4yLTE2IDE2djMyMGMwIDguOCA3LjIgMTYgMTYgMTZoMzIwYzguOCAwIDE2LTcuMiAxNi0xNlYxNDRjMC04LjgtNy4yLTE2LTE2LTE2em0tNDggNDgwdjIyNEg2MDhWNjA4aDIyNG00OC02NEg1NjBjLTguOCAwLTE2IDcuMi0xNiAxNnYzMjBjMCA4LjggNy4yIDE2IDE2IDE2aDMyMGM4LjggMCAxNi03LjIgMTYtMTZWNTYwYzAtOC44LTcuMi0xNi0xNi0xNnoiIGZpbGw9IiNmZmYiLz48L3N2Zz4="
        ></image>
      </view>
    </view>
    <view class="swiper-warp">
      <view class="swiper-tabs fz15">
        <view class="tabs-top">
          <view
            @click="onTabinnerChange(i)"
            v-for="(child, i) in tabList"
            :key="i"
            :class="{ active: tabActive == i }"
            class="swiper-tabs-item"
            >{{ child.title }}
            <view class="swiper-item-border"></view>
          </view>
          <view
            @click="dropdownShow = !dropdownShow"
            class="dropdown-tab"
            :class="{ active: dropdownShow }"
            >{{ tabList[tabActive].list[tabInnerActive] }}
            <image
              src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDE1MzYgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiPjxwYXRoIGQ9Ik0xNTM2IDY0SDBsNzY4IDg5NnoiIGZpbGw9IiNkY2RlZTAiLz48L3N2Zz4="
            ></image> </view
        ></view>
        <view class="dropdown-content" v-show="dropdownShow" :class="headHide ? 'near' : ''">
          <view class="dropdown-content-item-wrap">
            <view
              @click="tabInnerActive = i"
              :class="{ active: tabInnerActive == i }"
              v-for="(child, i) in tabList[tabActive].list"
              :key="i"
              class="drowdown-cotent-item fz15"
            >
              {{ child }}
            </view></view
          >
        </view>
      </view>
      <view class="swiper-content">
        <mescroll-body
          @init="mescrollInit"
          :down="downOption"
          @down="downCallback"
          @up="upCallback"
        >
          <swiper
            :current="tabActive"
            @change="onSwiperChange"
            duration="200"
            interval="true"
            class="swiper"
            :style="{ height: swiperHeight }"
          >
            <swiper-item v-for="(child, i) in list" :key="i">
              <uni-list class="list-box" :id="'content-wrap' + i">
                <uni-list-item v-for="(childInner, j) in child.list" :key="j">
                  <template v-slot:body>
                    <view class="list-item-box">
                      <view class="item-head-title">
                        <view class="item-head-title-left">
                          <image src="../../../static/img/inplay/football.png" alt="" />
                          <view class="fz14">{{ childInner.title }}</view>
                          <view class="date fz14">{{ childInner.date }}</view>
                        </view>
                        <view class="tag fz16">
                          <image
                            src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiPjxwYXRoIGQ9Ik01MTIgMTMwYzUxLjYgMCAxMDEuNjIgMTAuMDkgMTQ4LjY3IDI5Ljk5IDQ1LjQ4IDE5LjI0IDg2LjM0IDQ2Ljc5IDEyMS40NCA4MS44OXM2Mi42NiA3NS45NiA4MS44OSAxMjEuNDRjMTkuOTEgNDcuMDYgMzAgOTcuMDggMzAgMTQ4LjY4cy0xMC4wOSAxMDEuNjItMjkuOTkgMTQ4LjY3Yy0xOS4yNCA0NS40OC00Ni43OSA4Ni4zNC04MS44OSAxMjEuNDRTNzA2LjE2IDg0NC43NyA2NjAuNjggODY0Yy00Ny4wNiAxOS45MS05Ny4wOCAzMC0xNDguNjggMzBzLTEwMS42Mi0xMC4wOS0xNDguNjctMjkuOTljLTQ1LjQ4LTE5LjI0LTg2LjM0LTQ2Ljc5LTEyMS40NC04MS44OVMxNzkuMjMgNzA2LjE2IDE2MCA2NjAuNjhjLTE5LjkxLTQ3LjA2LTMwLTk3LjA4LTMwLTE0OC42OHMxMC4wOS0xMDEuNjIgMjkuOTktMTQ4LjY3YzE5LjI0LTQ1LjQ4IDQ2Ljc5LTg2LjM0IDgxLjg5LTEyMS40NHM3NS45Ni02Mi42NiAxMjEuNDQtODEuODljNDcuMDYtMTkuOTEgOTcuMDgtMzAgMTQ4LjY4LTMwbTAtNjRDMjY1LjY4IDY2IDY2IDI2NS42OCA2NiA1MTJzMTk5LjY4IDQ0NiA0NDYgNDQ2IDQ0Ni0xOTkuNjggNDQ2LTQ0NlM3NTguMzIgNjYgNTEyIDY2eiIgZmlsbD0iIzkzZWE0YyIvPjxwYXRoIGQ9Ik01MTguMTkgNzAwLjQ2Yy0xNC45IDE4LjE2LTQyLjE3IDE5LjYyLTU4LjkzIDMuMTdMMjUxLjQ4IDQ5OS43NmMtMTIuNjEtMTIuMzgtMTIuODEtMzIuNjQtLjQzLTQ1LjI1czMyLjY0LTEyLjgxIDQ1LjI1LS40M2wxODEuMjYgMTc3Ljg1YzQuMTkgNC4xMSAxMS4wMSAzLjc1IDE0LjczLS43OWwyNTMuMDktMjkwLjUyYzExLjIxLTEzLjY2IDMxLjM4LTE1LjY0IDQ1LjA0LTQuNDNzMTUuNjQgMzEuMzggNC40MyA0NS4wNEw1MTguMTkgNzAwLjQ2eiIgZmlsbD0iIzkzZWE0YyIvPjwvc3ZnPg=="
                          ></image>
                          {{ childInner.confirmed ? "比赛结束" : "未结束" }}
                        </view>
                      </view>
                      <view class="row-center-between mt10 pl30">
                        <view class="fz12 fc3">{{ childInner.type }}</view>
                        <view class="fz12 fc9">{{ childInner.place }}</view>
                      </view>
                      <view class="fz12 fc3 mt5 pl30"
                        >{{ childInner.name1 }} vs {{ childInner.name2 }}</view
                      >
                      <view class="fz12 fc3 mt5 pl30">{{ childInner.playType }}</view>
                      <view class="row-center fc9 mt5 pl30 fz15">
                        进球
                        <view class="t-svg">
                          <image
                            src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiPjxwYXRoIGQ9Ik01NzYgMzQxLjMzM1Y3NjhhNDIuNjY3IDQyLjY2NyAwIDAgMS00Mi42NjcgNDIuNjY3aC00Mi42NjZBNDIuNjY3IDQyLjY2NyAwIDAgMSA0NDggNzY4VjM0MS4zMzNIMjk4LjY2N0E0Mi42NjcgNDIuNjY3IDAgMCAxIDI1NiAyOTguNjY3VjI1NmE0Mi42NjcgNDIuNjY3IDAgMCAxIDQyLjY2Ny00Mi42NjdoNDI2LjY2NkE0Mi42NjcgNDIuNjY3IDAgMCAxIDc2OCAyNTZ2NDIuNjY3YTQyLjY2NyA0Mi42NjcgMCAwIDEtNDIuNjY3IDQyLjY2Nkg1NzZ6IiBmaWxsPSIjZmZmIi8+PC9zdmc+"
                          ></image>
                        </view>
                        <view class="fc4C9EEA fz14">{{ childInner.bid }}</view>
                      </view>
                      <view v-if="i != 2" class="row-center-between fc9 mt5 pl30">
                        <view class="row-center fz15">
                          失球
                          <view class="t-svg">
                            <image
                              src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiPjxwYXRoIGQ9Ik01NzYgMzQxLjMzM1Y3NjhhNDIuNjY3IDQyLjY2NyAwIDAgMS00Mi42NjcgNDIuNjY3aC00Mi42NjZBNDIuNjY3IDQyLjY2NyAwIDAgMSA0NDggNzY4VjM0MS4zMzNIMjk4LjY2N0E0Mi42NjcgNDIuNjY3IDAgMCAxIDI1NiAyOTguNjY3VjI1NmE0Mi42NjcgNDIuNjY3IDAgMCAxIDQyLjY2Ny00Mi42NjdoNDI2LjY2NkE0Mi42NjcgNDIuNjY3IDAgMCAxIDc2OCAyNTZ2NDIuNjY3YTQyLjY2NyA0Mi42NjcgMCAwIDEtNDIuNjY3IDQyLjY2Nkg1NzZ6IiBmaWxsPSIjZmZmIi8+PC9zdmc+"
                            ></image>
                          </view>
                          <view class="fc4C9EEA">{{ childInner.win }}</view>
                        </view>
                        <view class="fz14">{{ childInner.date2 }}</view>
                      </view>
                      <view class="btn" :class="childInner.forward == true ? 'abled' : ''">
                        <image
                          v-if="!childInner.forward"
                          src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0ibXIxMCBpY29uIiB2aWV3Qm94PSIwIDAgMTAyNCAxMDI0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGRhdGEtc3BtLWFuY2hvci1pZD0iYTMxM3guNzc4MTA2OS4wLmkxMiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNODAwIDM4NC4wMDFIMzI4Yy00LjQgMC04LTMuNi04LTh2LTEyMGMwLTUxLjMgMjAtOTkuNSA1Ni4yLTEzNS43OTkgMzYuMy0zNi4yIDg0LjUtNTYuMiAxMzUuOC01Ni4yczk5LjUgMjAgMTM1LjggNTYuMmMzNi4yIDM2LjMgNTYuMiA4NC41IDU2LjIgMTM1Ljh2MmMwIDE2LjYgMTMuNCAzMCAzMCAzMGg0YzE2LjYgMCAzMC0xMy40IDMwLTMwIDAtNzAuNS0yOC44LTEzNS03NS4yLTE4MS45LTQ2LjYtNDcuMS0xMTAuOS03Ni40LTE4MS44LTc2LjEtMTQwLjkuNS0yNTUgMTE0LjktMjU1IDI1NnYxMjBjMCA0LjQtMy42IDgtOCA4aC0yNGMtNTMgMC05NiA0My05NiA5NlY5MjhjMCA1MyA0MyA5NiA5NiA5Nmg1NzZjNTMgMCA5Ni00MyA5Ni05NlY0ODAuMDAxYzAtNTMtNDMtOTYtOTYtOTZ6bS0yMzAuMyAzNjQuN2MtMTYgMTIuMS0yNS43IDMwLjctMjUuNyA1MC44Vjg2NGMwIDE3LjUtMTQuMiAzMS44LTMxLjYgMzItMTcuOC4yLTMyLjQtMTQuOC0zMi40LTMyLjdWODAwYzAtMjAuMi05LjYtMzkuMS0yNS44LTUxLjNDNDMxIDczMS4yIDQxNiA3MDMuMyA0MTYgNjcyYzAtNTIuMiA0Mi40LTk1LjMgOTQuNi05NiA1My43LS44IDk3LjQgNDIuNSA5Ny40IDk2IDAgMzEuMy0xNSA1OS4yLTM4LjMgNzYuN3oiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNNDgwIDY3MmEzMiAzMiAwIDEgMCA2NCAwIDMyIDMyIDAgMSAwLTY0IDB6IiBmaWxsPSIjZmZmIiBkYXRhLXNwbS1hbmNob3ItaWQ9ImEzMTN4Ljc3ODEwNjkuMC5pMTMiLz48L3N2Zz4="
                        ></image>
                        <view>{{ childInner.forward ? "查看详情" : "暂无详情" }} </view>
                      </view>
                    </view>
                  </template>
                </uni-list-item>
              </uni-list>
            </swiper-item>
          </swiper>
        </mescroll-body>
      </view>
    </view> -->
    <custom-tabbar></custom-tabbar>
  </view>
</template>

<script lang="js">
import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

export default {
  mixins: [MescrollMixin], // 使用mixin
  props: { statusbarPadding: Number },
  data() {
    return {
      swiperHeight: 500,
      headerActive: 1,
      tabActive: 0,
      headHide: false,
      list: [
        {
          title: "全部",
          list: [
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: true,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
          ],
        },
        {
          title: "未结",
          list: [
            {
              title: "新闻1",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: true,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: true,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
          ],
        },
        {
          title: "已结",
          list: [
            {
              title: "新闻2",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
          ],
        },
        {
          title: "取消",
          list: [
            {
              title: "新闻3",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
            {
              title: "新闻",
              date: "03-03 04:00",
              confirmed: true,
              type: "输球",
              place: "eu",
              name1: "RM",
              name2: "BARCA",
              playType: "皇家马德里赢",
              bid: "1",
              win: "2",
              date2: "02-03 16:51",
              forward: false,
            },
          ],
        },
      ],
      filterText: "近7日",
      tabList: [
        { title: "全部", list: ["今日", "昨日", "近7日", "近30日"] },
        { title: "未完结", list: ["全部", "单注", "串场", "冠军"] },
        { title: "已完结", list: ["今日", "昨日", "近7日", "近30日"] },
        { title: "取消", list: ["今日", "昨日", "近7日", "近30日"] },
      ],
      tabInnerActive: 0,
      dropdownShow: false,
      refreshing: true,
      downOption: {
        auto: false,
        autoShowLoading: true, // 显示下拉刷新的进度条
        textColor: "#FF8095", // 下拉刷新的文本颜色
        text: "哈哈",
      },
    };
  },
  mounted() {
    // uni.getSystemInfo({
    //   success: (res) => {
    //     let height = res.windowHeight;
    //     this.swiperheight = height + "px";
    //   },
    // });
    // this.$nextTick(() => {
    //   this.setSwiperHeight();
    // });
  },
  methods: {
    setSwiperHeight() {
      let _this = this;
      let element = "#content-wrap" + this.tabActive;
      let query = uni.createSelectorQuery().in(this);
      query.select(element).boundingClientRect();
      query.exec((res) => {
        if (res && res[0]) {
          _this.swiperHeight = res[0].height + "px";
        }
      });
    },
    onConfirm(filterText) {
      this.filterText = filterText;
      this.$refs.item.toggle();
    },
    onTabinnerChange(payload) {
      this.tabActive = payload;
      this.dropdownShow = false;
      this.tabInnerActive = 0;
      // this.mescroll.resetUpScroll();
      this.mescroll.scrollTo(0, 0); // 重置列表数据为第一页时,建议把滚动条也重置到顶部,避免无法再次翻页的问题
      this.setSwiperHeight();
    },
    onSwiperChange(payload) {
      const {
        detail: { current },
      } = payload;
      this.tabActive = current;
      this.upCallback(this.mescroll);
      // this.$nextTick(() => {
      //   this.setSwiperHeight();
      // });
    },

    // onrefresh: _.debounce(
    //   function () {
    //     let _this = this;
    //     setTimeout(() => {
    //       _this.refreshing = false;
    //     }, 2000);
    //   },
    //   1000,
    //   { leading: true, trailing: false }
    // ),
    onTypeShow() {
      console.log(33);
    },
    onGetMoreData() {
      let _this = this;
      setTimeout(() => {
        _this.list[_this.tabActive].list.push({
          title: "新新闻",
          date: "03-03 04:00",
          confirmed: true,
          type: "输球",
          place: "eu",
          name1: "RM",
          name2: "BARCA",
          playType: "皇家马德里赢",
          bid: "1",
          win: "2",
          date2: "02-03 16:51",
          forward: false,
        });
        this.$nextTick(() => {
          this.setSwiperHeight();
        });
      }, 100);
    },
    downCallback() {
      console.log("下拉刷新");
    },
  },
  computed: {
    loaded() {
      return this.$store.state.app.loaded;
    },
  },
};
</script>
<style lang="scss" scoped>
.page-wrap {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  .dropdown-mask {
    width: 100%;
    background-color: rgba(0, 0, 0, 0.42);
    position: fixed;
    z-index: 99;
    height: 0;
    opacity: 0;
    transition: linear opacity 0.2s;
    &.show {
      opacity: 1;
      height: 100vh;
    }
  }
  .header-container {
    background-color: #fff;
    padding: 20upx 30upx 20upx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: linear all 0.1s;
    z-index: 999;
    &.hide {
      margin-top: -200upx;
    }
    .header-btn {
      padding: 16upx 30upx;
      line-height: 1;
      color: #fff;
      background-color: #e2e0e0;
      font-weight: bold;
      border-radius: 20upx;
      &.active {
        background-color: #4c9eea;
      }
    }
    .ying-yong-img {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48upx;
      height: 48upx;
      border-radius: 50%;
      background-color: #4c9eea;
      image {
        width: 32upx;
        height: 32upx;
      }
    }
  }

  .no-data {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    height: calc(100vh - 95px);
    font-size: 32upx;
    color: #ccc;
    img {
      width: 200upx;
      margin-bottom: 30upx;
    }
  }
}
::v-deep .van-dropdown-menu__bar {
  width: 160upx;
}
// .date-btn-group {
//   padding: 20px 0;
//   display: flex;
//   .date-btn {
//     width: calc(25% - 10px);
//     margin: 0 5px;
//     height: 30px;
//     line-height: 30px;
//     text-align: center;
//     background-color: #e5e5e5;
//     color: #333;
//     font-size: 14px;
//     border-radius: 10px;
//     &.active {
//       background-color: #4c9eea;
//       color: #fff;
//     }
//   }
// }
.swiper-warp {
  display: flex;
  // background-color: white;
  flex-direction: column;
  width: 100%;
  flex: 1;
  .swiper-tabs {
    display: flex;
    align-items: center;
    background-color: $uni-bg-color;
    width: 100%;
    overflow: hidden;
    flex-direction: column;
    position: sticky;
    top: var(--status-bar-height);
    z-index: 9998;
    .tabs-top {
      width: 100%;
      display: flex;
      align-items: center;
      position: relative;

      .swiper-tabs-item {
        width: 120upx;
        height: 90upx;
        display: flex;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        color: #646566;
        position: relative;
        &.active {
          .swiper-item-border {
            color: #323233;
            border-bottom: 6upx solid rgb(76, 158, 234);
            height: 84upx;
            opacity: 1;
          }
        }
        .swiper-item-border {
          position: absolute;
          bottom: 0;
          left: 0;
          color: #323233;
          // border-bottom: 6upx solid rgb(76, 158, 234);
          transition: linear opacity 0.1s;
          height: 0upx;
          width: 100%;
          opacity: 0;
        }
      }
      .dropdown-tab {
        position: absolute;
        right: 0;
        top: 0;
        height: 90upx;
        display: flex;
        align-items: center;
        padding: 0 20upx;
        box-shadow: 0 2upx 20upx rgba(100, 101, 102, 0.12);
        &.active {
          color: red;
        }
        image {
          width: 20upx;
          height: 10upx;
          margin-left: 4upx;
          margin-top: 5upx;
        }
      }
    }
  }
  .dropdown-content {
    width: 100%;
    display: flex;
    flex-direction: column;
    // overflow: hidden;
    border-top: 6upx solid #f2f2f2;
    &.near {
      top: 94upx;
    }
    .dropdown-content-item-wrap {
      width: 100%;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      padding: 20upx 20upx;
      box-sizing: border-box;
      justify-content: space-around;
      border-bottom-left-radius: 20upx;
      border-bottom-right-radius: 20upx;
      background-color: $uni-bg-color;
      z-index: 999;
      .drowdown-cotent-item {
        width: 23%;
        text-align: center;
        height: 60upx;
        text-align: center;
        background-color: #e5e5e5;
        color: #333;
        border-radius: 10upx;
        display: flex;
        align-items: center;
        justify-content: center;
        &.active {
          background-color: #4c9eea;
          color: #fff;
        }
      }
      .drowdown-cotent-item:nth-of-type(5n) {
        width: 98%;
        margin-top: 20upx;
      }
    }
  }
  .swiper-content {
    flex: 1;
    width: 100%;
    // background-color: red;
    .swiper {
      width: 100%;
      .list-box {
        width: auto;
        margin: 20upx 20upx 0;
        // border-radius: 20upx;
        // background-color: #fff;
        padding-bottom: 250upx;

        box-sizing: border-box;
        background-color: transparent !important;
        // mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%);
        .uni-list-item {
          margin-bottom: 2upx;
          background-color: transparent !important;
          .list-item-box {
            width: 100%;
            padding: 40upx 30upx 40upx;
            box-sizing: border-box;
            background-color: $uni-bg-color;
            .item-head-title {
              display: flex;
              align-items: center;
              justify-content: space-between;
              overflow: hidden;
            }
            .item-head-title-left {
              font-size: 14px;
              color: #333;
              display: flex;
              align-items: center;
              image {
                width: 40upx;
                height: 40upx;
                margin-right: 20upx;
              }
              .date {
                color: #4c9eea;
                font-weight: bold;
                margin-left: 20upx;
              }
            }
            .tag {
              padding: 6upx 12upx;
              border-radius: 8upx;
              display: flex;
              align-items: center;
              justify-content: center;
              color: #93ea4c;
              border: 2upx solid #93ea4c;
              image {
                width: 24upx;
                height: 24upx;
                margin-right: 6upx;
              }
            }
            .btn {
              height: 100upx;
              display: flex;
              align-items: center;
              justify-content: center;
              background-color: #e5e5e5;
              color: #fff;
              font-size: 30upx;
              margin-top: 40upx;
              border-radius: 20upx;
              image {
                height: 32upx;
                width: 32upx;
              }
              &.abled {
                background-color: #4c9eea;
              }
            }
            .t-svg {
              background-color: #93ea4c;
              border-radius: 50%;
              width: 40upx;
              height: 40upx;
              display: flex;
              margin: 0 6upx;
              align-items: center;
              justify-content: center;
              image {
                width: 38upx;
                height: 38upx;
              }
            }
          }

          .yijie {
            position: relative;
            height: 8u0px;
            line-height: 8u0px;
            font-size: 30upx;
            font-weight: bold;
            image {
              position: absolute;
              margin-top: -30upx;
              width: 120upx;
              left: -120upx;
            }
          }
        }
        .uni-list-item:nth-of-type(2) {
          .list-item-box {
            border-top-left-radius: 20upx;
            border-top-right-radius: 20upx;
          }
        }
        .uni-list-item:nth-last-child(2) {
          .list-item-box {
            border-bottom-left-radius: 20upx;
            border-bottom-right-radius: 20upx;
          }
        }
      }
    }
  }
}
</style>
