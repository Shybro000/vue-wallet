<template>
  <view class="page-wrap">
    <custom-navbar title="我的钱包"></custom-navbar>
    <view class="top-wrap">
      <view class="top-wrap-icons">
        <view @click="eyeShow = !eyeShow" class="icons-item">
          <image
            v-if="!eyeShow"
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0idGV4dC13aGl0ZSBmaWxsLWN1cnJlbnQiPjxkZWZzPjxjbGlwUGF0aCBpZD0iYSI+PHBhdGggZD0iTTE4MDAgMHYyMTUwSDBWMGgxODAweiIvPjwvY2xpcFBhdGg+PGNsaXBQYXRoIGlkPSJiIj48cGF0aCBkPSJNLjkxLjE1NkwxMi42NDQgMTEuODlhLjUzMy41MzMgMCAxIDEtLjc1NC43NTRMOS41MDcgMTAuMjZBNS45MTQgNS45MTQgMCAwIDEgNi40IDExLjJjLTEuODAzIDAtMy4zOC0uODctNC43MjItMi4zMDJBMTAuOTMgMTAuOTMgMCAwIDEgLjQ3NyA3LjM1NmE4LjEgOC4xIDAgMCAxLS40Mi0uNzE3LjUzMy41MzMgMCAwIDEgLjAwNi0uNDkxQTEwLjM3MyAxMC4zNzMgMCAwIDEgMi40MzcgMy4xOUwuMTU3LjkxQS41MzMuNTMzIDAgMCAxIC45MS4xNTZ6bTIuMjg0IDMuNzlhOS4zMDcgOS4zMDcgMCAwIDAtMi4wNTEgMi40NTYgOS44NzQgOS44NzQgMCAwIDAgMS4zMTMgMS43NjdjMS4xNTggMS4yMzUgMi40OCAxLjk2NCAzLjkzNSAxLjk2NGE0LjgzNyA0LjgzNyAwIDAgMCAyLjM0LS42NDdMNy40OTQgOC4yNDdhMi4xMzMgMi4xMzMgMCAwIDEtMi45NC0yLjk0bC0xLjM2LTEuMzZ6TTYuNCAxLjZjMS44MDMgMCAzLjM4Ljg3IDQuNzIyIDIuMzAyYTEwLjkzIDEwLjkzIDAgMCAxIDEuMjAxIDEuNTQyIDguMSA4LjEgMCAwIDEgLjQyLjcxNy41MzMuNTMzIDAgMCAxLS4wMDYuNDkgMTAuNCAxMC40IDAgMCAxLTEuMjE0IDEuNzk0LjUzMy41MzMgMCAwIDEtLjgxNi0uNjg3Yy4zNTYtLjQyNC42NzUtLjg3OS45NS0xLjM2YTkuODc0IDkuODc0IDAgMCAwLTEuMzEzLTEuNzY3QzkuMTg2IDMuMzk2IDcuODY0IDIuNjY3IDYuNCAyLjY2N2MtLjMzNi0uMDAxLS42Ny4wMzctLjk5Ny4xMTRhLjUzMy41MzMgMCAwIDEtLjI0NC0xLjAzOUE1LjM5NSA1LjM5NSAwIDAgMSA2LjQgMS42ek01LjM0OCA2LjEwMmExLjA2NiAxLjA2NiAwIDAgMCAxLjM1IDEuMzVsLTEuMzUtMS4zNXoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBjbGlwLXBhdGg9InVybCgjYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC04MTUgLTM2NCkiPjxnIGNsaXAtcGF0aD0idXJsKCNiKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODE2LjYgMzY1LjYpIj48cGF0aCBmaWxsPSIjMzMzIiBkPSJNMCAwaDEyLjh2MTIuOEgwVjB6Ii8+PC9nPjwvZz48L3N2Zz4="
          ></image>
          <image
            v-if="eyeShow"
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImEiPjxwYXRoIGQ9Ik0xODAwIDB2MjE1MEgwVjBoMTgwMHoiLz48L2NsaXBQYXRoPjxjbGlwUGF0aCBpZD0iYiI+PHBhdGggZD0iTTYuNCAwYzEuODAzIDAgMy4zOC44NyA0LjcyMiAyLjMwMmExMC45MyAxMC45MyAwIDAgMSAxLjIwMSAxLjU0MiA4LjEgOC4xIDAgMCAxIC40Mi43MTcuNTMzLjUzMyAwIDAgMSAwIC40NzggOC4xIDguMSAwIDAgMS0uNDIuNzE3Yy0uMzQuNTI1LS43NCAxLjA1LTEuMiAxLjU0MkM5Ljc4IDguNzMgOC4yMDIgOS42IDYuNCA5LjZzLTMuMzgtLjg3LTQuNzIyLTIuMzAyQTEwLjkzIDEwLjkzIDAgMCAxIC40NzcgNS43NTZhOC4xIDguMSAwIDAgMS0uNDItLjcxNy41MzMuNTMzIDAgMCAxIDAtLjQ3OCA4LjEgOC4xIDAgMCAxIC40Mi0uNzE3Yy4zNC0uNTI1Ljc0LTEuMDUgMS4yLTEuNTQyQzMuMDIuODcgNC41OTggMCA2LjQgMHptMCAxLjA2N2MtMS40NjQgMC0yLjc4Ni43MjktMy45NDQgMS45NjRBOS44NzQgOS44NzQgMCAwIDAgMS4xNDIgNC44YTkuODc0IDkuODc0IDAgMCAwIDEuMzE0IDEuNzY5QzMuNjE0IDcuODA0IDQuOTM2IDguNTMzIDYuNCA4LjUzM3MyLjc4Ni0uNzI5IDMuOTQ0LTEuOTY0QTkuODc0IDkuODc0IDAgMCAwIDExLjY1OCA0LjhhOS44NzQgOS44NzQgMCAwIDAtMS4zMTQtMS43NjlDOS4xODYgMS43OTYgNy44NjQgMS4wNjcgNi40IDEuMDY3em0wIDEuNmEyLjEzMyAyLjEzMyAwIDEgMSAwIDQuMjY2IDIuMTMzIDIuMTMzIDAgMCAxIDAtNC4yNjZ6bTAgMS4wNjZhMS4wNjcgMS4wNjcgMCAxIDAgMCAyLjEzNCAxLjA2NyAxLjA2NyAwIDAgMCAwLTIuMTM0eiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNhKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQwMCAtMzY0KSI+PGcgY2xpcC1wYXRoPSJ1cmwoI2IpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MDEuNiAzNjcuMikiPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Ik0wIDBoMTIuOHY5LjZIMFYweiIvPjwvZz48L2c+PC9zdmc+"
          ></image>
        </view>
        <view class="icons-item">
          <image
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0iZmlsbC1jdXJyZW50IHRleHQtWyMzMzMzMzNdIj48cGF0aCBkPSJNMTEuNTU1IDUuNDUxbDMuMDczLjUzM2EuNDkuNDkgMCAwIDAgLjU2NS0uNTY5bC0uNTI4LTMuMWEuNDg4LjQ4OCAwIDAgMC0uODI4LS4yNjVsLS44NTUuODYyQTcuMDQzIDcuMDQzIDAgMCAwIDcuOTM4LjhDNC4wMDEuOC44IDQuMDMuOCA4czMuMjAxIDcuMiA3LjEzOCA3LjJjMi45MyAwIDUuNjA2LTEuODUgNi42NjEtNC42MDRhLjYwMi42MDIgMCAwIDAtLjM0LS43NzcuNTkuNTkgMCAwIDAtLjc3LjM0M0MxMi42MSAxMi40NTggMTAuMzggMTQgNy45NCAxNGMtMy4yOCAwLTUuOTUtMi42OTItNS45NS02czIuNjctNiA1Ljk1LTZjMS42MSAwIDMuMTAyLjY0MyA0LjIwMyAxLjc2bC0uODUuODU3YS40OTQuNDk0IDAgMCAwIC4yNjMuODM0eiIgZmlsbD0iIzMzMyIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+"
          />
        </view>
      </view>
      <view class="top-wrap-charts-warp">
        <view id="charts" class="charts">
          <view class="innerRing"></view>
          <qiun-data-charts
            :tooltipShow="false"
            :opts="opts"
            :loadingType="0"
            type="ring"
            :chartData="chartData"
          />
        </view>
        <view class="tips-wrap" v-if="coinList.length>0">
          <view class="tips-item">
            <view class="tips-top">
              <image :src="coinList[0].icon"></image>
              <view class="tips-top-title fz14">{{ coinList[0].currencyName }}</view>
              <view v-if="coinList[0].currencyCode" class="tips-top-tip fz12"
                >({{ coinList[0].currencyCode }})</view
              >
            </view>
            <view class="tips-bottom fz18">{{ eyeShow ? coinList[0].amount : "***" }}</view>
          </view>
          <view class="tips-item">
            <view class="tips-top">
              <image
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAKKADAAQAAAABAAAAKAAAAAB65masAAADLUlEQVRYCdWZP0wUQRTGv7kzUQwaKi+hU2hMCIU2xkIlFAoNajB2mlgarbTWaK2dsdNESzQSGtEKbYwNmhhKsRM9K4JGLQ7X75vbPY+93dudnePufORYbnbee7958/9hUFCC5xhBgBkYHKaJ4aaPLK41PgGWWWfBTGNVL1zFuCgEL7EPm7hCsDPUG3PRZd0Vgs6jjHvmJL7l1c0FGCxhEL9xjWDX+RnMazyxnsEPgt7BLtw1E/w7QzIBg0WcxR/cp51Khi3X11WUcNlM4Vk7xVLayyCAIdxNRuwp63QaTm4rsi0f8pXGkfgieIMBrOMRDZxLU+xoucETDOGiOYpfcbstEbStWcfjrsGJSIFgQJIi2QKIF7hBhdl4S7b9uyDlOyZbuthOCI25NmMipt/Zr8Z6nm2eOA1Au5T8xEd63I4J4dKQKnZjNFqC/nWx1rnew6khFbvmhk2yEQx3iFUG2G8RDo16P7SYlzGiHacewRquesMN7AcmvwLTAVDe48eoQGlLpURdfNrL4t5DwMQnYGc4fCc/Ayrzkfp+z92ifirR5CgmAjnyCtgRi1rtO/D2BLDxrphdaRmMlti1M4UtpMHJoIAF7hNJspVIqfOcu7SDi6z5QpJNY1CHTTfJAxdZ9IMcdgd0gfOHLAA4/qB1QkQg7Z6K5PjDdjWS3hEw4E+/Ctk0Sb448X24BNQyT+qtJrXsSNdFyKYxqBtYftl4z/XtmBtk8TVxzR1QTXGBLA4nTwTUvbWIWMjjjCS7Lk384HTSXtYYXEizn1mubUzbWRKkL5yck60U3vhXMmHSKqRB+u7DvOiLTWNQpPNp/nOVC/L1wXrVTV7Mlg74HRJkKWT6Pw6sNleidES/CFmi/E29iwXGXAl/V/uAsRqyWJQGoL1FMVfCvu/d1iffytc0JZUagMK191GDWz2LIn0334ktUxzGph8WMce2dDe7oPzMFM6bWA9uiaAlVoUhXGBXK6vVHZEvJY9icHJul5kkChvJep5GKbjUekm6ucsEpCF1CreT4GQn07HN1/QwgZkJqFb0dQpYgJHYFImyEIAu+mNRec7n9iXRkwC69W+IvwVuGBARqAHRAAAAAElFTkSuQmCC"
              ></image>
              <view class="tips-top-title fz14">优惠总金额</view>
              <view class="tips-top-tip fz12"></view>
            </view>
            <view class="tips-bottom fz18">{{ eyeShow ? 0 : "***" }} </view>
          </view>
        </view>
      </view>
      <view class="top-wrap-btn-wrap">
        <view @click="handleGoCharge" class="top-wrap-btn">
          <image
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0xOCAxOGgxLjh2LTQuOGgyLjRWMThIMjRsLTMgNC44LTMtNC44ek0zLjA3IDIxLjZBMy4wNDUgMy4wNDUgMCAwIDEgMCAxOC41ODNWNS40MThBMy4wNDUgMy4wNDUgMCAwIDEgMy4wNyAyLjRoMTcuODZBMy4wNDQgMy4wNDQgMCAwIDEgMjQgNS40MTh2Ni43NDVoLTEuNjhWOUgxLjY3NHY5LjU4M2ExLjM4NSAxLjM4NSAwIDAgMCAxLjM5NiAxLjM3MmgxMi4yNFYyMS42SDMuMDd6TTIyLjMyIDcuOFY1LjQxOGExLjM4NCAxLjM4NCAwIDAgMC0xLjM5Ni0xLjM3MkgzLjA3YTEuMzg0IDEuMzg0IDAgMCAwLTEuMzk2IDEuMzcyVjcuOEgyMi4zMnpNMTMuMiAxMnYtMS4yaDMuNlYxMmgtMy42em0tNC44IDB2LTEuMkgxMlYxMkg4LjR6bS00LjggMHYtMS4yaDMuNlYxMkgzLjZ6IiBmaWxsPSIjMzMzIi8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTggMThoMS44di00LjhoMi40VjE4SDI0bC0zIDQuOHoiLz48L2c+PC9zdmc+"
          ></image>
          <view class="top-wrap-btn-text fz13">充值</view>
        </view>
        <!-- <view class="top-wrap-btn">
          <image src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PHRpdGxlPjBFRjUxRkE1LTVCNEEtNDk5QS05NzkwLTIzN0MwRkM5Mjc4MTwvdGl0bGU+PGcgaWQ9IjUuMTktXHU5MzIyXHU1MzA1IiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48ZyBpZD0iNS4xOS4wLVx1OTMyMlx1NTMwNV9cdTZDRDVcdTVFNjMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xMzAuMDAwMDAwLCAtMjgzLjAwMDAwMCkiPjxnIGlkPSJHcm91cCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzAuMDAwMDAwLCAyNzkuMDAwMDAwKSI+PGcgaWQ9Ikdyb3VwLTEyIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MC4wMDAwMDAsIDAuMDAwMDAwKSI+PGcgaWQ9IiRvdXRwdXQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwLjAwMDAwMCwgNC4wMDAwMDApIj48cGF0aCBkPSJNMTkuOCwyMS42IEwxOS44LDE4IEwxOCwxOCBMMjEsMTMuMiBMMjQsMTggTDIyLjIsMTggTDIyLjIsMjEuNiBMMTkuOCwyMS42IFogTTMuMDY5NiwyMS42MDAxMDc2IEMxLjM4OTEzMDA2LDIxLjYxMzk3OTEgMC4wMTUxNzcyMzI4LDIwLjI2MzY1OTUgMCwxOC41ODMyIEwwLDUuNDE4IEMwLjAxNDUxODg4NTIsMy43MzcwNzAxOSAxLjM4ODY2NTYsMi4zODYwMjI4OSAzLjA2OTYsMi4zOTk4ODQ0MyBMMjAuOTMwNCwyLjM5OTg4NDQzIEMyMS43Mzc3MjIsMi4zOTI5Njg3MiAyMi41MTQ3NTE1LDIuNzA3MDMwMTggMjMuMDkwNDU0MywzLjI3MzA1NTQzIEMyMy42NjYxNTcyLDMuODM5MDgwNjcgMjMuOTkzMzQ1MSw0LjYxMDY3NDc3IDI0LDUuNDE4IEwyNCwxMi4xNjMyIEwyMi4zMiwxMi4xNjMyIEwyMi4zMiw5IEwxLjY3NCw5IEwxLjY3NCwxOC41ODMyIEMxLjY4MTI1ODEyLDE5LjM0NzA3MzQgMi4zMDU3MTU2NywxOS45NjA3OTIyIDMuMDY5NiwxOS45NTQ4IEwxNS4zMDk2LDE5Ljk1NDggTDE1LjMwOTYsMjEuNjAwMTA3NiBMMy4wNjk2LDIxLjYwMDEwNzYgWiBNMjIuMzIsNy44IEwyMi4zMiw1LjQxOCBDMjIuMzE2ODMxMiw1LjA1MTA0MjExIDIyLjE2ODAxMTYsNC43MDAzNzQyNiAyMS45MDYyODI4LDQuNDQzMTQ2NCBDMjEuNjQ0NTU0LDQuMTg1OTE4NTQgMjEuMjkxMzU3Niw0LjA0MzIwMzU2IDIwLjkyNDQsNC4wNDY0IEwzLjA2OTYsNC4wNDY0IEMyLjcwMjY0MjM1LDQuMDQzMjAzNTYgMi4zNDk0NDYwMiw0LjE4NTkxODU0IDIuMDg3NzE3MjMsNC40NDMxNDY0IEMxLjgyNTk4ODQ0LDQuNzAwMzc0MjYgMS42NzcxNjg4Myw1LjA1MTA0MjExIDEuNjc0LDUuNDE4IEwxLjY3NCw3LjggTDIyLjMyLDcuOCBaIE0xMy4yLDEyIEwxMy4yLDEwLjggTDE2LjgsMTAuOCBMMTYuOCwxMiBMMTMuMiwxMiBaIE04LjQsMTIgTDguNCwxMC44IEwxMiwxMC44IEwxMiwxMiBMOC40LDEyIFogTTMuNiwxMiBMMy42LDEwLjggTDcuMiwxMC44IEw3LjIsMTIgTDMuNiwxMiBaIiBmaWxsPSIjMzMzMzMzIi8+PHBvbHlnb24gaWQ9Ik1hc2stcGF0aCIgZmlsbD0iY3VycmVudENvbG9yIiBwb2ludHM9IjE5LjggMjEuNiAxOS44IDE4IDE4IDE4IDIxIDEzLjIgMjQgMTggMjIuMiAxOCAyMi4yIDIxLjYiLz48L2c+PC9nPjwvZz48L2c+PC9nPjwvc3ZnPg=="></image>
          <view class="top-wrap-btn-text fz13">提现</view>
        </view> -->
        <view class="top-wrap-btn">
          <image
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PHRpdGxlPkI3NEUxMzRDLUIxMDAtNDUwMi05OUIwLTY3RTY5NzU4RDg1NDwvdGl0bGU+PGcgaWQ9IjUuMTktXHU5MzIyXHU1MzA1IiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48ZyBpZD0iNS4xOS4xLVx1OTMyMlx1NTMwNV9cdTY1NzhcdTVCNTdcdThDQThcdTVFNjMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMjEuMDAwMDAwLCAtMjg4LjAwMDAwMCkiPjxnIGlkPSJHcm91cC0yIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMTMuMDAwMDAwLCAyODguMDAwMDAwKSI+PGcgaWQ9IiRhZGRyZXNzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4LjAwMDAwMCwgMC4wMDAwMDApIj48cGF0aCBkPSJNMTIuODM3MjA5MywxMi42ODU3MTQzIEMxMy4yMDY5MjA5LDEyLjY4NTcxNDMgMTMuNTA2OTc2NywxMi45OTI5MTQzIDEzLjUwNjk3NjcsMTMuMzcxNDI4NiBMMTMuNTA2OTc2NywxNi40NTcxNDI5IEMxMy41MDY5NzY3LDE3LjIxMzQ4NTcgMTIuOTA2MTk1MywxNy44Mjg1NzE0IDEyLjE2NzQ0MTksMTcuODI4NTcxNCBMMTEuMTYyNzkwNywxNy44Mjg1NzE0IEwxMS4xNjI3OTA3LDE4LjUxNDI4NTcgQzExLjE2Mjc5MDcsMTguODkyOCAxMC44NjI3MzQ5LDE5LjIgMTAuNDkzMDIzMywxOS4yIEMxMC4xMjMzMTE2LDE5LjIgOS44MjMyNTU4MSwxOC44OTI4IDkuODIzMjU1ODEsMTguNTE0Mjg1NyBMOS44MjMyNTU4MSwxNy44Mjg1NzE0IEM5LjgyMzI1NTgxLDE3LjA3MjIyODYgMTAuNDI0MDM3MiwxNi40NTcxNDI5IDExLjE2Mjc5MDcsMTYuNDU3MTQyOSBMMTIuMTY3NDQxOSwxNi40NTcxNDI5IEwxMi4xNjc0NDE5LDEzLjM3MTQyODYgQzEyLjE2NzQ0MTksMTIuOTkyOTE0MyAxMi40Njc0OTc3LDEyLjY4NTcxNDMgMTIuODM3MjA5MywxMi42ODU3MTQzIFogTTguNDgzNzIwOTMsMTUuMDg1NzE0MyBDOC44NTM0MzI1NiwxNS4wODU3MTQzIDkuMTUzNDg4MzcsMTUuMzkyOTE0MyA5LjE1MzQ4ODM3LDE1Ljc3MTQyODYgTDkuMTUzNDg4MzcsMTguNTE0Mjg1NyBDOS4xNTM0ODgzNywxOC44OTI4IDguODUzNDMyNTYsMTkuMiA4LjQ4MzcyMDkzLDE5LjIgTDUuODA0NjUxMTYsMTkuMiBDNS40MzQ5Mzk1MywxOS4yIDUuMTM0ODgzNzIsMTguODkyOCA1LjEzNDg4MzcyLDE4LjUxNDI4NTcgTDUuMTM0ODgzNzIsMTUuNzcxNDI4NiBDNS4xMzQ4ODM3MiwxNS4zOTI5MTQzIDUuNDM0OTM5NTMsMTUuMDg1NzE0MyA1LjgwNDY1MTE2LDE1LjA4NTcxNDMgWiBNMTguNTMwMjMyNiwxNS4wODU3MTQzIEMxOC44OTk5NDQyLDE1LjA4NTcxNDMgMTkuMiwxNS4zOTI5MTQzIDE5LjIsMTUuNzcxNDI4NiBMMTkuMiwxOC41MTQyODU3IEMxOS4yLDE4Ljg5MjggMTguODk5OTQ0MiwxOS4yIDE4LjUzMDIzMjYsMTkuMiBMMTUuODUxMTYyOCwxOS4yIEMxNS40ODE0NTEyLDE5LjIgMTUuMTgxMzk1MywxOC44OTI4IDE1LjE4MTM5NTMsMTguNTE0Mjg1NyBMMTUuMTgxMzk1MywxNS43NzE0Mjg2IEMxNS4xODEzOTUzLDE1LjM5MjkxNDMgMTUuNDgxNDUxMiwxNS4wODU3MTQzIDE1Ljg1MTE2MjgsMTUuMDg1NzE0MyBaIE03LjgxMzk1MzQ5LDE2LjQ1NzE0MjkgTDYuNDc0NDE4NiwxNi40NTcxNDI5IEw2LjQ3NDQxODYsMTcuODI4NTcxNCBMNy44MTM5NTM0OSwxNy44Mjg1NzE0IEw3LjgxMzk1MzQ5LDE2LjQ1NzE0MjkgWiBNMTcuODYwNDY1MSwxNi40NTcxNDI5IEwxNi41MjA5MzAyLDE2LjQ1NzE0MjkgTDE2LjUyMDkzMDIsMTcuODI4NTcxNCBMMTcuODYwNDY1MSwxNy44Mjg1NzE0IEwxNy44NjA0NjUxLDE2LjQ1NzE0MjkgWiBNMTUuODUxMTYyOCw5Ljk0Mjg1NzE0IEMxNi41ODk5MTYzLDkuOTQyODU3MTQgMTcuMTkwNjk3NywxMC41NTc5NDI5IDE3LjE5MDY5NzcsMTEuMzE0Mjg1NyBMMTcuMTkwNjk3NywxMi4zNDI4NTcxIEwxOC41MzAyMzI2LDEyLjM0Mjg1NzEgQzE4Ljg5OTk0NDIsMTIuMzQyODU3MSAxOS4yLDEyLjY1MDA1NzEgMTkuMiwxMy4wMjg1NzE0IEMxOS4yLDEzLjQwNzA4NTcgMTguODk5OTQ0MiwxMy43MTQyODU3IDE4LjUzMDIzMjYsMTMuNzE0Mjg1NyBMMTcuMTkwNjk3NywxMy43MTQyODU3IEMxNi40NTE5NDQyLDEzLjcxNDI4NTcgMTUuODUxMTYyOCwxMy4wOTkyIDE1Ljg1MTE2MjgsMTIuMzQyODU3MSBMMTUuODUxMTYyOCwxMS4zMTQyODU3IEwxMy44NDE4NjA1LDExLjMxNDI4NTcgQzEzLjQ3MjE0ODgsMTEuMzE0Mjg1NyAxMy4xNzIwOTMsMTEuMDA3MDg1NyAxMy4xNzIwOTMsMTAuNjI4NTcxNCBDMTMuMTcyMDkzLDEwLjI1MDA1NzEgMTMuNDcyMTQ4OCw5Ljk0Mjg1NzE0IDEzLjg0MTg2MDUsOS45NDI4NTcxNCBMMTUuODUxMTYyOCw5Ljk0Mjg1NzE0IFogTTEyLjgzNzIwOTMsNC44IEMxMy4yMDY5MjA5LDQuOCAxMy41MDY5NzY3LDUuMTA3MiAxMy41MDY5NzY3LDUuNDg1NzE0MjkgTDEzLjUwNjk3NjcsOC4yMjg1NzE0MyBDMTMuNTA2OTc2Nyw4Ljk4NDkxNDI5IDEyLjkwNjE5NTMsOS42IDEyLjE2NzQ0MTksOS42IEwxMS4xNjI3OTA3LDkuNiBMMTEuMTYyNzkwNywxMS42NTcxNDI5IEMxMS4xNjI3OTA3LDEyLjQxMzQ4NTcgMTAuNTYyMDA5MywxMy4wMjg1NzE0IDkuODIzMjU1ODEsMTMuMDI4NTcxNCBMOS4xNTM0ODgzNywxMy4wMjg1NzE0IEM4Ljc4Mzc3Njc0LDEzLjAyODU3MTQgOC40ODM3MjA5MywxMi43MjEzNzE0IDguNDgzNzIwOTMsMTIuMzQyODU3MSBDOC40ODM3MjA5MywxMS45NjQzNDI5IDguNzgzNzc2NzQsMTEuNjU3MTQyOSA5LjE1MzQ4ODM3LDExLjY1NzE0MjkgTDkuODIzMjU1ODEsMTEuNjU3MTQyOSBMOS44MjMyNTU4MSw5LjYgQzkuODIzMjU1ODEsOC44NDM2NTcxNCAxMC40MjQwMzcyLDguMjI4NTcxNDMgMTEuMTYyNzkwNyw4LjIyODU3MTQzIEwxMi4xNjc0NDE5LDguMjI4NTcxNDMgTDEyLjE2NzQ0MTksNS40ODU3MTQyOSBDMTIuMTY3NDQxOSw1LjEwNzIgMTIuNDY3NDk3Nyw0LjggMTIuODM3MjA5Myw0LjggWiBNNy40NzkwNjk3NywxMS42NTcxNDI5IEM3Ljg0ODc4MTQsMTEuNjU3MTQyOSA4LjE0ODgzNzIxLDExLjk2NDM0MjkgOC4xNDg4MzcyMSwxMi4zNDI4NTcxIEM4LjE0ODgzNzIxLDEyLjcyMTM3MTQgNy44NDg3ODE0LDEzLjAyODU3MTQgNy40NzkwNjk3NywxMy4wMjg1NzE0IEw1LjQ2OTc2NzQ0LDEzLjAyODU3MTQgQzUuMTAwMDU1ODEsMTMuMDI4NTcxNCA0LjgsMTIuNzIxMzcxNCA0LjgsMTIuMzQyODU3MSBDNC44LDExLjk2NDM0MjkgNS4xMDAwNTU4MSwxMS42NTcxNDI5IDUuNDY5NzY3NDQsMTEuNjU3MTQyOSBMNy40NzkwNjk3NywxMS42NTcxNDI5IFogTTguNDgzNzIwOTMsNC44IEM4Ljg1MzQzMjU2LDQuOCA5LjE1MzQ4ODM3LDUuMTA3MiA5LjE1MzQ4ODM3LDUuNDg1NzE0MjkgTDkuMTUzNDg4MzcsOC4yMjg1NzE0MyBDOS4xNTM0ODgzNyw4LjYwNzA4NTcxIDguODUzNDMyNTYsOC45MTQyODU3MSA4LjQ4MzcyMDkzLDguOTE0Mjg1NzEgTDUuODA0NjUxMTYsOC45MTQyODU3MSBDNS40MzQ5Mzk1Myw4LjkxNDI4NTcxIDUuMTM0ODgzNzIsOC42MDcwODU3MSA1LjEzNDg4MzcyLDguMjI4NTcxNDMgTDUuMTM0ODgzNzIsNS40ODU3MTQyOSBDNS4xMzQ4ODM3Miw1LjEwNzIgNS40MzQ5Mzk1Myw0LjggNS44MDQ2NTExNiw0LjggTDguNDgzNzIwOTMsNC44IFogTTE4LjUzMDIzMjYsNC44IEMxOC44OTk5NDQyLDQuOCAxOS4yLDUuMTA3MiAxOS4yLDUuNDg1NzE0MjkgTDE5LjIsOC4yMjg1NzE0MyBDMTkuMiw4LjYwNzA4NTcxIDE4Ljg5OTk0NDIsOC45MTQyODU3MSAxOC41MzAyMzI2LDguOTE0Mjg1NzEgTDE1Ljg1MTE2MjgsOC45MTQyODU3MSBDMTUuNDgxNDUxMiw4LjkxNDI4NTcxIDE1LjE4MTM5NTMsOC42MDcwODU3MSAxNS4xODEzOTUzLDguMjI4NTcxNDMgTDE1LjE4MTM5NTMsNS40ODU3MTQyOSBDMTUuMTgxMzk1Myw1LjEwNzIgMTUuNDgxNDUxMiw0LjggMTUuODUxMTYyOCw0LjggWiBNNy44MTM5NTM0OSw2LjE3MTQyODU3IEw2LjQ3NDQxODYsNi4xNzE0Mjg1NyBMNi40NzQ0MTg2LDcuNTQyODU3MTQgTDcuODEzOTUzNDksNy41NDI4NTcxNCBMNy44MTM5NTM0OSw2LjE3MTQyODU3IFogTTE3Ljg2MDQ2NTEsNi4xNzE0Mjg1NyBMMTYuNTIwOTMwMiw2LjE3MTQyODU3IEwxNi41MjA5MzAyLDcuNTQyODU3MTQgTDE3Ljg2MDQ2NTEsNy41NDI4NTcxNCBMMTcuODYwNDY1MSw2LjE3MTQyODU3IFoiIGlkPSJDb21iaW5lZC1TaGFwZSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTTIuMDMwNzY5MjMsNy4xODE1Mzg0NiBDMS41NzE4NTIzMSw3LjE4MTUzODQ2IDEuMiw2LjgwOTY4NjE1IDEuMiw2LjM1MDc2OTIzIEwxLjIsMy42NzYzNTY5MiBDMS4yLDIuMzEwOTA0NjIgMi4zMjg4NDkyMywxLjIgMy43MTY1NjYxNSwxLjIgTDYuMzUwNzY5MjMsMS4yIEM2LjgwOTY4NjE1LDEuMiA3LjE4MTUzODQ2LDEuNTcxODUyMzEgNy4xODE1Mzg0NiwyLjAzMDc2OTIzIEM3LjE4MTUzODQ2LDIuNDg5Njg2MTUgNi44MDk2ODYxNSwyLjg2MTUzODQ2IDYuMzUwNzY5MjMsMi44NjE1Mzg0NiBMMy43MTY1NjYxNSwyLjg2MTUzODQ2IEMzLjI0NTAyMTU0LDIuODYxNTM4NDYgMi44NjE1Mzg0NiwzLjIyNzA3NjkyIDIuODYxNTM4NDYsMy42NzYzNTY5MiBMMi44NjE1Mzg0Niw2LjM1MDc2OTIzIEMyLjg2MTUzODQ2LDYuODA5Njg2MTUgMi40ODk2ODYxNSw3LjE4MTUzODQ2IDIuMDMwNzY5MjMsNy4xODE1Mzg0NiBNMjEuOTY5MjMwOCw3LjE4MTUzODQ2IEMyMS41MTAzMTM4LDcuMTgxNTM4NDYgMjEuMTM4NDYxNSw2LjgwOTY4NjE1IDIxLjEzODQ2MTUsNi4zNTA3NjkyMyBMMjEuMTM4NDYxNSwzLjcxNjU2NjE1IEMyMS4xMzg0NjE1LDMuMjQ1MDIxNTQgMjAuNzcyOTIzMSwyLjg2MTUzODQ2IDIwLjMyMzY0MzEsMi44NjE1Mzg0NiBMMTcuNjQ5MjMwOCwyLjg2MTUzODQ2IEMxNy4xOTAzMTM4LDIuODYxNTM4NDYgMTYuODE4NDYxNSwyLjQ4OTY4NjE1IDE2LjgxODQ2MTUsMi4wMzA3NjkyMyBDMTYuODE4NDYxNSwxLjU3MTg1MjMxIDE3LjE5MDMxMzgsMS4yIDE3LjY0OTIzMDgsMS4yIEwyMC4zMjM2NDMxLDEuMiBDMjEuNjg5MDk1NCwxLjIgMjIuOCwyLjMyODg0OTIzIDIyLjgsMy43MTY1NjYxNSBMMjIuOCw2LjM1MDc2OTIzIEMyMi44LDYuODA5Njg2MTUgMjIuNDI4MTQ3Nyw3LjE4MTUzODQ2IDIxLjk2OTIzMDgsNy4xODE1Mzg0NiBNMjAuMjgzMzY3NCwyMi44IEwxNy42NDkxNjQzLDIyLjggQzE3LjE5MDI0NzQsMjIuOCAxNi44MTgzOTUxLDIyLjQyODE0NzcgMTYuODE4Mzk1MSwyMS45NjkyMzA4IEMxNi44MTgzOTUxLDIxLjUxMDMxMzggMTcuMTkwMjQ3NCwyMS4xMzg0NjE1IDE3LjY0OTE2NDMsMjEuMTM4NDYxNSBMMjAuMjgzMzY3NCwyMS4xMzg0NjE1IEMyMC43NTQ5MTIsMjEuMTM4NDYxNSAyMS4xMzgzOTUxLDIwLjc3MjkyMzEgMjEuMTM4Mzk1MSwyMC4zMjM2NDMxIEwyMS4xMzgzOTUxLDE3LjY0OTIzMDggQzIxLjEzODM5NTEsMTcuMTkwMzEzOCAyMS41MTAyNDc0LDE2LjgxODQ2MTUgMjEuOTY5MTY0MywxNi44MTg0NjE1IEMyMi40MjgwODEyLDE2LjgxODQ2MTUgMjIuNzk5OTMzNSwxNy4xOTAzMTM4IDIyLjc5OTkzMzUsMTcuNjQ5MjMwOCBMMjIuNzk5OTMzNSwyMC4zMjM2NDMxIEMyMi43OTk5MzM1LDIxLjY4OTA5NTQgMjEuNjcxMDg0MywyMi44IDIwLjI4MzM2NzQsMjIuOCBNNi4zNTA3NjkyMywyMi44IEwzLjY3NjM1NjkyLDIyLjggQzIuMzEwOTA0NjIsMjIuOCAxLjIsMjEuNjcxMTUwOCAxLjIsMjAuMjgzNDMzOCBMMS4yLDE3LjY0OTIzMDggQzEuMiwxNy4xOTAzMTM4IDEuNTcxODUyMzEsMTYuODE4NDYxNSAyLjAzMDc2OTIzLDE2LjgxODQ2MTUgQzIuNDg5Njg2MTUsMTYuODE4NDYxNSAyLjg2MTUzODQ2LDE3LjE5MDMxMzggMi44NjE1Mzg0NiwxNy42NDkyMzA4IEwyLjg2MTUzODQ2LDIwLjI4MzQzMzggQzIuODYxNTM4NDYsMjAuNzU0OTc4NSAzLjIyNzA3NjkyLDIxLjEzODQ2MTUgMy42NzYzNTY5MiwyMS4xMzg0NjE1IEw2LjM1MDc2OTIzLDIxLjEzODQ2MTUgQzYuODA5Njg2MTUsMjEuMTM4NDYxNSA3LjE4MTUzODQ2LDIxLjUxMDMxMzggNy4xODE1Mzg0NiwyMS45NjkyMzA4IEM3LjE4MTUzODQ2LDIyLjQyODE0NzcgNi44MDk2ODYxNSwyMi44IDYuMzUwNzY5MjMsMjIuOCIgaWQ9IkNvbWJpbmVkLVNoYXBlIiBmaWxsPSIjNjY2NjY2Ii8+PC9nPjwvZz48L2c+PC9nPjwvc3ZnPg=="
          ></image>
          <view class="top-wrap-btn-text fz13">地址</view>
        </view>
        <view class="top-wrap-btn">
          <image
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PHRpdGxlPkI5MUZBNzI0LTNBQjUtNEZCNi05RUQ3LTM0QzMxNkQzMjUyMjwvdGl0bGU+PGcgaWQ9IjUuMTktXHU5MzIyXHU1MzA1IiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48ZyBpZD0iNS4xOS4wLVx1OTMyMlx1NTMwNV9cdTZDRDVcdTVFNjMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMTAuMDAwMDAwLCAtMjgzLjAwMDAwMCkiPjxnIGlkPSJHcm91cCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzAuMDAwMDAwLCAyNzkuMDAwMDAwKSI+PGcgaWQ9Ikdyb3VwLTE0IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNzAuMDAwMDAwLCAwLjAwMDAwMCkiPjxnIGlkPSJkaXZpZGVuZC0iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwLjAwMDAwMCwgNC4wMDAwMDApIj48cGF0aCBkPSJNMTIsMS4yIEMxNy45NjQ2NzUzLDEuMiAyMi44LDYuMDM1MzI0NyAyMi44LDEyIEMyMi44LDE3Ljk2NDY3NTMgMTcuOTY0Njc1MywyMi44IDEyLDIyLjggQzYuMDM1MzI0NywyMi44IDEuMiwxNy45NjQ2NzUzIDEuMiwxMiBDMS4yLDYuMDM1MzI0NyA2LjAzNTMyNDcsMS4yIDEyLDEuMiBaIE0xMiwzIEM3LjAyOTQzNzI1LDMgMyw3LjAyOTQzNzI1IDMsMTIgQzMsMTYuOTcwNTYyNyA3LjAyOTQzNzI1LDIxIDEyLDIxIEMxNi45NzA1NjI3LDIxIDIxLDE2Ljk3MDU2MjcgMjEsMTIgQzIxLDcuMDI5NDM3MjUgMTYuOTcwNTYyNywzIDEyLDMgWiIgaWQ9Ik92YWwiIGZpbGw9IiMzMzMzMzMiLz48cG9seWdvbiBpZD0iUGF0aCIgZmlsbD0iY3VycmVudENvbG9yIiBwb2ludHM9IjEyIDE0LjkxNTM2ODQgMTQuOTY2NCAxNi44IDE0LjE3OTIgMTMuMjQ4IDE2LjggMTAuODU4MTA1MyAxMy4zNDg4IDEwLjU0OTg5NDcgMTIgNy4yIDEwLjY1MTIgMTAuNTQ5ODk0NyA3LjIgMTAuODU4MTA1MyA5LjgyMDggMTMuMjQ4IDkuMDMzNiAxNi44Ii8+PC9nPjwvZz48L2c+PC9nPjwvZz48L3N2Zz4="
          >
          </image>
          <view class="top-wrap-btn-text fz13">兑换</view>
        </view>
      </view>
    </view>
    <view class="bottom-wrap">
      <view class="bottom-controll">
        <view class="text fz12">我的货币</view>
        <view @click="handleGoEdit" class="btn">
          <image
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTEuNiAyLjkzMWwtOCA4VjEzaDIuMDY5bDgtOEwxMS42IDIuOTMxek0xNy4yIDE3YS44LjggMCAxMTAgMS42SDIuOGEuOC44IDAgMTEwLTEuNnpNMTIuMTY2IDEuMjM0bDMuMiAzLjJhLjguOCAwIDAxMCAxLjEzMmwtOC44IDguOEEuOC44IDAgMDE2IDE0LjZIMi44YS44LjggMCAwMS0uOC0uOHYtMy4yYS44LjggMCAwMS4yMzQtLjU2Nmw4LjgtOC44YS44LjggMCAwMTEuMTMyIDB6IiBmaWxsPSIjNjY2IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4="
          ></image>
        </view>
      </view>
      <view class="coins-wrap">
        <transition-group>
          <view class="coins-item" v-for="(child, i) in filterList" :key="child.currencyName">
            <view v-show="child.active" class="coins-item-lLine"></view>
            <view v-show="child.active" class="coins-item-rLine"></view>
            <view class="coins-item-content">
              <view class="coins-item-content-l">
                <image :src="child.icon"></image>
                <view class="coins-item-content-l-tip">
                  <view class="tip-top fz12">
                    {{ child.currencyName }}
                    <view v-if="child.currencyCode" class="tip-top-tips fz12"
                      >({{ child.currencyCode }})
                    </view>
                  </view>
                  <view class="tip-bottom fz12">{{ eyeShow ? child.amount : "***" }}</view>
                </view>
              </view>
              <view class="coins-item-content-r">
                <view @click="handleModalShow(i, child)" class="switch-mask"></view>
                <switch :checked="child.active" style="transform: scale(0.85)" />
              </view>
            </view>
          </view>
        </transition-group>
        <view @click="handleGoAdd" class="add-btn fz17">新增货币</view>
      </view>
    </view>
    <common-modal title="启用货币" :show.sync="modalShow">
      <template v-slot:body>
        <view class="modal-body-text fz17"
          >{{ holderCoin.currencyName
          }}<view class="modal-body-tip">{{
            holderCoin.currencyCode ? `(${holderCoin.currencyCode})` : ""
          }}</view></view
        >
      </template>
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <view v-loading="isLoading" @click="handleSetCoin" class="modal-footer-btn fz17"
            >确定</view
          >
          <view @click="modalShow = false" class="modal-footer-btn op fz17">取消</view>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestUserCoinList, requestUserCurrentCoin } from "../../../../api/pocket.js";
