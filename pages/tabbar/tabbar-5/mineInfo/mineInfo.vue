<template>
  <view class="page-wrap">
    <custom-navbar title="个人资料" :isGoBack="false" :isNotice="true"> </custom-navbar>
    <view class="top-wrap">
      <view class="top-l fz12">
        <view class="name cpr fw600 fz24">{{ userInfo.loginName }}</view>
        <view class="title">上次登陆</view>
        <view class="date">
          {{ $formatDataTime(userInfo.lastLoginTime) }}
        </view>
      </view>
      <view class="top-r">
        <image
          src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiPjxwYXRoIGQ9Ik04MzEuMjk5IDE5MS45MTJTNjM5LjQ1MyAxNjkuOTQ4IDU0My41MjYgNzguMTA4QzUzMS41MzQgNjQuMSA1MjAuNjk3IDY0LjEgNTExLjU0OSA2NC4xYy05LjE0MyAwLTE5Ljk4NCAwLTMxLjk3MSAxMi4wMDktOTUuOTI2IDkxLjgzOS0yODcuNzc5IDExNS44MDMtMjg3Ljc3OSAxMTUuODAzLTM1LjE3MiAwLTYzLjk0OSAyOC43NjItNjMuOTQ5IDYzLjkxMlY2MDcuMzFjMCA5NS44NjIgMTkxLjg1MyAzNTEuNDkzIDM4My42OTkgMzUxLjQ5MyAxOTEuODUzIDAgMzgzLjY5OS0yNTUuNjMgMzgzLjY5OS0zNTEuNDkzVjI1NS44MjRjMC0zNS4xNS0yOC43NzYtNjMuOTEyLTYzLjk0OS02My45MTJ6TTgwNi40OCA2NzEuNDQ2Yy0xOS4yNTggMzQuMzY5LTQ2LjgwNSA3MS4xNjItNzcuNTYyIDEwMy42MDUtMzQuMjA2IDM2LjA4NS03MS41NTUgNjYuMDY3LTEwOC4wMDYgODYuNzEtMzguNjUgMjEuODg3LTc1LjI5MiAzMy4wMzMtMTA4LjkxMiAzMy4xMzFWNTEySDE5MS43OTlWMjU1LjkzNWEuOTMyLjkzMiAwIDAgMSAuMTE3LS4xMTFoMy44NjVsMy45NTItLjQ5OGMyLjE2Ni0uMjY4IDUzLjc2Ny02LjgzNSAxMTcuODg3LTI1LjUyNCA4MS40MDUtMjMuNzIxIDE0Ni4xNDUtNTUuNzg4IDE5Mi43NjktOTUuNDM4LjUzLjQ1OSAxLjA3Ni45MTIgMS42MTEgMS4zN1Y1MTJoMzE5LjI5OXY5NS4zMWMwIDYuODY1LTUuMTg2IDI5LjA5OS0yNC44MTkgNjQuMTM2eiIgZGF0YS1zcG0tYW5jaG9yLWlkPSJhMzEzeC43NzgxMDY5LjAuaTMyIiBjbGFzcz0ic2VsZWN0ZWQiIGZpbGw9IiMxMjk2ZGIiLz48L3N2Zz4="
        ></image>
      </view>
    </view>
    <view class="bottom-wrap">
      <view class="bottom-card">
        <view class="card-title fw600 fz16">账号信息</view>
        <view class="card-item" @click="handleNavToEdit">
          <view class="card-l">
            <image
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0ibXItWzIwcHhdIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0xMS45OTkgMS4yYzUuOTY1IDAgMTAuOCA0LjgzNSAxMC44IDEwLjhsLS4wMDQuMjg4QzIyLjY0MyAxOC4xMTkgMTcuODY3IDIyLjggMTIgMjIuOGMtNS45NjUgMC0xMC44LTQuODM1LTEwLjgtMTAuOCAwLTUuOTY1IDQuODM1LTEwLjggMTAuOC0xMC44em0uMDEgMTMuMjE2YTUuOTIgNS45MiAwIDAgMC01LjcwNCA0LjI5Mi42ODguNjg4IDAgMCAxLS42NC41MDcgOS42MDYgOS42MDYgMCAwIDAgMTIuNjQuMDI0LjY5NS42OTUgMCAwIDEtLjYxLS41MDYgNS45MiA1LjkyIDAgMCAwLTUuNjg2LTQuMzE3ek0xMS45OTkgMi40YTkuNiA5LjYgMCAwIDAtNy4wNTggMTYuMTA4bC4wMDItLjA1OC4wMi0uMTA3YTcuMjU1IDcuMjU1IDAgMCAxIDQuMjk4LTQuNzcgNC43OTIgNC43OTIgMCAwIDEtMi4xMjYtMy45NzIgNC44NiA0Ljg2IDAgMCAxIDQuODYtNC44NlY2LjFoLS4wNGEzLjQ3IDMuNDcgMCAwIDAtMy40MyAzLjUxbC4wMDcuMTg5YTMuNDU4IDMuNDU4IDAgMCAwIDMuNDYzIDMuMjQzaC4wNGEzLjQ2OCAzLjQ2OCAwIDAgMCAzLjQyNS0zLjQ3aDEuMzk0Yy4wMDQuMDE0LjAwNC4wMjcuMDA0LjA0YTQuNzk1IDQuNzk1IDAgMCAxLTIuMTI0IDMuOTcxIDcuMjQ5IDcuMjQ5IDAgMCAxIDQuMzA3IDQuODA0bC4wMTcuMS4wMDEuMDE4QTkuNiA5LjYgMCAwIDAgMTIgMi40eiIgZmlsbD0iIzk5OSIvPjxwYXRoIGQ9Ik0xNS40NjQgOS41NDd2LjA0aDEuMzk0YTQuODYgNC44NiAwIDAgMC00Ljg2LTQuODI0djEuMzZhMy40NjcgMy40NjcgMCAwIDEgMy40NjYgMy40MjR6IiBmaWxsPSIjNEM5RUVBIi8+PC9nPjwvc3ZnPg=="
            ></image>
          </view>
          <view class="card-r">
            <view class="text fz14">个人信息</view>
            <view class="handler">
              <view class="text fz12">修改</view>
              <image
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjx0aXRsZT5EMzBGOUU5Ni01MjFGLTRFNDAtQUQ0MS01OEQxNjlFQjU0Mjg8L3RpdGxlPjxnIGlkPSJ1aS1raXQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGlkPSJVSV9raXRfaWNvbiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTgwMC4wMDAwMDAsIC00NDAuMDAwMDAwKSIgZmlsbD0iIzk5OTk5OSI+PGcgaWQ9ImFycm93X3JpZ2h0IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MDAuMDAwMDAwLCA0NDAuMDAwMDAwKSI+PHBvbHlnb24gcG9pbnRzPSIxMiA0LjgzNzQxMDA3IDEyLjkwMTQzMzYgNCAxOC44NTcxNDI5IDkuOTk4MjczMzggMTIuOTAxNDMzNiAxNiAxMiAxNS4xNjE3MjY2IDE3LjEyNDc4MzggOS45OTkxMzY2OSIvPjwvZz48L2c+PC9nPjwvc3ZnPg=="
              ></image
            ></view>
          </view>
        </view>
        <view class="card-item" @click="handleNavToPassword">
          <view class="card-l">
            <image
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjRweCIgaGVpZ2h0PSIyNHB4IiB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjx0aXRsZT5sb2NrIGljb248L3RpdGxlPjxnIGlkPSI1LjktXHU1MDBCXHU0RUJBXHU4Q0M3XHU2NTk5IiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48ZyBpZD0iNS45LjAuMS1cdTY1QjBcdTUwMEJcdTRFQkFcdThDQzdcdTY1OTlfXHU2NzJBXHU1QjhDXHU1NTg0IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTAxNi4wMDAwMDAsIC0xMjIzLjAwMDAwMCkiPjxnIGlkPSJNeS9zaWRlL2xpc3RfbWFpbl9pbmZvIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDE2LjAwMDAwMCwgMTIyMy4wMDAwMDApIj48cGF0aCBkPSJNMTkuMTA3NiwxMC4wNSBMMTguNDYyLDEwLjA1IEwxOC40NjIsOC43NzQ0IEMxOC40NjE5OTk4LDUuMjA1NTM2MSAxNS41Njg4NjM5LDIuMzEyNDAwMzkgMTIsMi4zMTI0MDAzOSBDOC40MzExMzYxLDIuMzEyNDAwMzkgNS41MzgwMDAyMSw1LjIwNTUzNjEgNS41MzgsOC43NzQ0IEw1LjUzOCwxMC4wNSBMNC44OTI0LDEwLjA1IEM0LjU1MTg1OTg0LDEwLjA0Nzc2NDkgNC4yMjQzODAyLDEwLjE4MDkwNDEgMy45ODIwMDY1OSwxMC40MjAxMjcxIEMzLjczOTYzMjk5LDEwLjY1OTM1MDEgMy42MDIyMjA1NSwxMC45ODUwNTk3IDMuNiwxMS4zMjU2IEwzLjYsMjEuNTI1NiBDMy42MDUyODMzMiwyMi4yMzQyNzAxIDQuMTgzNzI1NTIsMjIuODA0NjU2IDQuODkyNCwyMi44MDAwMjgzIEwxOS4xMDc2LDIyLjgwMDAyODMgQzE5LjQ0ODE0MDIsMjIuODAyMjM1MSAxOS43NzU2MTk4LDIyLjY2OTA5NTkgMjAuMDE3OTkzNCwyMi40Mjk4NzI5IEMyMC4yNjAzNjcsMjIuMTkwNjQ5OSAyMC4zOTc3Nzk1LDIxLjg2NDk0MDMgMjAuNCwyMS41MjQ0IEwyMC40LDExLjMyNDQgQzIwLjM5NDcxNjcsMTAuNjE1NzI5OSAxOS44MTYyNzQ1LDEwLjA0NTM0NCAxOS4xMDc2LDEwLjA1IEwxOS4xMDc2LDEwLjA1IFogTTYuODMxNiw4Ljc3NDQgQzYuODc0NjMwMTQsNS45NTAzNDcyIDkuMTc2MjE5MzksMy42ODM1NjAxNCAxMi4wMDA2LDMuNjgzNTYwMTQgQzE0LjgyNDk4MDYsMy42ODM1NjAxNCAxNy4xMjY1Njk5LDUuOTUwMzQ3MiAxNy4xNjk2LDguNzc0NCBMMTcuMTY5NiwxMC4wNSBMNi44MzA0LDEwLjA1IEw2LjgzMDQsOC43NzQ0IEw2LjgzMTYsOC43NzQ0IFogTTE5LjEwNzYsMjEuNTI0NCBMNC44OTI0LDIxLjUyNDQgTDQuODkyNCwxMS4zMjQ0IEwxOS4xMDc2LDExLjMyNDQgTDE5LjEwNzYsMjEuNTI0NCBaIiBmaWxsPSIjOTk5OTk5Ii8+PHBhdGggZD0iTTEyLDEzLjc4NjggQzExLjYyMDk4NzksMTMuNzY4NDU1OCAxMS4yOTg3NjA5LDE0LjA2MDYwODMgMTEuMjgsMTQuNDM5NiBMMTEuMjgsMTguMzYgQzExLjI4LDE4Ljc1NzY0NSAxMS42MDIzNTUsMTkuMDggMTIsMTkuMDggQzEyLjM5NzY0NSwxOS4wOCAxMi43MiwxOC43NTc2NDUgMTIuNzIsMTguMzYgTDEyLjcyLDE0LjQzOTYgQzEyLjcwMDU5NDEsMTQuMDYwOTEzOCAxMi4zNzg3NzExLDEzLjc2OTEyNzYgMTIsMTMuNzg2OCBMMTIsMTMuNzg2OCBaIiBpZD0iUGF0aF8yMjE0LXBhdGgiIGZpbGw9InZhcigtLXByaW1hcnktYmFzZSkiLz48L2c+PC9nPjwvZz48L3N2Zz4="
            ></image>
          </view>
          <view class="card-r">
            <view class="text fz14">登录密码</view>
            <view class="handler">
              <view class="text fz12">修改</view>
              <image
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjx0aXRsZT5EMzBGOUU5Ni01MjFGLTRFNDAtQUQ0MS01OEQxNjlFQjU0Mjg8L3RpdGxlPjxnIGlkPSJ1aS1raXQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGlkPSJVSV9raXRfaWNvbiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTgwMC4wMDAwMDAsIC00NDAuMDAwMDAwKSIgZmlsbD0iIzk5OTk5OSI+PGcgaWQ9ImFycm93X3JpZ2h0IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MDAuMDAwMDAwLCA0NDAuMDAwMDAwKSI+PHBvbHlnb24gcG9pbnRzPSIxMiA0LjgzNzQxMDA3IDEyLjkwMTQzMzYgNCAxOC44NTcxNDI5IDkuOTk4MjczMzggMTIuOTAxNDMzNiAxNiAxMiAxNS4xNjE3MjY2IDE3LjEyNDc4MzggOS45OTkxMzY2OSIvPjwvZz48L2c+PC9nPjwvc3ZnPg=="
              ></image
            ></view>
          </view>
        </view>
      </view>
      <view class="bottom-card">
        <view class="card-title fw600 fz16">安全验证</view>
        <view class="card-item" @click="handleNavToPhone">
          <view class="card-l">
            <image
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PHRpdGxlPm1vYmlsZSBudW1iZXIgaWNvbjwvdGl0bGU+PGcgaWQ9IjUuOS1cdTUwMEJcdTRFQkFcdThDQzdcdTY1OTkiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGlkPSI1LjkuMC4xLVx1NjVCMFx1NTAwQlx1NEVCQVx1OENDN1x1NjU5OV9cdTY3MkFcdTVCOENcdTU1ODQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMC4wMDAwMDAsIC01MDIuMDAwMDAwKSI+PGcgaWQ9Ik15L3NpZGUvbGlzdF9tYWluX2luZm8iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAuMDAwMDAwLCA0OTAuMDAwMDAwKSI+PGcgaWQ9InBob25lMiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjAuMDAwMDAwLCAxMi4wMDAwMDApIj48cGF0aCBkPSJNMTkuNDM3MTEwNCwyLjk1MjQ1MzYxIEwxOS40NTMyLDMuMTAzMiBMMTkuNDUzMiw2LjU4MzIgQzE5LjQ1MzIsNi43Nzg4IDE5LjM4ODQsNy4wOTQ0IDE4Ljg5ODgsNy4xMTYgQzE4Ljc0NTQ0MzEsNy4xMzk2OTIwMyAxOC41ODk1MDkyLDcuMDkzNzY0MzIgMTguNDczNDc3OSw2Ljk5MDcyODQ5IEMxOC4zODA2NTI4LDYuOTA4Mjk5ODMgMTguMzIxMTAxNCw2Ljc5NjE5MTUzIDE4LjMwMzc1NTksNi42NzUyNDMxNyBMMTguMjk4OCw2LjU4MzIgTDE4LjI5ODgsMy4xMDMyIEMxOC4yOTg4LDIuNTc4MzcxNDMgMTcuOTQxODMwNiwyLjM3MjIyODU3IDE3LjQwMzcxNTksMi4zNDU0NTcyOSBMMTcuMjc2NCwyLjM0MjQgTDUuODYwOCwyLjM0MjQgQzUuMTAwMzIsMi4zNDI0IDQuNzg0MTA2NjcsMi43MzAyMTg2NyA0Ljc0NTMyNDgsMy4yMTUxMTM5NiBMNC43NDEyLDMuMzIwNCBMNC43NDEyLDE3LjU3MTYgTDE4LjI4OCwxNy41NzE2IEwxOC4yODgsMTEuNzk5NiBMMTguMzAzMDk4NywxMS43OTkzMTEyIEMxOC4zMTA3ODY5LDExLjY2MTgyMTcgMTguMzczMDQ4NywxMS41MzI3NjYgMTguNDc2NDkwOSwxMS40NDExMDgzIEMxOC41ODQ1MDgsMTEuMzQ1Mzk3IDE4LjcyNzYwMjgsMTEuMjk5MTcxMSAxOC44NzEyLDExLjMxMzYgQzE5LjAxNTM5MywxMS4zMDEzNzgxIDE5LjE1ODM4OTgsMTEuMzQ4MDY3MiAxOS4yNjc1ODg4LDExLjQ0MzAyMjkgQzE5LjM1NDk0OCwxMS41MTg5ODc0IDE5LjQxNDcxOTUsMTEuNjIwNjYyNCAxOS40MzkxODgzLDExLjczMjI3NDMgTDE5LjQ1MDgsMTEuODE3NiBMMTkuMjQxMiwxMS44MTY4MjE0IEwxOS40NTMyLDExLjgyMTIgTDE5LjQ1MzIsMjAuODk4IEMxOS4zNjczMDc3LDIxLjk1OTgzMyAxOC40OTMwODg0LDIyLjc3NDQ1ODkgMTcuNDQ0MTY4LDIyLjgwMTU0NjEgTDE3LjI5MzIsMjIuOCBMNS43NzMyLDIyLjggQzQuNzA0OTMzNzQsMjIuODYwOTA4NyAzLjc3OTMyNjk1LDIyLjA5MTM4NjcgMy42MjkyODk1OSwyMS4wNDg3NDY0IEwzLjYxMzIsMjAuODk4IEwzLjYxMzIsMy4xMDMyIEMzLjY5OTA5MjMxLDIuMDQxMzY3MDUgNC41NzMzMTE2MSwxLjIyNjc0MTExIDUuNjIyMjMyMDQsMS4xOTk2NTM4NiBMNS43NzMyLDEuMjAxMiBMMTcuMjkzMiwxLjIwMTIgQzE4LjM2MTQ2NjMsMS4xNDAyOTEyOSAxOS4yODcwNzMsMS45MDk4MTMyOCAxOS40MzcxMTA0LDIuOTUyNDUzNjEgWiBNMTguMzAzNiwxOC43OTA4IEw0Ljc0MzYsMTguNzkwOCBMNC43NDM2LDIwLjY4MiBDNC43MTI3NDUzNiwyMC45NTU3NzkgNC44MTA3MTY4MiwyMS4yMjgzNzE5IDUuMDA4Nzk1MSwyMS40MTk4NzExIEM1LjE3ODU3NjQ5LDIxLjU4NDAxMzIgNS40MDU0MTk1NywyMS42NzI2Mzc3IDUuNjM4NDIxNDcsMjEuNjY5MzY4MyBMNS43NTUyLDIxLjY2IEwxNy4zMjMyLDIxLjY2IEMxOC4wNDMzNiwyMS42NiAxOC4yNzExNjgsMjEuMzM4MDM3MyAxOC4yOTgzNDE3LDIwLjg4ODI2NTIgTDE4LjMwMTIsMjAuNzkgTDE4LjMwMzYsMTguNzkwOCBaIE0xOC44NzI0LDguMjUxMiBDMTkuMjkxMjk4Myw4LjI1MjUwMjM0IDE5LjYzMTExNCw4LjU5MDcxMjUzIDE5LjYzNDQsOS4wMDk2IEwxOS42MzQ0LDkuMDEzMiBDMTkuNjM0NCw5LjQzNDA0MDk4IDE5LjI5MzI0MSw5Ljc3NTIgMTguODcyNCw5Ljc3NTIgQzE4LjQ1MTU1OSw5Ljc3NTIgMTguMTEwNCw5LjQzNDA0MDk4IDE4LjExMDQsOS4wMTMyIEMxOC4xMTA0LDguNTkyMzU5MDIgMTguNDUxNTU5LDguMjUxMiAxOC44NzI0LDguMjUxMiBaIiBmaWxsPSIjOTk5OTk5Ii8+PHBhdGggZD0iTTE0LjE5NiwzLjcxNCBDMTQuNDI4NDExNiwzLjY2MzY0MDA2IDE0LjY2ODA4MzIsMy43NTk3NDEwNCAxNC44MDEzMjE0LDMuOTU2NzE1MzggQzE0LjkzNDU1OTUsNC4xNTM2ODk3MSAxNC45MzQ1NTk1LDQuNDExOTEwMjkgMTQuODAxMzIxNCw0LjYwODg4NDYyIEMxNC42NjgwODMyLDQuODA1ODU4OTYgMTQuNDI4NDExNiw0LjkwMTk1OTk0IDE0LjE5Niw0Ljg1MTYgTDkuMDU3Niw0Ljg1MTYgQzguODI1MTg4MzYsNC45MDE5NTk5NCA4LjU4NTUxNjc4LDQuODA1ODU4OTYgOC40NTIyNzg2Myw0LjYwODg4NDYyIEM4LjMxOTA0MDQ3LDQuNDExOTEwMjkgOC4zMTkwNDA0Nyw0LjE1MzY4OTcxIDguNDUyMjc4NjMsMy45NTY3MTUzOCBDOC41ODU1MTY3OCwzLjc1OTc0MTA0IDguODI1MTg4MzYsMy42NjM2NDAwNiA5LjA1NzYsMy43MTQgTDE0LjE5NiwzLjcxNCBaIiBpZD0iUGF0aF8yMjEwLXBhdGgiIGZpbGw9InZhcigtLXByaW1hcnktYmFzZSkiLz48L2c+PC9nPjwvZz48L2c+PC9zdmc+"
            ></image>
          </view>
          <view class="card-r">
            <view class="text fz14">密保手机号</view>
            <view class="handler">
              <view class="text fz12">修改</view>
              <image
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjx0aXRsZT5EMzBGOUU5Ni01MjFGLTRFNDAtQUQ0MS01OEQxNjlFQjU0Mjg8L3RpdGxlPjxnIGlkPSJ1aS1raXQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGlkPSJVSV9raXRfaWNvbiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTgwMC4wMDAwMDAsIC00NDAuMDAwMDAwKSIgZmlsbD0iIzk5OTk5OSI+PGcgaWQ9ImFycm93X3JpZ2h0IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MDAuMDAwMDAwLCA0NDAuMDAwMDAwKSI+PHBvbHlnb24gcG9pbnRzPSIxMiA0LjgzNzQxMDA3IDEyLjkwMTQzMzYgNCAxOC44NTcxNDI5IDkuOTk4MjczMzggMTIuOTAxNDMzNiAxNiAxMiAxNS4xNjE3MjY2IDE3LjEyNDc4MzggOS45OTkxMzY2OSIvPjwvZz48L2c+PC9nPjwvc3ZnPg=="
              ></image
            ></view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {};
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleNavToEdit() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/mineInfoEdit",
      });
    },
    handleNavToPassword() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/setPassword/setPassword",
      });
    },
    handleNavToPhone() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/setPhone/setPhone",
      });
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;

  .top-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 17upx 40upx 50upx 40upx;
    height: 180upx;
    background-color: $uni-bg-color;
    box-sizing: border-box;
    .top-l {
      color: rgba(153, 153, 153, 1);
      .title {
        margin-top: 20upx;
        margin-bottom: 10upx;
      }
      .date {
        margin-bottom: -36upx;
      }
    }
    .top-r {
      image {
        width: 60upx;
        height: 60upx;
      }
    }
  }
  .bottom-wrap {
    display: flex;
    flex-direction: column;
    .bottom-card {
      display: flex;
      flex-direction: column;
      border-radius: 40upx;
      background-color: $uni-bg-color;
      padding-left: 20upx;
      width: 100%;
      box-sizing: border-box;
      margin-top: 20upx;
      .card-title {
        height: 96upx;
        padding: 0 24upx;
        line-height: 96upx;
      }
      .card-item {
        display: flex;
        align-items: center;
        // justify-content: space-between;
        height: 96upx;
        padding-left: 24upx;
        box-sizing: border-box;
        width: 100%;
        .card-l {
          display: flex;
          align-items: center;
          margin-right: 20upx;
          image {
            width: 48upx;
            height: 48upx;
          }
        }
        .card-r {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2upx solid rgba(153, 153, 153, 0.3);
          flex: 1;
          height: 100%;
          image {
            width: 40upx;
            height: 40upx;
          }
          .handler {
            display: flex;
            align-items: center;
            margin-right: 40upx;
          }
        }
      }
      .card-item:last-of-type {
        .card-r {
          border: none;
        }
      }
    }
  }
}
</style>
