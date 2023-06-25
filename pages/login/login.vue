<template>
  <view class="page-wrap">
    <image mode="widthFix" class="logo" src="../../static/img/login/logo_zh_CN.png" />
    <view class="placeholder-space" :class="{ hide: isShow }"></view>
    <view class="login-wrapper">
      <view class="ppds" :style="isShow ? 'opacity:0' : 1">
        <view class="fz13">品牌大使</view>
        <view class="fz20">泰迪·谢林厄姆</view>
      </view>
      <view class="login-container" :class="{ pick: isShow }">
        <template>
          <view v-show="!isShow">
            <common-button @click="onLogin('login')">{{ $t("login.login") }}</common-button>
            <common-button type="info" @click="onLogin('register')">{{
              $t("login.register")
            }}</common-button>
            <view class="other-box">
              <custom-divider title="使用其他方式登录"></custom-divider>
              <view class="row-center-center">
                <image
                  class="phone-logo"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTQuOTUyIC03LjQ1Mykgc2NhbGUoMS40OTk3MSkiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMjUiIHI9IjIwIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSIyNSIgcj0iMjAiIGZpbGw9IiM0NGI2MWUiLz48L2c+PHBhdGggZD0iTTM0LjUzOCAxNS4wNDJIMjcuMDRjLTQuMTQgMC03LjQ5OSAzLjUyNi03LjQ5OSA3Ljg3NHYxNS43NDdjMCA0LjM0NyAzLjM1OCA3Ljg3MyA3LjQ5OSA3Ljg3M2g3LjQ5OGM0LjE0MSAwIDcuNDk5LTMuNTI2IDcuNDk5LTcuODczVjIyLjkxNmMwLTQuMzQ4LTMuMzU4LTcuODc0LTcuNDk5LTcuODc0ek0zMC43OSA0NC42MjhjLTEuMDY2IDAtMS45MzMtLjkwOC0xLjkzMy0yLjAyOSAwLTEuMTIuODY3LTIuMDI5IDEuOTMzLTIuMDI5IDEuMDY4IDAgMS45MzMuOTEgMS45MzMgMi4wMyAwIDEuMTItLjg2NSAyLjAyOC0xLjkzMyAyLjAyOHptNi43NDktNy41NEgyNC4wNFYyMy4yMzFjMC0xLjkxMSAxLjUxNC0zLjQ2NSAzLjM3NS0zLjQ2NWg2Ljc0OWMxLjg2IDAgMy4zNzQgMS41NTQgMy4zNzQgMy40NjV2MTMuODU3eiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg=="
                ></image>
              </view>
            </view>
            <view class="other-btn-group" @click="handleVisit()">
              <view class="com-box">
                <image
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0ibXItWzEwcHhdIiBmaWxsPSIjOTk5Ij48cGF0aCBkPSJNMTIuNzU0IDIuNDY2Yy4xMzguMDQ3LjI3NC4xLjQxLjE1NGwuMDU1LjAyMmEuNS41IDAgMCAxIC4zMTMuNjYyLjU1Mi41NTIgMCAwIDEtLjcuMjk0bC0uMzE4LS4xMDdjLS4yNC0uMDgyLS40NjktLjE2LS43LS4yMjVhNi4zMzUgNi4zMzUgMCAwIDAtMS43MDgtLjIxMmMtLjE2MiAwLS4zMjQgMC0uNDg2LjAxM2E2Ljc4NCA2Ljc4NCAwIDAgMC0yLjc0LjcyMyA2Ljk2MiA2Ljk2MiAwIDAgMC0xLjc1NyAxLjI4MyA2LjQyNSA2LjQyNSAwIDAgMC0xLjM1IDEuOTIgNS45MyA1LjkzIDAgMCAwLS40MzggMS40MjUgNi4xNjcgNi4xNjcgMCAwIDAgMS40MjIgNS4yMTRjLjI3OC4zMTMuNTc5LjYwNC45Ljg3MiAxLjE2MS0uOCAyLjUxMy0xLjc1IDMuNzctMi43OGEzMS40NzcgMzEuNDc3IDAgMCAwIDMuNDg1LTMuMjc4IDM5LjQ0NSAzOS40NDUgMCAwIDAgMi43NjEtMy4zOTRjLjMwNy0uNDE2LjU1NS0uODcyLjczNS0xLjM1NS4wNTUtLjE3LjA3LS4zNDkuMDQxLS41MjRhLjI0LjI0IDAgMCAwLS4xMjctLjA4OGMtLjE4LS4wMS0uMzYuMDMtLjUyLjExMy0uMS4wNDktLjIuMDkzLS4zLjEzNWEuNTUxLjU1MSAwIDAgMS0uNzIzLS4yNS41MDYuNTA2IDAgMCAxIC4yODEtLjY5MmwuMTU0LS4wNjNjLjItLjA4NC40MTQtLjE3LjYzNS0uMjRhMS4zODcgMS4zODcgMCAwIDEgMS4yODIuMjQ2Yy4yMDQuMTcuMzQzLjQwNC4zOTQuNjY0LjA4My4zNzIuMDQuNzYtLjEyIDEuMTA2YTcuNSA3LjUgMCAwIDEtLjY5IDEuMzE4LjA4OC4wODggMCAwIDAtLjAxMi4wMjMgNy41ODMgNy41ODMgMCAwIDEgMS4yMDcgMy4wNzNjLjA3OC40NTYuMTAyLjkyLjA3MiAxLjM4M2E3LjU1IDcuNTUgMCAwIDEtNC4wNCA2LjIwOCA4LjUzOCA4LjUzOCAwIDAgMS0zLjg3Ljk4NmwuMDAyLjAwNGMtLjEgMC0uMjAzLS4wMDMtLjMwNS0uMDA3YTguNzQyIDguNzQyIDAgMCAxLTIuNDc2LS40ODUgOC4zNjMgOC4zNjMgMCAwIDEtMS42ODMtLjgyMiA5LjM1NiA5LjM1NiAwIDAgMS0xLjIyOC42MDggMi45NDggMi45NDggMCAwIDEtLjk3Mi4yMjloLS4wNmExLjQ4MyAxLjQ4MyAwIDAgMS0uODg2LS4yODEgMS4yMTIgMS4yMTIgMCAwIDEtLjQzOC0uNzMyIDEuMjc1IDEuMjc1IDAgMCAxIC4wNjgtLjc0Yy4yMy0uNjE3LjU1NS0xLjE5My45NjMtMS43MWEuMzI2LjMyNiAwIDAgMCAuMDItLjAyNy4xNjIuMTYyIDAgMCAwLS4wMDktLjAzIDcuMjg2IDcuMjg2IDAgMCAxLS42ODYtMS42NjggNi45NDQgNi45NDQgMCAwIDEtLjI1NS0yLjIxQTcuMzE4IDcuMzE4IDAgMCAxIDIuNyA2LjczOGE3LjQzNyA3LjQzNyAwIDAgMSAxLjk4Mi0yLjc0NiA4LjA1NiA4LjA1NiAwIDAgMSAzLjc5LTEuODNjLjM2OC0uMDcuNzQtLjExOSAxLjExMy0uMTQ2YTcuOSA3LjkgMCAwIDEgMy4xNy40NXptMy4yNzIgMy45MjhsLS40NzkuNmMtLjMuMzc3LS42Ljc1NC0uOTEzIDEuMTI2YTI5LjcxNSAyOS43MTUgMCAwIDEtMi4zNTkgMi41NCAzMi41MjkgMzIuNTI5IDAgMCAxLTIuNzQ0IDIuMzQ0IDc1Ljk5IDc1Ljk5IDAgMCAxLTEuNyAxLjI0OGwtLjguNTgzYy0uMTQyLjEwMy0uMjgyLjIwOC0uNDIyLjMxNXYuMDFhNi41OSA2LjU5IDAgMCAwIDEuOTkuNzQ0Yy40Ny4wOTUuOTQ3LjE0IDEuNDI2LjEzNy4xOTIgMCAuMzg3LS4wMDYuNi0uMDE4YTYuNTcgNi41NyAwIDAgMCAxLjUyMS0uMjggNi42NjYgNi42NjYgMCAwIDAgMi41MzctMS40MjggNi41MiA2LjUyIDAgMCAwIDEuNTgtMi4wNTUgNS45NzQgNS45NzQgMCAwIDAgLjYtMi43NTUgNS42MjIgNS42MjIgMCAwIDAtLjE0Mi0xLjM1IDUuODM0IDUuODM0IDAgMCAwLS42OTUtMS43NjF6TTMuNzEyIDE0LjA5bC0uMDguMTM2Yy0uMTEzLjE4Ni0uMjI1LjM3LS4zMjguNTZhMS4zNDMgMS4zNDMgMCAwIDAtLjIuNjU4Yy4wMjEuMDU1LjA2LjEwMi4xMTIuMTMyaC4wMzRsLjAwMS0uMDAyaC4xOGMuMTM4IDAgLjI3NC0uMDI2LjQtLjA3OC4yNzEtLjExNC41NDUtLjI0NC44MS0uMzdsLjAzOC0uMDE3aC4wMWwtLjA4OS0uMDg3Yy0uMi0uMTk1LS40LS4zOS0uNTg4LS41OWE3LjU2NyA3LjU2NyAwIDAgMS0uMy0uMzM2di0uMDA2em04LjQwNi0xLjAzYS4yNTEuMjUxIDAgMSAxIDAgLjUwMy4yNTEuMjUxIDAgMCAxIDAtLjUwMnptLTUuNjkxLTMuNjZsLjA3OC4wMDZjLjI0IDAgLjQzMi4xNjYuNDcyLjM4NmwuMDA3LjA4NWEuNDcxLjQ3MSAwIDAgMS0uNzIuNC40NTQuNDU0IDAgMCAxIC4xNjMtLjg3OHptMi4zNzYtNC41NTNhLjk5Ljk5IDAgMSAxIDAgMS45OC45OS45OSAwIDAgMSAwLTEuOTh6Ii8+PC9zdmc+"
                ></image>
                <view class="ml5">先去逛逛</view>
              </view>
              <view class="com-box">
                <image
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0ibXItWzEwcHhdIiBmaWxsPSIjOTk5Ij48cGF0aCBkPSJNMTQuMDUxIDMuNDYyYTcuNTg0IDcuNTg0IDAgMCAxIDMuMTA1IDUuOTIzIDYuMDggNi4wOCAwIDAgMS0uMzE3IDIuMzZjLTEuMiAzLjEwNy0uMDEgMy44NTkuODU5IDQuNDA2bC4wNTguMDM2YS41MjYuNTI2IDAgMCAxLS4yNzUuOTdjLS4zOTMuMDEtMS4xMTcuMDE4LTEuOTc3LjAyaC0uMjYxYy0xLjE2NCAwLTIuNTMtLjAwNy0zLjY2Ny0uMDEyaC0uNDQ5Yy0uNTczLS4wMDItMS4wMzktLjAwNi0xLjMyLS4wMDdoLS4yMjZhNy42MjQgNy42MjQgMCAwIDEtNy41NzYtNy4zMzFBNy41NDQgNy41NDQgMCAwIDEgMy45NzkgNC40N2EuNTI3LjUyNyAwIDEgMSAuNzc4LjcxIDYuNSA2LjUgMCAwIDAtMS43IDQuNjA5IDYuNTY3IDYuNTY3IDAgMCAwIDYuNTI0IDYuMzEyaC43NzljLjMzNi4wMDIuNzU0LjAwMyAxLjIyLjAwNyAxLjMyNC4wMDcgMy4xLjAxNSA0LjQxMy4wMS0uNjkyLS44MTYtMS4xMjgtMi4xOTItLjEzNy00Ljc1Ni4yMDUtLjYzLjI4OS0xLjI5Mi4yNDYtMS45NTNhNi41MzEgNi41MzEgMCAwIDAtOC4zNDItNi4xLjUyNi41MjYgMCAwIDEtLjI5My0xLjAxMSA3LjU4NCA3LjU4NCAwIDAgMSA2LjU4NCAxLjE2M3pNNi4yODMgOC45NTVhLjkzNy45MzcgMCAxIDEgMCAxLjg3NC45MzcuOTM3IDAgMCAxIDAtMS44NzR6bTMuMzg2IDBhLjkzNy45MzcgMCAxIDEgMCAxLjg3NC45MzcuOTM3IDAgMCAxIDAtMS44NzR6bTMuNDg4IDBhLjkzNy45MzcgMCAxIDEtLjkzNy45MzcuOTM4LjkzOCAwIDAgMSAuOTM3LS45Mzd6TTYuMjIyIDMuMDU5YS41MzEuNTMxIDAgMCAxIC4wMDMuOTM2Yy0uMDYuMDM2LS4xMTguMDcyLS4xNzUuMTA5YS41MjkuNTI5IDAgMCAxLS4yODQuMDg2LjUzMS41MzEgMCAwIDEtLjI4OC0uOTc3Yy4wNjYtLjA0NC4xMzMtLjA4Ni4yLS4xMjdhLjUzMS41MzEgMCAwIDEgLjU0NC0uMDI3eiIvPjwvc3ZnPg=="
                ></image>
                <view class="ml5">联系我们</view>
              </view>
            </view>
          </view>
        </template>
        <template>
          <view :class="flag == 'login' && isShow ? '' : 'hide'" class="login-form">
            <view class="back" @click="isShow = false">
              <image
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOS45NSAyLjI1NUw4LjY0MyAxIDAgMTBsOC42NDMgOSAxLjMwNy0xLjI1NkwyLjUxMyAxMHoiIGZpbGw9IiM2NjYiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg=="
              ></image>
              返回
            </view>
            <custom-input autofocus title="账户名" v-model="formData.username"></custom-input>
            <custom-input
              title="登录密码"
              eye
              v-model="formData.password"
              errorTip="再次输入密码-两次输入不一致"
            ></custom-input>
            <view class="forget">
              <view class="fz13 forgetInner">
                <view class="checkbox-group">
                  <image :key="checked" :src="checked ? checkedSrc : notCheckSrc"></image>
                  <view class="checkbox-wrap">
                    <checkbox @click="checked = !checked" v-model="checked" checked="true"
                  /></view>
                </view>
                记住账号</view
              >
              <view class="fz13">忘记密码</view>
            </view>
            <common-button
              :loading="isLoading"
              :disabled="!formData.username || !formData.password"
              @click="handleSubmitLogin()"
              >{{ $t("login.login") }}</common-button
            >
            <view class="other-box">
              <custom-divider title="使用其他方式登录"></custom-divider>
              <view class="row-center-center">
                <image
                  class="phone-logo"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTQuOTUyIC03LjQ1Mykgc2NhbGUoMS40OTk3MSkiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMjUiIHI9IjIwIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSIyNSIgcj0iMjAiIGZpbGw9IiM0NGI2MWUiLz48L2c+PHBhdGggZD0iTTM0LjUzOCAxNS4wNDJIMjcuMDRjLTQuMTQgMC03LjQ5OSAzLjUyNi03LjQ5OSA3Ljg3NHYxNS43NDdjMCA0LjM0NyAzLjM1OCA3Ljg3MyA3LjQ5OSA3Ljg3M2g3LjQ5OGM0LjE0MSAwIDcuNDk5LTMuNTI2IDcuNDk5LTcuODczVjIyLjkxNmMwLTQuMzQ4LTMuMzU4LTcuODc0LTcuNDk5LTcuODc0ek0zMC43OSA0NC42MjhjLTEuMDY2IDAtMS45MzMtLjkwOC0xLjkzMy0yLjAyOSAwLTEuMTIuODY3LTIuMDI5IDEuOTMzLTIuMDI5IDEuMDY4IDAgMS45MzMuOTEgMS45MzMgMi4wMyAwIDEuMTItLjg2NSAyLjAyOC0xLjkzMyAyLjAyOHptNi43NDktNy41NEgyNC4wNFYyMy4yMzFjMC0xLjkxMSAxLjUxNC0zLjQ2NSAzLjM3NS0zLjQ2NWg2Ljc0OWMxLjg2IDAgMy4zNzQgMS41NTQgMy4zNzQgMy40NjV2MTMuODU3eiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg=="
                ></image>
              </view>
            </view>
          </view>
        </template>
        <template>
          <view :class="flag == 'register' && isShow ? '' : 'hide'" class="login-form">
            <view class="back" @click="isShow = false">
              <image
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOS45NSAyLjI1NUw4LjY0MyAxIDAgMTBsOC42NDMgOSAxLjMwNy0xLjI1NkwyLjUxMyAxMHoiIGZpbGw9IiM2NjYiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg=="
              ></image>
              返回
            </view>
            <custom-input
              autofocus
              title="账户名"
              v-model="formData.username"
              errorTip="再次输入密码-两次输入不一致"
            ></custom-input>
            <!-- <custom-input
              title="账户密码"
              eye
              v-model="formData.password"
              errorTip="再次输入密码-两次输入不一致"
            ></custom-input> -->
            <custom-input
              title="账户密码"
              eye
              @focus="inputFocus"
              @blur="inputBlur"
              :type="type"
              v-model="formData.password"
              :error="newPasswordError"
              tip="请妥善保管您的密码，以避免外流产生风险"
              errorTip="顺序数字和字母超过5位"
            >
              <template v-slot:extra>
                <view class="progress-wrap" :class="extraShow ? '' : 'hide'">
                  <view class="progress">
                    <view
                      class="progress-content"
                      :class="
                        tipDataL == 1
                          ? 'progress-red'
                          : tipDataL == 2
                          ? 'progress-yellow'
                          : tipDataL == 3
                          ? 'progress-green'
                          : ''
                      "
                    ></view>
                  </view>
                  <view class="tips-wrap">
                    <view class="tips-item">
                      <image :src="tipData.tip1flag ? checkedImg : notCheckedImg"></image>
                      <view class="tips-text fz12">至少八个字元</view>
                    </view>
                    <view class="tips-item">
                      <image :src="tipData.tip2flag ? checkedImg : notCheckedImg"></image>

                      <view class="tips-text fz12">英数字组合，不含特殊符号</view>
                    </view>
                    <view class="tips-item">
                      <image :src="tipData.tip3flag ? checkedImg : notCheckedImg"></image>
                      <view class="tips-text fz12">至少三个不同字符</view>
                    </view>
                  </view>
                </view>
              </template>
            </custom-input>
            <custom-input
              title="重复密码"
              eye
              :type="type"
              v-model="formData.confirmPwd"
              :error="confirmPwdError"
              errorTip="再次输入密码-两次输入不一致"
            ></custom-input>
            <view @click="currencyShow = true" class="form-item">
              <input type="text" v-model="formData.currencyShow" readonly />
              <image
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUgNy43OTdMOS45ODQgMTMgNSA3Ljc5N2wuNzAyLS43OTMgNC4yODUgNC40NzNMMTQuMzAxIDd6IiBmaWxsPSIjMzMzIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4="
              ></image>
            </view>
            <view @click="langShow = true" class="form-item">
              <input type="text" v-model="formData.lang" readonly />
              <image
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUgNy43OTdMOS45ODQgMTMgNSA3Ljc5N2wuNzAyLS43OTMgNC4yODUgNC40NzNMMTQuMzAxIDd6IiBmaWxsPSIjMzMzIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4="
              ></image>
            </view>
            <view class="forget">
              <view class="fz13 forgetInner">
                <view class="checkbox-group">
                  <image :key="checked1" :src="checked1 ? checkedSrc : notCheckSrc"></image>
                  <view class="checkbox-wrap">
                    <checkbox @click="checked1 = !checked1" v-model="checked1" checked="true"
                  /></view>
                </view>
                我已满18岁并且阅读及同意<span class="_undeline">规则条款与开户协议</span></view
              >
            </view>
            <common-button
              :loading="isLoading"
              :disabled="
                !formData.username || !formData.password || !formData.confirmPwd || !checked1
              "
              @click="handleSubmitRegister"
              >创建用户</common-button
            >
            <view class="other-box">
              <custom-divider title="使用其他方式登录"></custom-divider>
              <view class="row-center-center">
                <image
                  class="phone-logo"
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTQuOTUyIC03LjQ1Mykgc2NhbGUoMS40OTk3MSkiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMjUiIHI9IjIwIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSIyNSIgcj0iMjAiIGZpbGw9IiM0NGI2MWUiLz48L2c+PHBhdGggZD0iTTM0LjUzOCAxNS4wNDJIMjcuMDRjLTQuMTQgMC03LjQ5OSAzLjUyNi03LjQ5OSA3Ljg3NHYxNS43NDdjMCA0LjM0NyAzLjM1OCA3Ljg3MyA3LjQ5OSA3Ljg3M2g3LjQ5OGM0LjE0MSAwIDcuNDk5LTMuNTI2IDcuNDk5LTcuODczVjIyLjkxNmMwLTQuMzQ4LTMuMzU4LTcuODc0LTcuNDk5LTcuODc0ek0zMC43OSA0NC42MjhjLTEuMDY2IDAtMS45MzMtLjkwOC0xLjkzMy0yLjAyOSAwLTEuMTIuODY3LTIuMDI5IDEuOTMzLTIuMDI5IDEuMDY4IDAgMS45MzMuOTEgMS45MzMgMi4wMyAwIDEuMTItLjg2NSAyLjAyOC0xLjkzMyAyLjAyOHptNi43NDktNy41NEgyNC4wNFYyMy4yMzFjMC0xLjkxMSAxLjUxNC0zLjQ2NSAzLjM3NS0zLjQ2NWg2Ljc0OWMxLjg2IDAgMy4zNzQgMS41NTQgMy4zNzQgMy40NjV2MTMuODU3eiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg=="
                ></image>
              </view>
            </view>
          </view>
        </template>
      </view>
    </view>
    <common-popup size="lg" :show.sync="currencyShow" title="筛选币种">
      <view class="currency-wrap">
        <view
          @click="handleSetCurency(child, i)"
          class="currency-item fz15"
          v-for="(child, i) in currencyColumns"
          :key="i"
          :class="currentCurrencyIndex == i ? 'active' : ''"
        >
          <image class="currency-icon" :src="child.icon"></image>
          {{ child.name }}<view class="currency-tip fz13">({{ child.code }})</view>
        </view>
      </view>
    </common-popup>
    <common-popup size="lg" :show.sync="langShow" title="选择语言">
      <view class="currency-wrap">
        <view
          @click="handleSetLang(child, i)"
          class="currency-item fz15"
          v-for="(child, i) in langcolumns"
          :key="i"
          :class="currentLangIndex == i ? 'active' : ''"
        >
          <view class="lang-con fw"> {{ child.name }} </view>
        </view>
      </view>
    </common-popup>
    <common-modal type="error" title="错误" :show.sync="modalShow">
      <template v-slot:body>
        <view class="modal-body-text fz17">{{ modalTip }}</view>
      </template>
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="modalShow = false"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestLogin, requestRegister, requestUserInfo } from "../../api/user.js";
import { requestCurrencyList, requestLanguageList, requestUserEnter } from "../../api/app.js";
const checkedImg = require("../../static/img/checkbox/select.png");
const notCheckedImg = require("../../static/img/checkbox/not_select.png");
export default {
  data() {
    return {
      type: "password",
      isShow: false,
      flag: "",
      currency: 0,
      lang: 0,
      currencyShow: false,
      langShow: false,
      currencyColumns: [],
      langcolumns: [],
      formData: {
        username: "waf71927",
        password: "Lj67920663",
        confirmPwd: "",
        currency: "",
        lang: "",
        currencyShow: "",
      },
      checked: true,
      checked1: false,
      checkedSrc: checkedImg,
      notCheckSrc: notCheckedImg,
      redirect: undefined,
      isLoading: false,
      currentCurrencyIndex: 0,
      currentLangIndex: 0,
      currentCurency: {},
      modalShow: false,
      modalTip: "",
      extraShow: false,
      tipData: {
        tip1flag: null,
        tip2flag: null,
        tip3flag: null,
      },
      tipDataL: 0,
      checkedImg: require("../../static/img/checkbox/select.png"),
      notCheckedImg: require("../../static/img/checkbox/not_select.png"),
      confirmPwdError: false,
      newPasswordError: false,
    };
  },
  onLoad(options) {
    // uni.preloadPage({ url: "/pages/tabbar/tabbar-5/tabbar-5" });
    uni.preloadPage({ url: "/pages/tabbar/tabbar-4/tabbar-4" });
    uni.preloadPage({ url: "/pages/tabbar/tabbar-3/tabbar-3" });
    uni.preloadPage({ url: "/pages/tabbar/tabbar-2/tabbar-2" });
    uni.preloadPage({ url: "/pages/tabbar/tabbar-1/tabbar-1" });
    this.handleGetCurrency();
    this.handleGetLanguage();
    // uni.setLocale("en");
    const { flag } = options;
    console.log(options);
    if (!flag) return;
    this.$nextTick(() => {
      this.flag = flag;
      this.isShow = true;
    });
  },

  onShow() {
    uni.hideTabBar();
  },
  mounted() {},
  methods: {
    inputFocus() {
      this.extraShow = true;
    },
    inputBlur() {
      this.extraShow = false;
    },
    countTrueProps(obj) {
      let count = 0;
      for (let prop in obj) {
        if (obj[prop]) {
          count++;
        }
      }
      return count;
    },
    hasConsecutiveChars(str) {
      const regex = /([a-zA-Z0-9]){5,}/g;
      const matches = str.match(regex);
      if (matches) {
        for (let i = 0; i < matches.length; i++) {
          const match = matches[i];
          for (let j = 0; j < match.length - 4; j++) {
            if (match.charCodeAt(j + 4) - match.charCodeAt(j) === 4) {
              return true;
            }
          }
        }
      }
      return false;
    },

    onLogin(flag) {
      this.isShow = true;
      this.flag = flag;
    },

    bindCurrencyChange(e) {
      const {
        detail: { value },
      } = e;
      console.log(value);
      this.currency = value;
      this.formData.currency = this.currencyColumns[value];
    },
    bindLangChange(e) {
      const {
        detail: { value },
      } = e;
      this.lang = value;
      this.formData.lang = this.langcolumns[value].name;
    },
    onCurrencyConfirm(value) {
      this.formData.currency = value;
      this.showCurrencyPicker = false;
    },
    onLangConfirm(value) {
      this.formData.lang = value;
      this.showLangPicker = false;
    },
    handleVisit() {
      uni.clearStorageSync();
      this.$store.commit("user/SET_USERINFO", {});
      uni.switchTab({
        url: "/pages/tabbar/tabbar-1/tabbar-1",
      });
    },
    handleRequestUserInfo() {
      return requestUserInfo();
    },
    handleUserEnter() {
      requestUserEnter().then((res) => {
        const { code, data } = res;
        if (code != 200) return;
      });
    },
    handleLoginRequest() {
      this.isLoading = true;
      let systemInfo = uni.getSystemInfoSync();
      requestLogin({
        loginName: this.formData.username,
        loginPassword: this.formData.password,
        platform: "H5",
        terminal: JSON.stringify(systemInfo),
      })
        .then((res) => {
          const {
            code,
            data: { token },
            message,
          } = res;
          if (code != 200) {
            this.isLoading = false;
            this.modalTip = message;
            this.modalShow = true;
          } else {
            uni.setStorage({
              key: "token",
              data: token,
              success: async () => {
                this.handleUserEnter();
                let res = await this.handleRequestUserInfo();
                console.log(res);
                const { data, code } = res;
                if (code != 200) return;
                this.$store.commit("user/SET_USERINFO", data);
                this.isLoading = false;
                let routesL = getCurrentPages().length; // 获取当前打开过的页面路由数组
                if (routesL > 1) {
                  uni.navigateBack({
                    delta: 1,
                  });
                } else {
                  uni.switchTab({
                    url: "/pages/tabbar/tabbar-5/tabbar-5",
                  });
                }
              },
            });
          }
        })
        .catch((e) => {
          this.isLoading = false;
        });
    },
    handleSubmitLogin() {
      if (!this.formData.password || !this.formData.username) return;
      this.handleLoginRequest();
    },
    handleSubmitRegister() {
      if (
        !this.formData.username ||
        !this.formData.password ||
        !this.formData.confirmPwd ||
        !this.checked1
      )
        return;
      if (this.formData.password != this.formData.confirmPwd) {
        return uni.showToast({
          title: "两次密码不一致，请重新输入",
          duration: 2000,
          icon: "none",
        });
      }
      this.isLoading = true;
      requestRegister({
        currency: this.currencyColumns[this.currentCurrencyIndex].code,
        language: this.langcolumns[this.currentLangIndex].code,
        loginName: this.formData.username,
        loginPassword: this.formData.password,
        timezone: `${new Date().getTimezoneOffset() / 60}`,
      })
        .then((res) => {
          const { code } = res;
          if (code != 200) return (this.isLoading = false);
          this.handleLoginRequest();
        })
        .catch((e) => {
          console.log(e);
        });
    },
    handleGetCurrency() {
      let systemInfo = uni.getSystemInfoSync();
      console.log(systemInfo);
      let { language } = systemInfo;
      requestCurrencyList({ lang: language.replace("-", "_") }).then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        this.currencyColumns = data;
        this.formData.currency = data[0].code;
        this.formData.currencyShow = `${data[0].name} (${data[0].code})`;
      });
    },
    handleGetLanguage() {
      requestLanguageList().then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        this.langcolumns = data;
        this.formData.lang = data[0].name;
      });
    },
    handleSetLang(payload, index) {
      this.currentLangIndex = index;
      this.formData.lang = payload.name;
      this.langShow = false;
    },
    handleSetCurency(payload, index) {
      this.currentCurrencyIndex = index;
      this.formData.currency = payload.code;
      this.formData.currencyShow = `${payload.name} (${payload.code})`;
      this.currencyShow = false;
    },
  },
  watch: {
    formData: {
      handler(newVal) {
        if (newVal.password.length >= 8) {
          this.tipData.tip1flag = true;
        } else {
          this.tipData.tip1flag = false;
        }
        /* 只有英文和数字，没有特殊符号 */
        const reg1 = /^[a-zA-Z0-9]+$/;
        if (reg1.test(newVal.password) && newVal.password.length > 1) {
          this.tipData.tip2flag = true;
        } else {
          this.tipData.tip2flag = false;
        }
        /* 至少包含三个不同字符 */
        if (newVal.password.length >= 3) {
          let set = new Set(newVal.password);
          if (set.size >= 3) {
            this.tipData.tip3flag = true;
          } else {
            this.tipData.tip3flag = false;
          }
        } else {
          this.tipData.tip3flag = false;
        }
        /* 顺序数字是否超过五位 */
        if (newVal.password.length >= 5) {
          let flag = this.hasConsecutiveChars(newVal.password);
          this.newPasswordError = flag;
        }

        if (newVal.confirmPwd && newVal.password && newVal.confirmPwd.length > 2) {
          if (newVal.confirmPwd != newVal.password) {
            this.confirmPwdError = true;
          } else {
            this.confirmPwdError = false;
          }
        }
        // if (
        //   this.tipDataL == 3 &&
        //   !this.confirmPwdError &&
        //   newVal.oldPassword &&
        //   !this.newPasswordError
        // ) {
        //   this.submitConfirm = true;
        // } else {
        //   this.submitConfirm = false;
        // }
      },
      immediate: true,
      deep: true,
    },
    tipData: {
      handler(newVal) {
        let count = this.countTrueProps(newVal);
        this.tipDataL = count;
        // if (
        //   count == 3 &&
        //   !this.confirmPwdError &&
        //   this.formData.oldPassword &&
        //   !this.newPasswordError
        // ) {
        //   this.submitConfirm = true;
        // } else {
        //   this.submitConfirm = false;
        // }
      },
      immediate: true,
      deep: true,
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  background-image: url("../../static/img/login/bg_man.png");
  background-size: 100%;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  background-position: top;
  .logo {
    position: absolute;
    top: calc(16upx + var(--status-bar-height));
    left: 24upx;
    width: 270upx;
  }
  .placeholder-space {
    height: 710upx;
    transition: all 0.3s;
    &.hide {
      height: 0;
    }
  }
  .login-wrapper {
    background-image: url("../../static/img/login/panel.png");
    position: relative;
    background-repeat: no-repeat;
    background-size: 100%;
    .ppds {
      position: absolute;
      height: 96upx;
      transform: translateY(90upx);
      opacity: 1;
      color: #fff;
      font-weight: bold;
      background-color: #4c9eea;
      padding: 14upx 16upx;
      text-align: right;
      border-radius: 0 24upx 24upx 0;
    }
    .login-container {
      transition: linear all 0.1s;
      height: auto;
      &.pick {
        height: 100vh;
        box-sizing: border-box;
      }
      padding: 300upx 50upx 40upx;
      .login-btn {
        height: 112upx;
        background-color: #4c9eea;
        font-size: 32upx;
        color: #fff;
        text-align: center;
        line-height: 112upx;
        margin-bottom: 30upx;
        border-radius: 20upx;
      }
      .register-btn {
        height: 112upx;
        background-color: rgb(237, 241, 249);
        font-size: 32upx;
        color: rgb(51, 51, 51);
        text-align: center;
        line-height: 112upx;
        margin-bottom: 30upx;
        border-radius: 20upx;
      }
      .van-divider {
        border-color: #999999;
      }
      .other-btn-group {
        font-size: 28upx;
        color: #adadad;
        padding-bottom: 20upx;
        display: flex;
        align-items: center;
        justify-content: space-around;
        .com-box {
          display: flex;
          align-items: center;
          image {
            width: 40upx;
            height: 40upx;
          }
        }
      }
    }
    .other-box {
      margin: 34upx 0;
      padding: 16upx 0;
      .phone-logo {
        width: 80upx;
        height: 80upx;
      }
    }
    .login-form {
      height: 100%;
      transition: linear height 0.15s;
      &.hide {
        height: 0;
        overflow: hidden;
      }
      .back {
        display: flex;
        align-items: center;
        font-size: 32upx;
        color: #666;
        margin-bottom: 30upx;
        image {
          width: 40upx;
          height: 40upx;
        }
      }
      .form-item {
        display: flex;
        align-items: center;
        background-color: #fff;
        border-radius: 24upx;
        padding: 0 24upx;
        border: 2upx solid rgb(238, 238, 238);
        margin-bottom: 30upx;
        input {
          font-size: 28upx;
          outline: none;
          border: none;
          height: 112upx;
          line-height: 112upx;
          width: 100%;
        }
        image {
          width: 40upx;
          height: 40upx;
        }
      }
      .forget {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 60upx 0;
        color: #999;

        .forgetInner {
          display: flex;
          align-items: center;
          .checkbox-group {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
        .checkbox-group {
          position: relative;
          margin-right: 12upx;
          .checkbox-wrap {
            position: absolute;
            opacity: 0;
          }
        }
        image {
          width: 42upx;
          height: 42upx;
          transition: all linear 0.3s;
        }
      }
      ::v-deep .van-checkbox__label {
        line-height: 1;
        color: #999;
      }
    }
  }
  .currency-wrap {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 40upx;
    overflow: scroll;
    .currency-item {
      display: flex;
      align-items: center;
      margin: 0 48upx 20upx 48upx;
      padding: 32upx 20upx;
      border-radius: 24upx;
      box-shadow: rgba(0, 0, 0, 0.1) 0upx 4upx 8upx;
      transition: linear all 0.1s;
      .currency-icon {
        width: 56upx;
        height: 56upx;
        margin-right: 20upx;
      }
      .currency-tip {
        color: rgb(153, 153, 153);
        margin-left: 10upx;
      }
      &.active {
        background-color: $uni-color-primary;
        color: white;
        .currency-tip {
          color: white;
          margin-left: 10upx;
        }
      }
      .lang-con {
        height: 56upx;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}
</style>