export default {
  data() {
    return {
      eyeShow: true,
      chartData: {},
      opts: {
        background: "rgba(5,5,255,0.5)",
        tooltip: { showBox: false },
        rotate: false,
        rotateLock: false,
        color: [
          "#1890FF",
          "#91CB74",
          "#FAC858",
          "#EE6666",
          "#73C0DE",
          "#3CA272",
          "#FC8452",
          "#9A60B4",
          "#ea7ccc",
        ],
        padding: [7, 7, 7, 7],
        dataLabel: false,
        enableScroll: false,
        legend: {
          show: false,
          position: "top",
          lineHeight: 35,
        },
        title: { show: false, name: "", fontSize: 15, color: "#666666" },
        subtitle: {
          show: false,
          name: "",
          fontSize: 25,
          color: "#7cb5ec",
        },
        extra: {
          ring: {
            ringWidth: 20,
            activeOpacity: 0,
            activeRadius: 0,
            offsetAngle: 0,
            labelWidth: 0,
            border: true,
            borderWidth: 1,
            borderColor: "#FFFFFF",
          },
        },
      },
      modalShow: false,
      holderCoin: {},
      coinList: [],
      isLoading: false,
    };
  },
  mounted() {
    // this.getServerData();
    // this.handleInitCoin();
  },
  onShow() {
    this.handleRequestCoinList();
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    filterList() {
      return this.coinList.filter((item) => item.display);
    },
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    handleRequestCoinList() {
      requestUserCoinList({ language: this.userInfo.language, userId: this.userInfo.id }).then(
        (res) => {
          const { code, data } = res;
          if (code != 200) return;
          this.coinList = data;
          const filterArray = data.filter((item) => item.amount != "0");

          this.handlerSetChart(filterArray);
          this.$store.commit("pocket/SET_COIN_LIST", data);
        }
      );
    },
    handlerSetChart(payload) {
      payload.map((item) => {
        item.name = item.currencyName;
        item.value = Number(item.amount);
        item.labelShow = false;
      });
      let res = {
        series: [
          {
            data: payload,
          },
        ],
      };
      this.chartData = JSON.parse(JSON.stringify(res));
    },
    handleModalShow(index, payload) {
      if (index == 0) return;
      this.holderCoin = this.coinList[index];
      this.modalShow = true;
    },
    handleSetCoin() {
      this.isLoading = true;
      requestUserCurrentCoin({ currency: this.holderCoin.currencyCode }).then((res) => {
        this.isLoading = false;
        this.modalShow = false;
        const { code } = res;
        if (code != 200) return;
        this.handleRequestCoinList();
      });
    },
    handleGoAdd() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/addCoin/addCoin",
      });
    },
    handleGoEdit() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/editCoin/editCoin",
      });
    },
    handleGoCharge() {
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/pocket/chargeCoin/chargeCoin",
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
  .hold {
    height: 400upx;
    width: 100%;
  }

  .top-wrap {
    display: flex;
    flex-direction: column;
    background-color: $uni-bg-color;
    width: 100%;
    padding-top: 10upx;
    padding-bottom: 40upx;
    border-bottom-left-radius: 40upx;
    border-bottom-right-radius: 40upx;
    .top-wrap-icons {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 20upx;
      box-sizing: border-box;
      .icons-item {
        height: 40upx;
        width: 40upx;
        background-color: rgba(238, 238, 238, 0.9);
        border-radius: 20upx;
        display: flex;
        align-items: center;
        justify-content: center;
        image {
          width: 32upx;
          height: 32upx;
        }
      }
      .icons-item:last-of-type {
        margin-left: 20upx;
      }
    }
    .top-wrap-charts-warp {
      padding-left: 70upx;
      display: flex;
      align-items: center;
      .charts {
        width: 250upx;
        height: 250upx;
        background-color: rgba(232, 244, 255, 0.8);
        border-radius: 300upx;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tips-wrap {
        display: flex;
        flex-direction: column;
        margin-left: 40upx;
        .tips-item {
          display: flex;
          flex-direction: column;
          .tips-top {
            display: flex;
            align-items: center;
            image {
              width: 40upx;
              height: 40upx;
            }
            .tips-top-title {
              color: rgba(187, 187, 187, 1);
              font-weight: 600;
              margin-left: 14upx;
            }
            .tips-top-tip {
              color: rgba(187, 187, 187, 1);
              margin-left: 12upx;
            }
          }
          .tips-bottom {
            margin-top: 6upx;
            font-weight: 600;
            padding-left: 50upx;
          }
        }
        .tips-item:last-of-type {
          margin-top: 8upx;
        }
      }
    }
    .top-wrap-btn-wrap {
      display: flex;
      align-items: center;
      justify-content: space-around;
      margin-top: 45upx;
      .top-wrap-btn {
        display: flex;
        flex-direction: column;
        image {
          width: 50upx;
          height: 50upx;
          margin-bottom: 8upx;
        }
      }
    }
  }
  .bottom-wrap {
    display: flex;
    border-radius: 40upx;
    background-color: $uni-bg-color;
    margin: 20upx;
    flex-direction: column;
    .bottom-controll {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 40upx;
      height: 116upx;
      justify-content: space-between;
      box-sizing: border-box;
      .text {
        font-weight: bolder;
      }
      .btn {
        height: 100%;
        padding: 0 20upx;
        padding-right: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        image {
          width: 40upx;
          height: 40upx;
        }
      }
    }
    .coins-wrap {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding-bottom: 60upx;
      .coins-item {
        position: relative;
        height: 122upx;
        display: flex;
        align-items: center;
        width: 100%;
        .coins-item-content {
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding-left: 40upx;
          padding-right: 20upx;
          box-sizing: border-box;
          .coins-item-content-l {
            display: flex;
            align-items: center;
            image {
              width: 60upx;
              height: 60upx;
            }
            .coins-item-content-l-tip {
              margin-left: 15upx;
              display: flex;
              flex-direction: column;
              .tip-top {
                display: flex;
                align-items: center;
                font-weight: 600;
                .tip-top-tips {
                  font-weight: 500;
                  margin-left: 8upx;
                  color: rgba(153, 153, 153, 1);
                }
              }
              .tip-bottom {
                margin-top: 6upx;
              }
            }
          }
          .coins-item-content-r {
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            .switch-mask {
              width: 100%;
              height: 100%;
              position: absolute;
              left: 0;
              top: 0;
              z-index: 99;
            }
          }
        }
        .coins-item-lLine {
          background-color: rgb(113, 245, 180);
          border-bottom-left-radius: 4px;
          border-top-left-radius: 4px;
          position: absolute;
          left: -10upx;
          height: 100%;
          width: 10upx;
        }
        .coins-item-rLine {
          background-color: rgb(113, 245, 180);
          border-bottom-right-radius: 4px;
          border-top-right-radius: 4px;
          position: absolute;
          right: -10upx;
          height: 100%;
          width: 10upx;
        }
      }
      .add-btn {
        background-color: #4c9eea;
        color: white;
        text-align: center;
        border-radius: 20upx;
        padding: 20upx 0;
        width: 95%;
        margin: 0 auto;
        margin-top: 50upx;
      }
    }
  }
}
.v-move {
  transition: all 0.3s ease;
}
</style>
