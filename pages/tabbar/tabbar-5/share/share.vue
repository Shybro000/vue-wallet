<template>
  <view class="page-wrap">
    <custom-navbar :title="$t('mine.shareMakeMoney')"> </custom-navbar>
    <view class="share">
      <view class="share-header">
        <view
          class="header-menu"
          v-for="item in menuList"
          @click="handleShareModal(item)"
          :key="item.id"
        >
          <image :src="item.img" mode="widthFix" class="icon" />
          <view class="title fz12">{{ item.title }}</view>
        </view>
      </view>
      <view class="share-content">
        <view class="share-info">
          <view class="info-content">
            <view class="member">
              <view class="memberList" @click="handleMemberList">
                <view class="title">会员列表</view>
                <image
                  class="right-icon"
                  mode="widthFix"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgNC44MzdMMTIuOTAxIDRsNS45NTYgNS45OThMMTIuOTAxIDE2IDEyIDE1LjE2Mmw1LjEyNS01LjE2M3oiIGZpbGw9IiM5OTkiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg=="
                />
              </view>
              <view class="member-count">
                <view>
                  <span class="fz14">一级会员</span>
                  <span class="fz24">{{ MemberLevel1 }}人</span>
                </view>
                <view>
                  <span class="fz14">二级会员</span>
                  <span class="fz24">{{ MemberLevel2 }}人</span>
                </view>
              </view>
            </view>
            <view class="commission">
              <view class="memberList" @click="handleCommission">
                <view class="title commission-title">本月回馈给您的佣金</view>
                <image
                  class="right-icon"
                  mode="widthFix"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgNC44MzdMMTIuOTAxIDRsNS45NTYgNS45OThMMTIuOTAxIDE2IDEyIDE1LjE2Mmw1LjEyNS01LjE2M3oiIGZpbGw9IiM5OTkiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg=="
                />
              </view>
              <view class="commission-content">
                <view>
                  <view> 一级佣金</view>
                  <view class="fz14">{{ defaultCurrency }} {{ commissionLevel1 }}</view>
                </view>
                <view>
                  <view> 二级佣金</view>
                  <view class="fz14">{{ defaultCurrency }} {{ commissionLevel2 }}</view>
                </view>
              </view>
            </view>
          </view>
          <view class="btn"><common-button @click="handleShow(true)">了解更多</common-button></view>
        </view>
        <view class="content"></view>
      </view>
      <view class="share-footer">
        <view class="tips fz16">回馈给您的佣金机制</view>
        <view class="commission-soon">
          <view class="soon-head fz14">
            <view>会员等级</view>
            <view>一级会员</view>
            <view>二级会员</view>
          </view>
          <view class="soon-body fz12" v-for="item in commissionList" :key="item.id">
            <view>{{ item.name }}</view>
            <view>{{ item.layer1 }}</view>
            <view>{{ item.layer2 }}</view>
          </view>
        </view>
        <view class="tips fz16">备注</view>
        <view class="remark fz12">
          {{ description }}
        </view>
      </view>
    </view>
    <uni-popup :duration="500" ref="popup" type="bottom">
      <view class="popup-wrap">
        <view class="mask" @click="handleShow(false)"></view>
        <transition name="slide">
          <view class="content">
            <view class="header fz30">分享赚钱</view>
            <view class="title">
              <view class="section">
                <view class="section-left">
                  <view class="tips">
                    <span class="fz20">您的一级会员</span>
                    <image
                      src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyNCAyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0yMi44MTkgOS4xNzFsLS40MzMtLjU5OGMtLjIyLS4zMDItLjQ2MS0uOTUyLS40OTUtMS4zM2wtLjA2Ni0uNzQzYy0uMDgyLS45MTctLjczOS0xLjg5LTEuNTUzLTIuMjkybC0uNjU3LS4zMjdjLS4zMzMtLjE2NS0uODQyLS42MjYtMS4wNDUtLjk0MmwtLjM5NS0uNjIyYy0uNDkyLS43NzQtMS41MTYtMS4zMjQtMi40Mi0xLjI5NmwtLjczLjAyNGMtLjM3LjAxLTEuMDMtLjE1NS0xLjM1My0uMzRMMTMuMDM2LjM0Yy0uNzg4LS40NTMtMS45NDYtLjQ1My0yLjczMyAwbC0uNjM2LjM2NWMtLjMyMy4xODUtLjk4My4zNS0xLjM1NS4zNGwtLjcyOC0uMDI0Yy0uOTA0LS4wMjgtMS45MjkuNTE5LTIuNDIgMS4yOTZsLS4zOTYuNjI2Yy0uMTk5LjMxNi0uNzExLjc3Ni0xLjA0NS45NDFsLS42NTYuMzI3Yy0uODExLjQwMi0xLjQ3MSAxLjM3NS0xLjU1NCAyLjI5M2wtLjA2NS43NDJjLS4wMzUuMzc1LS4yNzUgMS4wMjUtLjQ5NSAxLjMzbC0uNDMzLjU5OWMtLjUzNy43NDItLjY3OCAxLjkxNC0uMzMgMi43NjNsLjI3OC42ODhjLjE0MS4zNDcuMjIzIDEuMDM4LjE2OCAxLjQxM2wtLjExLjczNWMtLjEzNy45MTEuMjc1IDIuMDE1Ljk3IDIuNjA2bC41Ni40NzRjLjI4NS4yNDEuNjcuODE1Ljc5NCAxLjE3bC4yMzcuNzA0Yy4wNDIuMTI3LjA5Ny4yNS4xNjIuMzcxTC42NDcgMjQuNjRoMy43NjdsMS44MTIgMi44MDggMi4yODYtMy45OWMuNTY3LjIxNiAxLjIxLjI2OCAxLjc1Ni4xMTNsLjcwNS0uMmMuMzU4LS4xMDMgMS4wMzgtLjEwMyAxLjM5NiAwbC43MDQuMmMuNTIuMTQ4IDEuMTI4LjEwNyAxLjY3NC0uMDgzbDIuMjcgMy45NiAxLjgxLTIuODA4aDMuNzY4bC0yLjU1LTQuNDUyYy4wODYtLjE0Ny4xNTgtLjMwMi4yMTMtLjQ2bC4yMzctLjcwNWMuMTItLjM1Ny41MDktLjkyOC43OTQtMS4xNjlsLjU2LS40NzRjLjY5NS0uNTg4IDEuMTA3LTEuNjk1Ljk3LTIuNjA2bC0uMTEtLjczNWMtLjA1NS0uMzcxLjAyNy0xLjA2Mi4xNjgtMS40MTNsLjI3OS0uNjg4Yy4zNC0uODUyLjE5OS0yLjAyNC0uMzM3LTIuNzY3ek0xMS42NjcgMjEuNjUzYy01LjI1NiAwLTkuNTE4LTQuMzQyLTkuNTE4LTkuNjk3IDAtNS4zNTYgNC4yNjItOS42OTggOS41MTgtOS42OTggNS4yNTYgMCA5LjUxOSA0LjM0MiA5LjUxOSA5LjY5OCAwIDUuMzU1LTQuMjYzIDkuNjk3LTkuNTE5IDkuNjk3eiIgZmlsbD0iIzRDOUVFQSIgZmlsbC1ydWxlPSJub256ZXJvIi8+PHBhdGggZD0iTTExLjY2NyAzLjI3NmMtNC43MDIgMC04LjUxNCAzLjg4NC04LjUxNCA4LjY3NnMzLjgxMiA4LjY3NiA4LjUxNCA4LjY3NmM0LjcwMyAwIDguNTE1LTMuODg0IDguNTE1LTguNjc2cy0zLjgxMi04LjY3Ni04LjUxNS04LjY3NnoiIGZpbGw9IiM0QzlFRUEiIGZpbGwtcnVsZT0ibm9uemVybyIvPjx0ZXh0IGZvbnQtZmFtaWx5PSJQaW5nRmFuZ1RDLVNlbWlib2xkLCBQaW5nRmFuZyBUQyIgZm9udC1zaXplPSIxMi44IiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjRkZGIj48dHNwYW4geD0iOC40NzgiIHk9IjE2LjMyOSI+MTwvdHNwYW4+PC90ZXh0PjwvZz48L3N2Zz4="
                      mode="widthFix"
                      class="tips-icon"
                    ></image>
                  </view>
                  <view class="subTitle fz14">
                    透过您邀请加入的会员视为您的一级会员，会员进行各式游戏的投注均有回馈给您，是您荷包的一线帮手噢。
                  </view>
                </view>
                <image
                  class="section-icon"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMWVtIiBoZWlnaHQ9IjFlbSIgdmlld0JveD0iMCAwIDk3IDk3IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PGc+PGNpcmNsZSBmaWxsPSIjM0E5Q0U2IiBjeD0iNDguNSIgY3k9IjQ4LjUiIHI9IjQ4LjUiPjwvY2lyY2xlPjxjaXJjbGUgc3Ryb2tlPSIjRkZGIiBzdHJva2Utd2lkdGg9IjIuNDQ0IiBjeD0iNDguNSIgY3k9IjQ4LjUiIHI9IjM3LjQ1NSI+PC9jaXJjbGU+PC9nPjxwYXRoIGQ9Ik00OC41NiAzNS41OTljMi4yNTItMi4yODkgNC4yNDMtNC4zNjEgNi4yOS02LjM3OCAzLjAxNi0yLjk3MiA1LjYzLTIuOTUzIDguNjMyLjAxNyA0LjE3NiA0LjEzMSA4LjM0NiA4LjI2NyAxMi41MSAxMi40MDggMi42NTYgMi42NDIgMi42OSA1LjQ1NS4wMjQgOC4xYTc5ODQuNTQ1IDc5ODQuNTQ1IDAgMDEtMjMuNzYgMjMuNDZjLTIuMzcxIDIuMzMyLTUuMTY0IDIuNDEzLTcuNTE0LjExMUE0MTI1LjExMyA0MTI1LjExMyAwIDAxMjAuNjIgNDkuNDk5Yy0yLjE5Ni0yLjE4Ni0yLjE0Mi01LjE1OC4wNjYtNy4zNzcgNC40OTItNC41MTMgOS4wMTUtOC45OTYgMTMuNTY4LTEzLjQ0OSAyLjI3MS0yLjIyMiA1LjA5My0yLjIzNCA3LjQxMS0uMDEzIDIuMjc0IDIuMTc5IDQuNDQ1IDQuNDY0IDYuODk1IDYuOTM5em0xMS40ODQgMjUuMTQ5Yy0xLjIxNS0xLjA3NC0yLjMxLTEuOTk0LTMuMzQ3LTIuOTczLS44ODYtLjgzNi0xLjEyMi0xLjg0My0uMTY0LTIuNzQxLjkyNC0uODY2IDEuOTI1LS42NyAyLjc3OS4yMTMuOTk4IDEuMDM0IDEuOTc3IDIuMDg2IDIuOTU1IDMuMTIgMi4wMTUtMS43NDIgMi4wNDItMi4xNDcuMzg3LTMuNzkzLTEuNjEtMS42MDItMy4yMzItMy4xOS00LjgzMi00LjgtMS41MS0xLjUyLTIuOTk4LTMuMDYtNC40NDgtNC41NDQtNC41NTMgMy4wMTktNy45MjcgMi4yMDctMTEuOTE4LTIuNzY4TDQ2IDM4LjMzOWMtLjIyLS4zOTMtLjI1My0uNTAyLS4zMjQtLjU3NC0xLjk2LTEuOTU1LTMuOTIzLTMuOTA2LTUuODkxLTUuODU0LTEuNTYzLTEuNTQ0LTIuMDM3LTEuNTYxLTMuNTY5LS4wNTYtNC4xMDcgNC4wMzYtOC4yMDcgOC4wOC0xMi4zIDEyLjEzMi0xLjU2NiAxLjU1LTEuNTUyIDIuMDY2LjA2MiAzLjY2NiA3LjU4OCA3LjUyNCAxNS4xNzkgMTUuMDQ2IDIyLjc3MiAyMi41NjYgMS42NDQgMS42MyAyLjE1MSAxLjYwNCAzLjkxLS4zMzUtLjk3My0uODg1LTEuOTU4LTEuNzc1LTIuOTM2LTIuNjczLS45ODMtLjkwMy0xLjM5LTEuOTktLjM4OC0zLjAyOSAxLjA5LTEuMTI5IDIuMTMzLS40NSAzIC40NjEuOTAyLjk0OCAxLjc1OCAxLjkzNyAyLjM2OSAyLjYxNGwyLjYyLTEuOTQ2Yy0xLjE0LTEuMDUtMi4xNjItMS45ODEtMy4xNzItMi45MjUtLjg5LS44MzMtMS4xNzQtMS43OTctLjI2NC0yLjc0MS45MjYtLjk2MiAxLjkyMy0uNjcyIDIuNzU3LjE5Ljk5NiAxLjAzMiAxLjkzNSAyLjExOSAyLjkxNSAzLjIuODk0LS44MjUgMS41MzQtMS40MTQgMi40ODMtMi4yODd6bTcuMTUyLTcuMTMzYzIuMTA2LTIuMTAxIDQuMzQtNC4zMTkgNi41NTctNi41NTIuNzg2LS43OTEuODY3LTEuNjYyLjA0OS0yLjQ3My00LjQ4My00LjQ0LTguOTU0LTguODktMTMuNTItMTMuMjQ2LS4zOTktLjM4MS0xLjc3LS40MjYtMi4xNDYtLjA2Ny0zLjg3OCAzLjctNy42NDQgNy41MTYtMTEuNDUgMTEuMzEgMS44NzIgMS4xNzggMi43OSAxLjEwMiA0LjI5Ny0uMzYgMS4xMTItMS4wNzkgMi4xMDMtMi4zMTYgMy4zNDgtMy4yMDguNTIyLS4zNzUgMS44NDgtLjM0NyAyLjI4Ni4wNTYuNDQuNDA1LjM2NiAxLjUyLjI2IDIuMjktLjA2My40NTEtLjYyOC44MzQtMS4wODYgMS4zOTJsMTEuNDA1IDEwLjg1OHoiIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyI+PC9wYXRoPjwvZz48L3N2Zz4="
                ></image>
              </view>
              <view class="section">
                <image
                  class="section-icon"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMWVtIiBoZWlnaHQ9IjFlbSIgdmlld0JveD0iMCAwIDk3IDk3IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PGc+PGNpcmNsZSBmaWxsPSIjM0E5Q0U2IiBjeD0iNDguNSIgY3k9IjQ4LjUiIHI9IjQ4LjUiPjwvY2lyY2xlPjxjaXJjbGUgc3Ryb2tlPSIjRkZGIiBzdHJva2Utd2lkdGg9IjIuNDQ0IiBjeD0iNDguNSIgY3k9IjQ4LjUiIHI9IjM3LjQ1NSI+PC9jaXJjbGU+PC9nPjxwYXRoIGQ9Ik00OC41NiAzNS41OTljMi4yNTItMi4yODkgNC4yNDMtNC4zNjEgNi4yOS02LjM3OCAzLjAxNi0yLjk3MiA1LjYzLTIuOTUzIDguNjMyLjAxNyA0LjE3NiA0LjEzMSA4LjM0NiA4LjI2NyAxMi41MSAxMi40MDggMi42NTYgMi42NDIgMi42OSA1LjQ1NS4wMjQgOC4xYTc5ODQuNTQ1IDc5ODQuNTQ1IDAgMDEtMjMuNzYgMjMuNDZjLTIuMzcxIDIuMzMyLTUuMTY0IDIuNDEzLTcuNTE0LjExMUE0MTI1LjExMyA0MTI1LjExMyAwIDAxMjAuNjIgNDkuNDk5Yy0yLjE5Ni0yLjE4Ni0yLjE0Mi01LjE1OC4wNjYtNy4zNzcgNC40OTItNC41MTMgOS4wMTUtOC45OTYgMTMuNTY4LTEzLjQ0OSAyLjI3MS0yLjIyMiA1LjA5My0yLjIzNCA3LjQxMS0uMDEzIDIuMjc0IDIuMTc5IDQuNDQ1IDQuNDY0IDYuODk1IDYuOTM5em0xMS40ODQgMjUuMTQ5Yy0xLjIxNS0xLjA3NC0yLjMxLTEuOTk0LTMuMzQ3LTIuOTczLS44ODYtLjgzNi0xLjEyMi0xLjg0My0uMTY0LTIuNzQxLjkyNC0uODY2IDEuOTI1LS42NyAyLjc3OS4yMTMuOTk4IDEuMDM0IDEuOTc3IDIuMDg2IDIuOTU1IDMuMTIgMi4wMTUtMS43NDIgMi4wNDItMi4xNDcuMzg3LTMuNzkzLTEuNjEtMS42MDItMy4yMzItMy4xOS00LjgzMi00LjgtMS41MS0xLjUyLTIuOTk4LTMuMDYtNC40NDgtNC41NDQtNC41NTMgMy4wMTktNy45MjcgMi4yMDctMTEuOTE4LTIuNzY4TDQ2IDM4LjMzOWMtLjIyLS4zOTMtLjI1My0uNTAyLS4zMjQtLjU3NC0xLjk2LTEuOTU1LTMuOTIzLTMuOTA2LTUuODkxLTUuODU0LTEuNTYzLTEuNTQ0LTIuMDM3LTEuNTYxLTMuNTY5LS4wNTYtNC4xMDcgNC4wMzYtOC4yMDcgOC4wOC0xMi4zIDEyLjEzMi0xLjU2NiAxLjU1LTEuNTUyIDIuMDY2LjA2MiAzLjY2NiA3LjU4OCA3LjUyNCAxNS4xNzkgMTUuMDQ2IDIyLjc3MiAyMi41NjYgMS42NDQgMS42MyAyLjE1MSAxLjYwNCAzLjkxLS4zMzUtLjk3My0uODg1LTEuOTU4LTEuNzc1LTIuOTM2LTIuNjczLS45ODMtLjkwMy0xLjM5LTEuOTktLjM4OC0zLjAyOSAxLjA5LTEuMTI5IDIuMTMzLS40NSAzIC40NjEuOTAyLjk0OCAxLjc1OCAxLjkzNyAyLjM2OSAyLjYxNGwyLjYyLTEuOTQ2Yy0xLjE0LTEuMDUtMi4xNjItMS45ODEtMy4xNzItMi45MjUtLjg5LS44MzMtMS4xNzQtMS43OTctLjI2NC0yLjc0MS45MjYtLjk2MiAxLjkyMy0uNjcyIDIuNzU3LjE5Ljk5NiAxLjAzMiAxLjkzNSAyLjExOSAyLjkxNSAzLjIuODk0LS44MjUgMS41MzQtMS40MTQgMi40ODMtMi4yODd6bTcuMTUyLTcuMTMzYzIuMTA2LTIuMTAxIDQuMzQtNC4zMTkgNi41NTctNi41NTIuNzg2LS43OTEuODY3LTEuNjYyLjA0OS0yLjQ3My00LjQ4My00LjQ0LTguOTU0LTguODktMTMuNTItMTMuMjQ2LS4zOTktLjM4MS0xLjc3LS40MjYtMi4xNDYtLjA2Ny0zLjg3OCAzLjctNy42NDQgNy41MTYtMTEuNDUgMTEuMzEgMS44NzIgMS4xNzggMi43OSAxLjEwMiA0LjI5Ny0uMzYgMS4xMTItMS4wNzkgMi4xMDMtMi4zMTYgMy4zNDgtMy4yMDguNTIyLS4zNzUgMS44NDgtLjM0NyAyLjI4Ni4wNTYuNDQuNDA1LjM2NiAxLjUyLjI2IDIuMjktLjA2My40NTEtLjYyOC44MzQtMS4wODYgMS4zOTJsMTEuNDA1IDEwLjg1OHoiIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyI+PC9wYXRoPjwvZz48L3N2Zz4="
                ></image>
                <view class="section-left">
                  <view class="tips">
                    <span class="fz20">您的二级会员</span>
                    <image
                      src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyNCAyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0yMi44MTkgOS4xNzFsLS40MzMtLjU5OGMtLjIyLS4zMDItLjQ2MS0uOTUyLS40OTUtMS4zM2wtLjA2Ni0uNzQzYy0uMDgyLS45MTctLjczOS0xLjg5LTEuNTUzLTIuMjkybC0uNjU3LS4zMjdjLS4zMzMtLjE2NS0uODQyLS42MjYtMS4wNDUtLjk0MmwtLjM5NS0uNjIyYy0uNDkyLS43NzQtMS41MTYtMS4zMjQtMi40Mi0xLjI5NmwtLjczLjAyNGMtLjM3LjAxLTEuMDMtLjE1NS0xLjM1My0uMzRMMTMuMDM2LjM0Yy0uNzg4LS40NTMtMS45NDYtLjQ1My0yLjczMyAwbC0uNjM2LjM2NWMtLjMyMy4xODUtLjk4My4zNS0xLjM1NS4zNGwtLjcyOC0uMDI0Yy0uOTA0LS4wMjgtMS45MjkuNTE5LTIuNDIgMS4yOTZsLS4zOTYuNjI2Yy0uMTk5LjMxNi0uNzExLjc3Ni0xLjA0NS45NDFsLS42NTYuMzI3Yy0uODExLjQwMi0xLjQ3MSAxLjM3NS0xLjU1NCAyLjI5M2wtLjA2NS43NDJjLS4wMzUuMzc1LS4yNzUgMS4wMjUtLjQ5NSAxLjMzbC0uNDMzLjU5OWMtLjUzNy43NDItLjY3OCAxLjkxNC0uMzMgMi43NjNsLjI3OC42ODhjLjE0MS4zNDcuMjIzIDEuMDM4LjE2OCAxLjQxM2wtLjExLjczNWMtLjEzNy45MTEuMjc1IDIuMDE1Ljk3IDIuNjA2bC41Ni40NzRjLjI4NS4yNDEuNjcuODE1Ljc5NCAxLjE3bC4yMzcuNzA0Yy4wNDIuMTI3LjA5Ny4yNS4xNjIuMzcxTC42NDcgMjQuNjRoMy43NjdsMS44MTIgMi44MDggMi4yODYtMy45OWMuNTY3LjIxNiAxLjIxLjI2OCAxLjc1Ni4xMTNsLjcwNS0uMmMuMzU4LS4xMDMgMS4wMzgtLjEwMyAxLjM5NiAwbC43MDQuMmMuNTIuMTQ4IDEuMTI4LjEwNyAxLjY3NC0uMDgzbDIuMjcgMy45NiAxLjgxLTIuODA4aDMuNzY4bC0yLjU1LTQuNDUyYy4wODYtLjE0Ny4xNTgtLjMwMi4yMTMtLjQ2bC4yMzctLjcwNWMuMTItLjM1Ny41MDktLjkyOC43OTQtMS4xNjlsLjU2LS40NzRjLjY5NS0uNTg4IDEuMTA3LTEuNjk1Ljk3LTIuNjA2bC0uMTEtLjczNWMtLjA1NS0uMzcxLjAyNy0xLjA2Mi4xNjgtMS40MTNsLjI3OS0uNjg4Yy4zNC0uODUyLjE5OS0yLjAyNC0uMzM3LTIuNzY3ek0xMS42NjcgMjEuNjUzYy01LjI1NiAwLTkuNTE4LTQuMzQyLTkuNTE4LTkuNjk3IDAtNS4zNTYgNC4yNjItOS42OTggOS41MTgtOS42OTggNS4yNTYgMCA5LjUxOSA0LjM0MiA5LjUxOSA5LjY5OCAwIDUuMzU1LTQuMjYzIDkuNjk3LTkuNTE5IDkuNjk3eiIgZmlsbD0iIzRDOUVFQSIgZmlsbC1ydWxlPSJub256ZXJvIi8+PHBhdGggZD0iTTExLjY2NyAzLjI3NmMtNC43MDIgMC04LjUxNCAzLjg4NC04LjUxNCA4LjY3NnMzLjgxMiA4LjY3NiA4LjUxNCA4LjY3NmM0LjcwMyAwIDguNTE1LTMuODg0IDguNTE1LTguNjc2cy0zLjgxMi04LjY3Ni04LjUxNS04LjY3NnoiIGZpbGw9IiM0QzlFRUEiIGZpbGwtcnVsZT0ibm9uemVybyIvPjx0ZXh0IGZvbnQtZmFtaWx5PSJQaW5nRmFuZ1RDLVNlbWlib2xkLCBQaW5nRmFuZyBUQyIgZm9udC1zaXplPSIxMi44IiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjRkZGIj48dHNwYW4geD0iOC40NzgiIHk9IjE2LjMyOSI+MTwvdHNwYW4+PC90ZXh0PjwvZz48L3N2Zz4="
                      class="tips-icon"
                    ></image>
                  </view>
                  <view class="subTitle fz14">
                    透过您的一级会员邀请加入的会员视为您的二级会员，会员投注时一样有回馈给您，是您荷包的二线帮手噢。
                  </view>
                </view>
              </view>
              <view class="section">
                <view class="section-left">
                  <view class="tips">
                    <span class="fz20">回馈拿不完</span>
                    <image
                      src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyNCAyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0yMi44MTkgOS4xNzFsLS40MzMtLjU5OGMtLjIyLS4zMDItLjQ2MS0uOTUyLS40OTUtMS4zM2wtLjA2Ni0uNzQzYy0uMDgyLS45MTctLjczOS0xLjg5LTEuNTUzLTIuMjkybC0uNjU3LS4zMjdjLS4zMzMtLjE2NS0uODQyLS42MjYtMS4wNDUtLjk0MmwtLjM5NS0uNjIyYy0uNDkyLS43NzQtMS41MTYtMS4zMjQtMi40Mi0xLjI5NmwtLjczLjAyNGMtLjM3LjAxLTEuMDMtLjE1NS0xLjM1My0uMzRMMTMuMDM2LjM0Yy0uNzg4LS40NTMtMS45NDYtLjQ1My0yLjczMyAwbC0uNjM2LjM2NWMtLjMyMy4xODUtLjk4My4zNS0xLjM1NS4zNGwtLjcyOC0uMDI0Yy0uOTA0LS4wMjgtMS45MjkuNTE5LTIuNDIgMS4yOTZsLS4zOTYuNjI2Yy0uMTk5LjMxNi0uNzExLjc3Ni0xLjA0NS45NDFsLS42NTYuMzI3Yy0uODExLjQwMi0xLjQ3MSAxLjM3NS0xLjU1NCAyLjI5M2wtLjA2NS43NDJjLS4wMzUuMzc1LS4yNzUgMS4wMjUtLjQ5NSAxLjMzbC0uNDMzLjU5OWMtLjUzNy43NDItLjY3OCAxLjkxNC0uMzMgMi43NjNsLjI3OC42ODhjLjE0MS4zNDcuMjIzIDEuMDM4LjE2OCAxLjQxM2wtLjExLjczNWMtLjEzNy45MTEuMjc1IDIuMDE1Ljk3IDIuNjA2bC41Ni40NzRjLjI4NS4yNDEuNjcuODE1Ljc5NCAxLjE3bC4yMzcuNzA0Yy4wNDIuMTI3LjA5Ny4yNS4xNjIuMzcxTC42NDcgMjQuNjRoMy43NjdsMS44MTIgMi44MDggMi4yODYtMy45OWMuNTY3LjIxNiAxLjIxLjI2OCAxLjc1Ni4xMTNsLjcwNS0uMmMuMzU4LS4xMDMgMS4wMzgtLjEwMyAxLjM5NiAwbC43MDQuMmMuNTIuMTQ4IDEuMTI4LjEwNyAxLjY3NC0uMDgzbDIuMjcgMy45NiAxLjgxLTIuODA4aDMuNzY4bC0yLjU1LTQuNDUyYy4wODYtLjE0Ny4xNTgtLjMwMi4yMTMtLjQ2bC4yMzctLjcwNWMuMTItLjM1Ny41MDktLjkyOC43OTQtMS4xNjlsLjU2LS40NzRjLjY5NS0uNTg4IDEuMTA3LTEuNjk1Ljk3LTIuNjA2bC0uMTEtLjczNWMtLjA1NS0uMzcxLjAyNy0xLjA2Mi4xNjgtMS40MTNsLjI3OS0uNjg4Yy4zNC0uODUyLjE5OS0yLjAyNC0uMzM3LTIuNzY3ek0xMS42NjcgMjEuNjUzYy01LjI1NiAwLTkuNTE4LTQuMzQyLTkuNTE4LTkuNjk3IDAtNS4zNTYgNC4yNjItOS42OTggOS41MTgtOS42OTggNS4yNTYgMCA5LjUxOSA0LjM0MiA5LjUxOSA5LjY5OCAwIDUuMzU1LTQuMjYzIDkuNjk3LTkuNTE5IDkuNjk3eiIgZmlsbD0iIzRDOUVFQSIgZmlsbC1ydWxlPSJub256ZXJvIi8+PHBhdGggZD0iTTExLjY2NyAzLjI3NmMtNC43MDIgMC04LjUxNCAzLjg4NC04LjUxNCA4LjY3NnMzLjgxMiA4LjY3NiA4LjUxNCA4LjY3NmM0LjcwMyAwIDguNTE1LTMuODg0IDguNTE1LTguNjc2cy0zLjgxMi04LjY3Ni04LjUxNS04LjY3NnoiIGZpbGw9IiM0QzlFRUEiIGZpbGwtcnVsZT0ibm9uemVybyIvPjx0ZXh0IGZvbnQtZmFtaWx5PSJQaW5nRmFuZ1RDLVNlbWlib2xkLCBQaW5nRmFuZyBUQyIgZm9udC1zaXplPSIxMi44IiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjRkZGIj48dHNwYW4geD0iOC40NzgiIHk9IjE2LjMyOSI+MTwvdHNwYW4+PC90ZXh0PjwvZz48L3N2Zz4="
                      class="tips-icon"
                    ></image>
                  </view>
                  <view class="subTitle fz14">
                    所有给您的回馈皆是直接进户不需申请，分享赚钱现在就开始吧！
                  </view>
                </view>
                <image
                  class="section-icon"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMWVtIiBoZWlnaHQ9IjFlbSIgdmlld0JveD0iMCAwIDk3IDk3IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PGc+PGNpcmNsZSBmaWxsPSIjM0E5Q0U2IiBjeD0iNDguNSIgY3k9IjQ4LjUiIHI9IjQ4LjUiPjwvY2lyY2xlPjxjaXJjbGUgc3Ryb2tlPSIjRkZGIiBzdHJva2Utd2lkdGg9IjIuNDQ0IiBjeD0iNDguNSIgY3k9IjQ4LjUiIHI9IjM3LjQ1NSI+PC9jaXJjbGU+PC9nPjxwYXRoIGQ9Ik00OC41NiAzNS41OTljMi4yNTItMi4yODkgNC4yNDMtNC4zNjEgNi4yOS02LjM3OCAzLjAxNi0yLjk3MiA1LjYzLTIuOTUzIDguNjMyLjAxNyA0LjE3NiA0LjEzMSA4LjM0NiA4LjI2NyAxMi41MSAxMi40MDggMi42NTYgMi42NDIgMi42OSA1LjQ1NS4wMjQgOC4xYTc5ODQuNTQ1IDc5ODQuNTQ1IDAgMDEtMjMuNzYgMjMuNDZjLTIuMzcxIDIuMzMyLTUuMTY0IDIuNDEzLTcuNTE0LjExMUE0MTI1LjExMyA0MTI1LjExMyAwIDAxMjAuNjIgNDkuNDk5Yy0yLjE5Ni0yLjE4Ni0yLjE0Mi01LjE1OC4wNjYtNy4zNzcgNC40OTItNC41MTMgOS4wMTUtOC45OTYgMTMuNTY4LTEzLjQ0OSAyLjI3MS0yLjIyMiA1LjA5My0yLjIzNCA3LjQxMS0uMDEzIDIuMjc0IDIuMTc5IDQuNDQ1IDQuNDY0IDYuODk1IDYuOTM5em0xMS40ODQgMjUuMTQ5Yy0xLjIxNS0xLjA3NC0yLjMxLTEuOTk0LTMuMzQ3LTIuOTczLS44ODYtLjgzNi0xLjEyMi0xLjg0My0uMTY0LTIuNzQxLjkyNC0uODY2IDEuOTI1LS42NyAyLjc3OS4yMTMuOTk4IDEuMDM0IDEuOTc3IDIuMDg2IDIuOTU1IDMuMTIgMi4wMTUtMS43NDIgMi4wNDItMi4xNDcuMzg3LTMuNzkzLTEuNjEtMS42MDItMy4yMzItMy4xOS00LjgzMi00LjgtMS41MS0xLjUyLTIuOTk4LTMuMDYtNC40NDgtNC41NDQtNC41NTMgMy4wMTktNy45MjcgMi4yMDctMTEuOTE4LTIuNzY4TDQ2IDM4LjMzOWMtLjIyLS4zOTMtLjI1My0uNTAyLS4zMjQtLjU3NC0xLjk2LTEuOTU1LTMuOTIzLTMuOTA2LTUuODkxLTUuODU0LTEuNTYzLTEuNTQ0LTIuMDM3LTEuNTYxLTMuNTY5LS4wNTYtNC4xMDcgNC4wMzYtOC4yMDcgOC4wOC0xMi4zIDEyLjEzMi0xLjU2NiAxLjU1LTEuNTUyIDIuMDY2LjA2MiAzLjY2NiA3LjU4OCA3LjUyNCAxNS4xNzkgMTUuMDQ2IDIyLjc3MiAyMi41NjYgMS42NDQgMS42MyAyLjE1MSAxLjYwNCAzLjkxLS4zMzUtLjk3My0uODg1LTEuOTU4LTEuNzc1LTIuOTM2LTIuNjczLS45ODMtLjkwMy0xLjM5LTEuOTktLjM4OC0zLjAyOSAxLjA5LTEuMTI5IDIuMTMzLS40NSAzIC40NjEuOTAyLjk0OCAxLjc1OCAxLjkzNyAyLjM2OSAyLjYxNGwyLjYyLTEuOTQ2Yy0xLjE0LTEuMDUtMi4xNjItMS45ODEtMy4xNzItMi45MjUtLjg5LS44MzMtMS4xNzQtMS43OTctLjI2NC0yLjc0MS45MjYtLjk2MiAxLjkyMy0uNjcyIDIuNzU3LjE5Ljk5NiAxLjAzMiAxLjkzNSAyLjExOSAyLjkxNSAzLjIuODk0LS44MjUgMS41MzQtMS40MTQgMi40ODMtMi4yODd6bTcuMTUyLTcuMTMzYzIuMTA2LTIuMTAxIDQuMzQtNC4zMTkgNi41NTctNi41NTIuNzg2LS43OTEuODY3LTEuNjYyLjA0OS0yLjQ3My00LjQ4My00LjQ0LTguOTU0LTguODktMTMuNTItMTMuMjQ2LS4zOTktLjM4MS0xLjc3LS40MjYtMi4xNDYtLjA2Ny0zLjg3OCAzLjctNy42NDQgNy41MTYtMTEuNDUgMTEuMzEgMS44NzIgMS4xNzggMi43OSAxLjEwMiA0LjI5Ny0uMzYgMS4xMTItMS4wNzkgMi4xMDMtMi4zMTYgMy4zNDgtMy4yMDguNTIyLS4zNzUgMS44NDgtLjM0NyAyLjI4Ni4wNTYuNDQuNDA1LjM2NiAxLjUyLjI2IDIuMjktLjA2My40NTEtLjYyOC44MzQtMS4wODYgMS4zOTJsMTEuNDA1IDEwLjg1OHoiIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyI+PC9wYXRoPjwvZz48L3N2Zz4="
                ></image>
              </view>
            </view>
            <image
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTcuNzQgMi4yNmEuODkuODkgMCAwMS4wNzQgMS4xNzRsLS4wNzQuMDgzTDExLjI1NyAxMGw2LjQ4MyA2LjQ4M2EuODg5Ljg4OSAwIDAxLTEuMTc0IDEuMzNsLS4wODMtLjA3M0wxMCAxMS4yNTcgMy41MTcgMTcuNzRhLjg4OS44ODkgMCAwMS0xLjMzLTEuMTc0bC4wNzMtLjA4M0w4Ljc0MyAxMCAyLjI2IDMuNTE3YS44ODkuODg5IDAgMDExLjE3NC0xLjMzbC4wODMuMDczTDEwIDguNzQzbDYuNDgzLTYuNDgzYS44ODkuODg5IDAgMDExLjI1NyAweiIgZmlsbD0iIzMzMyIgZmlsbC1ydWxlPSJldmVub2RkIj48L3BhdGg+PC9zdmc+"
              mode="widthFix"
              class="close-icon"
            ></image>
          </view>
        </transition>
      </view>
    </uni-popup>
    <common-popup :duration="500" :show.sync="shareShow" title="欢迎加入">
      <view class="modal-menu">
        <view
          v-for="(item, index) in modalList"
          :key="index"
          @click="handleActive(index)"
          :class="['menu-view fz14', modalActive == index ? 'menu-active' : '']"
        >
          {{ item }}
        </view>
      </view>
      <view class="share-content-code">
        <image
          class="logo"
          mode="widthFix"
          src="https://fe-source.czcbnnm.com/frontend/prod/fe-images/vd001/logo/primary_logo.png"
        ></image>
        <view class="content-code">
          <image
            class="frame-icon"
            mode="widthFix"
            src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/card.951da316cda7f667a35d.png"
          ></image>
          <image class="code-icon" mode="widthFix" :src="inviteCode"></image>
        </view>
        <view class="title fz10">即时查看比分，投注便捷有效率。</view>
        <image
          class="effect-cion"
          mode="widthFix"
          src="https://fe-source.czcbnnm.com/frontend/prod/fe-ima…/vd001/earnMoney/shareImage/advantage/zh_CN/1.png"
        ></image>
        <view class="footer">
          <image class="footer-icon" mode="widthFix" src=""></image>
          <view class="fz10 text">tex*****</view>
        </view>
      </view>
      <view class="footer-menu">
        <view
          :class="['menu-list']"
          v-for="item in footerMenu"
          :key="item.id"
          @click="handleFooterActive(item)"
        >
          <view :class="['body', footerActive.id == item.id ? 'menu-acitve' : '']">
            <image :src="item.img" mode="widthFix" class="menu-icon"></image>
            <image
              class="select-icon"
              :src="
                footerActive.id == item.id
                  ? '../../../../static/img/checkbox/select.png'
                  : '../../../../static/img/checkbox/not_select.png'
              "
            ></image>
          </view>
          <view class="title fz13">{{ item.title }}</view>
        </view>
      </view>
      <view class="popup-btn">
        <image
          mode="widthFix"
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyOCAyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0iY3Vyc29yLXBvaW50ZXIiPjxwYXRoIGQ9Ik02LjY1MiAyOGgxNC42OTZjMS4yOCAwIDIuMjQzLS4zMTUgMi44ODYtLjk0Ni42NDQtLjYzMS45NjYtMS41NjQuOTY2LTIuOFYxMS41NjljMC0xLjIzNi0uMzIyLTIuMTY4LS45NjYtMi43OTUtLjY0My0uNjI4LTEuNjA1LS45NDItMi44ODYtLjk0MmgtMy42MTVWOS41NWgzLjU3NWMuNjggMCAxLjIwNy4xNzggMS41OC41MzQuMzczLjM1Ni41Ni44OC41NiAxLjU3MnYxMi41MWMwIC43LS4xODcgMS4yMjUtLjU2IDEuNTc4LS4zNzMuMzUyLS45LjUyOC0xLjU4LjUyOEg2LjY5MmMtLjY5MyAwLTEuMjIzLS4xNzYtMS41OS0uNTI4LS4zNjYtLjM1My0uNTUtLjg3OS0uNTUtMS41Nzh2LTEyLjUxYzAtLjY5Mi4xODQtMS4yMTYuNTUtMS41NzIuMzY3LS4zNTYuODk3LS41MzQgMS41OS0uNTM0aDMuNTg1VjcuODMySDYuNjUyYy0xLjI3NCAwLTIuMjM1LjMxMi0yLjg4Mi45MzctLjY0Ny42MjQtLjk3IDEuNTU4LS45NyAyLjh2MTIuNjg1YzAgMS4yNDIuMzIzIDIuMTc3Ljk3IDIuODA1LjY0Ny42MjcgMS42MDguOTQxIDIuODgyLjk0MXpNMTQgMTguMjk1YS44NTUuODU1IDAgMCAwIC42MTQtLjI0OC43ODcuNzg3IDAgMCAwIC4yNTctLjU4N1Y0LjIxMmwtLjA2OS0xLjg0NCAxLjA0IDEuMDU4IDIuMDggMi4xMzVhLjc2OS43NjkgMCAwIDAgLjU5NC4yNjIuODExLjgxMSAwIDAgMCAuNTctLjIxMy43MDUuNzA1IDAgMCAwIC4yMzItLjU0NGMwLS4xMS0uMDIzLS4yMS0uMDctLjNhMS4xMzkgMS4xMzkgMCAwIDAtLjE4OC0uMjYzTDE0LjYzNC4yODFhMS4xNDQgMS4xNDQgMCAwIDAtLjMxNy0uMjE4QS44MDIuODAyIDAgMCAwIDE0IDBhLjgwMi44MDIgMCAwIDAtLjMxNy4wNjMgMS4xNDQgMS4xNDQgMCAwIDAtLjMxNy4yMThMOC45NCA0LjUwM2EuOTI1LjkyNSAwIDAgMC0uMTkzLjI2Mi42OTQuNjk0IDAgMCAwLS4wNjUuMzAxYzAgLjIyLjA3NC40MDEuMjIzLjU0NGEuNzc2Ljc3NiAwIDAgMCAuNTYuMjEzLjc4Ljc4IDAgMCAwIC42MDQtLjI2MmwyLjA5LTIuMTM1IDEuMDM5LTEuMDU4LS4wNyAxLjg0NFYxNy40NmMwIC4yMjYuMDg2LjQyMi4yNTguNTg3YS44NTUuODU1IDAgMCAwIC42MTQuMjQ4eiIgZmlsbD0iIzBBODRGRiIgZmlsbC1ydWxlPSJub256ZXJvIi8+PC9zdmc+"
          class="share-btn"
        ></image>
        <common-button class="btn">下载至相册</common-button>
      </view>
    </common-popup>
    <common-modal
      type="success"
      :title="copyModal.title == '复制链接' ? '复制成功' : copyModal.title"
      :show.sync="modalShow"
    >
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="modalShow = false"> 确定 </common-button>
        </view>
      </template>
      <template v-slot:body>
        <view :class="['modal-body fz16', copyModal.title != '复制链接' ? 'modal-title' : '']">
          <view v-if="copyModal.title == '复制链接'">复制链接成功</view>
          <view v-if="copyModal.title !== '复制链接'">链接已成功复制</view>
          <view v-if="copyModal.title !== '复制链接'">可以贴在对话框分享</view>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import {
  requestCode,
  requestCommissionConfig,
  requestMemberCommission,
} from "../../../../api/user";
export default {
  data() {
    return {
      menuList: [
        {
          id: 0,
          title: "复制链接",
          img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0iI0ZGNzgzQiIgY3g9IjI1IiBjeT0iMjUiIHI9IjI1Ii8+PHBhdGggZD0iTTI2Ljg4NyAyOS43OGEuMzA5LjMwOSAwIDAgMC0uNDA2IDBsLTMuNTQ1IDMuNjM3Yy0xLjcyMiAxLjcxOC00LjU1OCAxLjkyLTYuNDgzIDAtMS45MjQtMS45Mi0xLjcyMi00Ljc0OCAwLTYuNDY2bDMuNjQ3LTMuNjM3YS4zMDcuMzA3IDAgMCAwIDAtLjQwNGwtMS4yMTYtMS4yMTNhLjMwOS4zMDkgMCAwIDAtLjQwNSAwbC0zLjY0NyAzLjczOWMtMi42MzMgMi42MjYtMi42MzMgNi45NyAwIDkuNjk5IDIuNjM0IDIuNzI4IDYuOTkgMi42MjYgOS43MjUgMGwzLjY0Ni0zLjYzN2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMzE2LTEuMzEzem04LjIwNS0xNC45NTNjLTIuNjM0LTIuNjI3LTYuOTktMi42MjctOS43MjUgMGwtMy42NDYgMy42MzdhLjMwNy4zMDcgMCAwIDAgMCAuNDA1bDEuMjE1IDEuMjEyYS4zMDkuMzA5IDAgMCAwIC40MDUgMGwzLjY0Ny0zLjYzN2MxLjcyMi0xLjcxOCA0LjU1OC0xLjkyIDYuNDgzIDAgMS45MjUgMS45MiAxLjcyMiA0Ljc0OCAwIDYuNDY2bC0zLjY0NyAzLjYzN2EuMzA3LjMwNyAwIDAgMCAwIC40MDRsMS4yMTYgMS4yMTJhLjMwOS4zMDkgMCAwIDAgLjQwNSAwbDMuNjQ3LTMuNjM3YzIuNzM1LTIuNzI4IDIuNzM1LTcuMDcyIDAtOS42OTl6bS02Ljk5IDUuNjU4YS4zMDkuMzA5IDAgMCAwLS40MDUgMGwtNy4xOTIgNy4xNzNhLjMwNy4zMDcgMCAwIDAgMCAuNDA0bDEuMjE2IDEuMjEzYS4zMDkuMzA5IDAgMCAwIC40MDUgMGw3LjE5Mi03LjE3M2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMjE2LTEuMjEyeiIgZmlsbD0iI0ZGRiIvPjwvZz48L3N2Zz4=",
        },
        {
          id: 1,
          title: "面对面扫码",
          img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0iI0ZGNzgzQiIgY3g9IjI1IiBjeT0iMjUiIHI9IjI1Ii8+PHBhdGggZD0iTTI2Ljg4NyAyOS43OGEuMzA5LjMwOSAwIDAgMC0uNDA2IDBsLTMuNTQ1IDMuNjM3Yy0xLjcyMiAxLjcxOC00LjU1OCAxLjkyLTYuNDgzIDAtMS45MjQtMS45Mi0xLjcyMi00Ljc0OCAwLTYuNDY2bDMuNjQ3LTMuNjM3YS4zMDcuMzA3IDAgMCAwIDAtLjQwNGwtMS4yMTYtMS4yMTNhLjMwOS4zMDkgMCAwIDAtLjQwNSAwbC0zLjY0NyAzLjczOWMtMi42MzMgMi42MjYtMi42MzMgNi45NyAwIDkuNjk5IDIuNjM0IDIuNzI4IDYuOTkgMi42MjYgOS43MjUgMGwzLjY0Ni0zLjYzN2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMzE2LTEuMzEzem04LjIwNS0xNC45NTNjLTIuNjM0LTIuNjI3LTYuOTktMi42MjctOS43MjUgMGwtMy42NDYgMy42MzdhLjMwNy4zMDcgMCAwIDAgMCAuNDA1bDEuMjE1IDEuMjEyYS4zMDkuMzA5IDAgMCAwIC40MDUgMGwzLjY0Ny0zLjYzN2MxLjcyMi0xLjcxOCA0LjU1OC0xLjkyIDYuNDgzIDAgMS45MjUgMS45MiAxLjcyMiA0Ljc0OCAwIDYuNDY2bC0zLjY0NyAzLjYzN2EuMzA3LjMwNyAwIDAgMCAwIC40MDRsMS4yMTYgMS4yMTJhLjMwOS4zMDkgMCAwIDAgLjQwNSAwbDMuNjQ3LTMuNjM3YzIuNzM1LTIuNzI4IDIuNzM1LTcuMDcyIDAtOS42OTl6bS02Ljk5IDUuNjU4YS4zMDkuMzA5IDAgMCAwLS40MDUgMGwtNy4xOTIgNy4xNzNhLjMwNy4zMDcgMCAwIDAgMCAuNDA0bDEuMjE2IDEuMjEzYS4zMDkuMzA5IDAgMCAwIC40MDUgMGw3LjE5Mi03LjE3M2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMjE2LTEuMjEyeiIgZmlsbD0iI0ZGRiIvPjwvZz48L3N2Zz4=",
        },
        {
          id: 2,
          title: "WhatsApp分享",
          img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0iI0ZGNzgzQiIgY3g9IjI1IiBjeT0iMjUiIHI9IjI1Ii8+PHBhdGggZD0iTTI2Ljg4NyAyOS43OGEuMzA5LjMwOSAwIDAgMC0uNDA2IDBsLTMuNTQ1IDMuNjM3Yy0xLjcyMiAxLjcxOC00LjU1OCAxLjkyLTYuNDgzIDAtMS45MjQtMS45Mi0xLjcyMi00Ljc0OCAwLTYuNDY2bDMuNjQ3LTMuNjM3YS4zMDcuMzA3IDAgMCAwIDAtLjQwNGwtMS4yMTYtMS4yMTNhLjMwOS4zMDkgMCAwIDAtLjQwNSAwbC0zLjY0NyAzLjczOWMtMi42MzMgMi42MjYtMi42MzMgNi45NyAwIDkuNjk5IDIuNjM0IDIuNzI4IDYuOTkgMi42MjYgOS43MjUgMGwzLjY0Ni0zLjYzN2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMzE2LTEuMzEzem04LjIwNS0xNC45NTNjLTIuNjM0LTIuNjI3LTYuOTktMi42MjctOS43MjUgMGwtMy42NDYgMy42MzdhLjMwNy4zMDcgMCAwIDAgMCAuNDA1bDEuMjE1IDEuMjEyYS4zMDkuMzA5IDAgMCAwIC40MDUgMGwzLjY0Ny0zLjYzN2MxLjcyMi0xLjcxOCA0LjU1OC0xLjkyIDYuNDgzIDAgMS45MjUgMS45MiAxLjcyMiA0Ljc0OCAwIDYuNDY2bC0zLjY0NyAzLjYzN2EuMzA3LjMwNyAwIDAgMCAwIC40MDRsMS4yMTYgMS4yMTJhLjMwOS4zMDkgMCAwIDAgLjQwNSAwbDMuNjQ3LTMuNjM3YzIuNzM1LTIuNzI4IDIuNzM1LTcuMDcyIDAtOS42OTl6bS02Ljk5IDUuNjU4YS4zMDkuMzA5IDAgMCAwLS40MDUgMGwtNy4xOTIgNy4xNzNhLjMwNy4zMDcgMCAwIDAgMCAuNDA0bDEuMjE2IDEuMjEzYS4zMDkuMzA5IDAgMCAwIC40MDUgMGw3LjE5Mi03LjE3M2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMjE2LTEuMjEyeiIgZmlsbD0iI0ZGRiIvPjwvZz48L3N2Zz4=",
        },
        {
          id: 3,
          title: "Facebook分享",
          img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0iI0ZGNzgzQiIgY3g9IjI1IiBjeT0iMjUiIHI9IjI1Ii8+PHBhdGggZD0iTTI2Ljg4NyAyOS43OGEuMzA5LjMwOSAwIDAgMC0uNDA2IDBsLTMuNTQ1IDMuNjM3Yy0xLjcyMiAxLjcxOC00LjU1OCAxLjkyLTYuNDgzIDAtMS45MjQtMS45Mi0xLjcyMi00Ljc0OCAwLTYuNDY2bDMuNjQ3LTMuNjM3YS4zMDcuMzA3IDAgMCAwIDAtLjQwNGwtMS4yMTYtMS4yMTNhLjMwOS4zMDkgMCAwIDAtLjQwNSAwbC0zLjY0NyAzLjczOWMtMi42MzMgMi42MjYtMi42MzMgNi45NyAwIDkuNjk5IDIuNjM0IDIuNzI4IDYuOTkgMi42MjYgOS43MjUgMGwzLjY0Ni0zLjYzN2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMzE2LTEuMzEzem04LjIwNS0xNC45NTNjLTIuNjM0LTIuNjI3LTYuOTktMi42MjctOS43MjUgMGwtMy42NDYgMy42MzdhLjMwNy4zMDcgMCAwIDAgMCAuNDA1bDEuMjE1IDEuMjEyYS4zMDkuMzA5IDAgMCAwIC40MDUgMGwzLjY0Ny0zLjYzN2MxLjcyMi0xLjcxOCA0LjU1OC0xLjkyIDYuNDgzIDAgMS45MjUgMS45MiAxLjcyMiA0Ljc0OCAwIDYuNDY2bC0zLjY0NyAzLjYzN2EuMzA3LjMwNyAwIDAgMCAwIC40MDRsMS4yMTYgMS4yMTJhLjMwOS4zMDkgMCAwIDAgLjQwNSAwbDMuNjQ3LTMuNjM3YzIuNzM1LTIuNzI4IDIuNzM1LTcuMDcyIDAtOS42OTl6bS02Ljk5IDUuNjU4YS4zMDkuMzA5IDAgMCAwLS40MDUgMGwtNy4xOTIgNy4xNzNhLjMwNy4zMDcgMCAwIDAgMCAuNDA0bDEuMjE2IDEuMjEzYS4zMDkuMzA5IDAgMCAwIC40MDUgMGw3LjE5Mi03LjE3M2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMjE2LTEuMjEyeiIgZmlsbD0iI0ZGRiIvPjwvZz48L3N2Zz4=",
        },
        {
          id: 4,
          title: "Zalo分享",
          img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0iI0ZGNzgzQiIgY3g9IjI1IiBjeT0iMjUiIHI9IjI1Ii8+PHBhdGggZD0iTTI2Ljg4NyAyOS43OGEuMzA5LjMwOSAwIDAgMC0uNDA2IDBsLTMuNTQ1IDMuNjM3Yy0xLjcyMiAxLjcxOC00LjU1OCAxLjkyLTYuNDgzIDAtMS45MjQtMS45Mi0xLjcyMi00Ljc0OCAwLTYuNDY2bDMuNjQ3LTMuNjM3YS4zMDcuMzA3IDAgMCAwIDAtLjQwNGwtMS4yMTYtMS4yMTNhLjMwOS4zMDkgMCAwIDAtLjQwNSAwbC0zLjY0NyAzLjczOWMtMi42MzMgMi42MjYtMi42MzMgNi45NyAwIDkuNjk5IDIuNjM0IDIuNzI4IDYuOTkgMi42MjYgOS43MjUgMGwzLjY0Ni0zLjYzN2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMzE2LTEuMzEzem04LjIwNS0xNC45NTNjLTIuNjM0LTIuNjI3LTYuOTktMi42MjctOS43MjUgMGwtMy42NDYgMy42MzdhLjMwNy4zMDcgMCAwIDAgMCAuNDA1bDEuMjE1IDEuMjEyYS4zMDkuMzA5IDAgMCAwIC40MDUgMGwzLjY0Ny0zLjYzN2MxLjcyMi0xLjcxOCA0LjU1OC0xLjkyIDYuNDgzIDAgMS45MjUgMS45MiAxLjcyMiA0Ljc0OCAwIDYuNDY2bC0zLjY0NyAzLjYzN2EuMzA3LjMwNyAwIDAgMCAwIC40MDRsMS4yMTYgMS4yMTJhLjMwOS4zMDkgMCAwIDAgLjQwNSAwbDMuNjQ3LTMuNjM3YzIuNzM1LTIuNzI4IDIuNzM1LTcuMDcyIDAtOS42OTl6bS02Ljk5IDUuNjU4YS4zMDkuMzA5IDAgMCAwLS40MDUgMGwtNy4xOTIgNy4xNzNhLjMwNy4zMDcgMCAwIDAgMCAuNDA0bDEuMjE2IDEuMjEzYS4zMDkuMzA5IDAgMCAwIC40MDUgMGw3LjE5Mi03LjE3M2EuMzA3LjMwNyAwIDAgMCAwLS40MDVsLTEuMjE2LTEuMjEyeiIgZmlsbD0iI0ZGRiIvPjwvZz48L3N2Zz4=",
        },
      ],
      commissionList: [],
      modalList: ["8Xbet优势", "8Xbet实力", "8Xbet娱乐"],
      footerMenu: [
        {
          id: 0,
          img: "https://fe-source.czcbnnm.com/frontend/prod/fe-ima…/vd001/earnMoney/shareImage/advantage/zh_CN/1.png",
          title: "比分网",
          content: "即时查看比分，投注便捷有效率。",
        },
        {
          id: 1,
          img: "https://fe-source.czcbnnm.com/frontend/prod/fe-ima…/vd001/earnMoney/shareImage/advantage/zh_CN/1.png",
          title: "秒到账",
          content: "秒速到账，安心有效率。",
        },
        {
          id: 2,
          img: "https://fe-source.czcbnnm.com/frontend/prod/fe-ima…/vd001/earnMoney/shareImage/advantage/zh_CN/1.png",
          title: "提前结算",
          content: "即时提前结算，随心所欲把握最佳机会。",
        },
        {
          id: 3,
          img: "https://fe-source.czcbnnm.com/frontend/prod/fe-ima…/vd001/earnMoney/shareImage/advantage/zh_CN/1.png",
          title: "多币别系统",
          content: "支援各种货币，免转换立即投。",
        },
      ],
      modalActive: "",
      footerActive: "",
      copyModal: "",
      modalShow: false,
      description: "",
      shareShow: false,
      commissionLevel1: 0,
      commissionLevel2: 0,
      MemberLevel1: 0,
      MemberLevel2: 0,
      isLoading: true,
      inviteCode: "",
      defaultCurrency: "",
    };
  },
  onShow() {
    this.handleMemberCommission();
    this.handleCommissionList();
    const { currency } = this.userInfo;
    this.defaultCurrency = currency;
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
  },
  methods: {
    handleMemberCommission() {
      requestMemberCommission().then((res) => {
        const { code } = res;
        if (code != 200) return;
        const {
          data: {
            commission: { level1, level2 },
            member,
          },
        } = res;
        this.commissionLevel1 = level1.monthTotal;
        this.commissionLevel2 = level2.monthTotal;
        this.MemberLevel1 = member.level1.cumulateTotal;
        this.MemberLevel1 = member.level2.cumulateTotal;
      });
    },
    handleCode() {
      requestCode().then((res) => {
        const { code } = res;
        if (code != 200) return;
        const {
          data: { description, inviteCode },
        } = res;
        this.inviteCode = inviteCode;
      });
    },
    handleCommissionList() {
      const { currency, language } = this.userInfo;
      requestCommissionConfig({ currency, language }).then((res) => {
        this.isLoading = false;
        const { code } = res;
        if (code != 200) return;
        const {
          data: { commission, description },
        } = res;
        this.description = description;
        this.commissionList = commission;
      });
    },

    handleFooterActive(payload) {
      this.footerActive = payload;
    },
    handleActive(payload) {
      this.modalActive = payload;
    },
    handleShareModal(params) {
      if (params.title == "面对面扫码") {
        this.shareShow = true;
        this.handleCode();
      } else {
        this.copyModal = params;
        this.modalShow = true;
        uni.setClipboardData({
          data: params,
        });
      }
    },
    handleShow(payload) {
      payload ? this.$refs.popup.open() : this.$refs.popup.close();
    },
    changeShow() {},
    handleMemberList() {
      this.$commonUrlParams({
        url: "/pages/tabbar/tabbar-5/share/memberList/memberList",
        type: true,
      });
    },
    handleCommission() {
      this.$commonUrlParams({
        url: "/pages/tabbar/tabbar-5/share/commissionDetail/commissionDetail",
        type: true,
      });
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  .share {
    background: $uni-bg-color;
    margin-top: 20upx;
    .share-header {
      width: 100%;
      overflow-x: auto;
      padding: 40upx 18upx;
      display: flex;
      box-sizing: border-box;
      .header-menu {
        min-width: 146upx;
        min-height: 146upx;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border-radius: 20upx;
        &:not(:first-of-type) {
          margin-left: 30upx;
        }
        .icon {
          width: 100upx;
          height: 100upx;
          margin-bottom: 8upx;
        }
        .title {
          display: flex;
          justify-content: center;
          text-align: center;
          align-items: center;
          color: #3a3a3a;
          flex: 1;
        }
      }
    }
    .share-content {
      .share-info {
        margin-bottom: 24upx;
        .info-content {
          box-shadow: 4upx 4upx 12upx 0 rgba(0, 0, 0, 0.1);
          .member,
          .commission {
            .memberList {
              height: 90upx;
              display: flex;
              justify-content: space-between;
              align-items: center;
              box-sizing: border-box;
              padding: 20upx 30upx;
              border: 2upx solid $uni-border-color-grey;
              font-weight: 600;
              .right-icon {
                width: 40upx;
                height: 40upx;
              }
            }
            .member-count {
              align-items: center;
              display: flex;
              flex-direction: row;
              justify-content: space-between;
              padding: 50upx 0;
              view {
                align-items: center;
                border-right: 2upx solid #ddd;
                display: flex;
                flex: 1 1;
                flex-direction: column;
                & :first-child {
                  color: $uni-text-color-grey;
                }
                & :last-child {
                  color: $uni-text-color-title;
                  font-weight: 600;
                  margin-top: 30upx;
                }
              }
            }
          }
          .commission {
            .commission-title {
              color: $uni-text-color-mark;
            }
            .commission-content {
              width: 100%;
              height: 340upx;
              box-sizing: border-box;
              padding: 40upx 50upx;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              align-items: center;
              > view {
                width: 100%;
                box-sizing: border-box;
                padding: 0 30upx;
                border: 2upx solid #eeeeee;
                display: flex;
                flex-direction: column;
                height: 112upx;
                border-radius: 24upx;
                color: $uni-text-color;
                align-items: flex-start;

                & :first-child {
                  font-size: 20upx;
                  color: $uni-text-color-mark;
                  padding-top: 10upx;
                  --tw-scale-x: 0.8333;
                  --tw-scale-y: 0.8333;
                  --tw-translate-x: 0;
                  --tw-translate-y: 0;
                  --tw-rotate: 0;
                  --tw-skew-x: 0;
                  --tw-skew-y: 0;
                  transform: translate(var(--tw-translate-x), var(--tw-translate-y))
                    rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y))
                    scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
                }
                & :last-child {
                  height: 70upx;
                  box-sizing: border-box;
                  display: flex;
                  align-items: center;
                  font-weight: 600;
                  padding-bottom: 26upx;
                }
              }
            }
          }
        }
        .btn {
          width: 100%;
          max-width: 325px;
          margin: 40upx auto;
        }
      }
    }
    .share-footer {
      margin: 40upx 30upx 00upx 30upx;
      .tips {
        font-weight: 600;
        margin-bottom: 40upx;
      }
      .commission-soon {
        width: 100%;
        margin-bottom: 40upx;
        .soon-head,
        .soon-body {
          border-bottom: 0.5px solid #ddd;
          color: $uni-text-color-title;
          display: flex;
          align-items: center;
          padding: 20upx 0 40upx;
          view {
            flex: 33%;
            align-items: center;
            display: flex;
            justify-content: center;
            text-align: center;
            word-break: break-word;
          }
        }
        .soon-body {
          color: inherit;
          border: none;
        }
      }
      .remark {
        letter-spacing: 0;
        white-space: pre-wrap;
        word-break: break-word;
      }
    }
  }
  .uni-popup {
    z-index: 1000;
  }
  .popup-wrap {
    width: 100%;
    min-height: initial;
    display: flex;
    justify-content: flex-end;
    flex-direction: column;
    position: relative;
    .content {
      background-image: url("https://vd001-universe-portal-wap.czcbnnm.com/static/media/sharemoney_bg.52e3224c4438c0c6aaee.png");
      background-size: 100%;
      border-radius: 10px;
      overflow: auto;
      border-bottom-right-radius: 0;
      border-bottom-left-radius: 0;
      .header {
        align-items: center;
        color: rgb(75, 158, 234);
        display: flex;
        flex-direction: row;
        font-weight: 600;
        justify-content: center;
        margin: 60upx 0 80upx;
      }
      .title {
        margin: 0 80upx 70upx;
        padding-top: 14upx;
        .section {
          display: flex;
          align-items: center;
          display: flex;
          margin-bottom: 80upx;
          &:nth-of-type(2) {
            margin-right: 0;
            .section-icon {
              margin-right: 24upx;
            }
          }
          .section-left {
            width: 400upx;
            margin-right: 24upx;

            .tips {
              display: flex;
              align-items: center;
              margin-bottom: 12upx;
              span {
                font-weight: 600;
                margin-right: 5px;
              }
              .tips-icon {
                width: 48upx;
                height: 48upx;
              }
            }
            .subTitle {
              color: $uni-text-color;
              font-weight: 500;
            }
          }
          .section-icon {
            width: 190upx;
            height: 200upx;
          }
        }
      }
      .close-icon {
        cursor: pointer;
        position: absolute;
        right: 30upx;
        top: 30upx;
        width: 40upx;
        height: 40upx;
      }
    }
  }
  .modal-menu {
    width: 100%;
    display: flex;
    justify-content: space-between;
    padding: 0 30upx;
    box-sizing: border-box;
    align-items: center;
    white-space: nowrap;
    overflow-x: scroll;
    .menu-view {
      width: 180upx;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 64upx;
      border-radius: 32upx;
      border: 2upx solid #e5e7eb;
      color: $uni-text-color-title;
    }
    .menu-active {
      color: $uni-text-color-inverse;
      background: $uni-color-primary;
    }
  }
  .share-content-code {
    width: 100%;
    max-width: 200px;
    box-sizing: border-box;
    padding: 16upx 0;
    margin: 56upx auto;
    box-shadow: 4upx 4upx 12upx 0 rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    .logo {
      width: 140upx;
      height: 32upx;
    }
    .content-code {
      margin-top: 8upx;
      position: relative;
      .frame-icon {
        width: 274upx;
        height: 300upx;
      }
      .code-icon {
        height: 150upx;
        width: 150upx;
        position: absolute;
        bottom: 10%;
        left: 23%;
      }
    }
    .title {
      margin-top: 16upx;
      font-size: 20upx;
      --tw-scale-x: 0.8333;
      --tw-scale-y: 0.8333;
      --tw-translate-x: 0;
      --tw-translate-y: 0;
      --tw-rotate: 0;
      --tw-skew-x: 0;
      --tw-skew-y: 0;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate))
        skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x))
        scaleY(var(--tw-scale-y));
      width: 100%;
      text-align: center;
      font-weight: 600;
      color: $uni-text-color;
    }
    .effect-cion {
      width: 100%;
      height: 200upx;
    }
    .footer {
      margin-top: 4upx;
      display: flex;
      flex-direction: column;
      align-items: center;
      color: $uni-text-color-title;
      .text {
        --tw-scale-x: 0.3;
        --tw-scale-y: 0.3;
        --tw-translate-x: 0;
        --tw-translate-y: 0;
        --tw-rotate: 0;
        --tw-skew-x: 0;
        --tw-skew-y: 0;
        transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate))
          skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x))
          scaleY(var(--tw-scale-y));
      }
      .footer-icon {
        width: 36upx;
        height: 36upx;
      }
    }
  }
  .footer-menu {
    width: 100%;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    padding: 0 32upx;
    .title {
      width: 100%;
      color: $uni-text-color-title;
      margin-top: 16upx;
    }
    .menu-list {
      width: 155upx;
      height: 200upx;
      text-align: center;
      &:not(:nth-of-type(1)) {
        margin-left: 16upx;
      }
      .body {
        width: 155upx;
        height: 155upx;
        box-sizing: border-box;
        padding: 8upx;
        border-radius: 8upx;
        box-shadow: rgba(0, 0, 0, 0.1) 0px 4upx 8upx 0px;
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
        .menu-icon {
          width: 100%;
          height: 80upx;
        }
        .select-icon {
          width: 40upx;
          height: 40upx;
          position: absolute;
          right: 4upx;
          top: 4upx;
        }
      }
    }
    .menu-acitve {
      border: 2upx solid $uni-color-primary;
    }
  }
  .popup-btn {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    padding-right: 26upx;
    padding-left: 36upx;
    margin: 40upx 0;
    .share-btn {
      width: 50upx;
      height: 56upx;
    }
    .btn {
      width: 634upx;
      margin: 0;
    }
  }
  .modal-body {
    color: $uni-text-color-mark;
    width: 100%;
    box-sizing: border-box;
    padding: 0 20upx;
    text-align: center;
  }
  .modal-title {
    height: 90upx;
    display: flex;
    justify-content: space-around;
    flex-direction: column;
  }
}
</style>
