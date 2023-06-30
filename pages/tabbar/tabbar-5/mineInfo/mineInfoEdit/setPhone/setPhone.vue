<template>
  <view class="page-wrap">
    <custom-navbar title="Enter security phone number" :isGoBack="false" :isNotice="true">
    </custom-navbar>
    <view class="card-wrap">
      <!-- <view class="code-item">
        <view class="code-wrap" @click="handleSetPopup">
          <view class="num fz14">+{{ checked.code }}</view>
          <view class="icon">
            <image src="../../../../../../static/img/common/downArrow.png"></image>
          </view>
        </view>
        <custom-input
          title="手机号"
          v-model="formData.phone"
          errorTip="再次输入密码-两次输入不一致"
        ></custom-input>
      </view> -->
      <view class="bottom-input" :class="isFocus ? 'focus' : ''">
        <view class="code-wrap" @click="handleSetPopup">
          <view class="num fz14">+{{ checked.code }}</view>
          <view class="icon">
            <image src="../../../../../../static/img/common/downArrow.png"></image>
          </view>
        </view>
        <input
          v-model.number="formData.phone"
          type="number"
          class="fz14"
          placeholder="Phone number"
          @focus="inputOnFocus"
          @blur="inputOnBlur"
        />
      </view>
      <common-button :disabled="!formData.phone" @click="handleGetCode"> Send Code </common-button>
    </view>
    <common-popup :duration="300" size="lg" :show.sync="popShow" title="Country Code">
      <view class="search-wrap">
        <custom-input
          @input="handleFilterArray"
          v-model="searchValue"
          pre
          :border="false"
          title="Search Currency"
        ></custom-input>
      </view>
      <view class="scroll-wrap">
        <view v-show="!searchValue" class="list-anchor">
          <view
            @click="handleScrollToWrap(child)"
            class="anchor-item fz12"
            v-for="(child, i) in anchorList"
            :key="i"
          >
            <view :class="activeAnchorIndex == i ? 'active' : ''" v-if="i != 0">
              {{ child.initial }}</view
            >
            <image
              class="icon"
              v-else
              :src="
                activeAnchorIndex == i
                  ? '../../../../../../static/img/common/country_active.png'
                  : '../../../../../../static/img/common/country.png'
              "
            ></image>
          </view>
        </view>
        <scroll-view
          scroll-with-animation="true"
          :scroll-into-view="wrapId"
          scroll-y
          class="content-wrap"
          @scroll="scrollAnchor"
        >
          <view
            v-show="!searchValue"
            class="list-wrap"
            :id="child.initial"
            v-for="(child, i) in countryList"
            :key="i"
          >
            <view class="list-title fz14">{{ child.initial }}</view>
            <view
              @click="handleSetCode(childInner)"
              class="list-item fz14"
              :class="checked.code == childInner.code ? 'active' : ''"
              v-for="(childInner, j) in child.items"
              :key="j"
            >
              <image :src="childInner.icon" class="icon"></image>
              <view class="name">{{ childInner.name }}</view>
              <view class="code">(+{{ childInner.code }})</view>
            </view>
          </view>
          <view
            v-show="searchValue"
            class="list-wrap search"
            :id="child.title"
            v-for="(child, i) in showCountryList"
            :key="i + 100"
          >
            <!-- <view class="list-title fz16">{{ child.title }}</view> -->
            <view
              @click="handleSetCode(child)"
              class="list-item fz12"
              :class="checked.code == child.code ? 'active' : ''"
            >
              <image :src="child.icon" class="icon"></image>
              <view class="name">{{ child.name }}</view>
              <view class="code">(+{{ child.code }})</view>
            </view>
          </view>
        </scroll-view>
      </view>
    </common-popup>
    <common-modal type="success" title="手机号更新成功" :show.sync="modalShow">
      <template v-slot:footer>
        <view class="modal-footer-btn-wrap">
          <common-button @click="modalShow = false"> 确定 </common-button>
        </view>
      </template>
    </common-modal>
  </view>
</template>

<script>
import { requestCountryCode, requestPhoneCode } from "../../../../../../api/app.js";
export default {
  data() {
    return {
      countryList: [
        {
          initial: "常用",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "韩国",
              code: 82,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "马来西亚",
              code: 60,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "日本",
              code: 81,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "泰国",
              code: 66,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "印度",
              code: 91,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "印度尼西亚",
              code: 62,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "越南",
              code: 84,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "中国",
              code: 86,
            },
          ],
        },
        {
          initial: "A",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "阿尔及利亚",
              code: 213,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "安道尔",
              code: 376,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "阿根廷",
              code: 54,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "奥地利",
              code: 43,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "阿塞拜疆",
              code: 994,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "埃及",
              code: 20,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "爱沙尼亚",
              code: 372,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "埃塞俄比亚",
              code: 251,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "爱尔兰",
              code: 353,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "阿曼",
              code: 986,
            },
          ],
        },
        {
          initial: "B",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "巴林",
              code: 973,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "伯利兹",
              code: 501,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "贝林",
              code: 229,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "玻利维亚",
              code: 591,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "波斯尼亚",
              code: 387,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "博茨瓦纳",
              code: 267,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "巴西",
              code: 55,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "保加利亚",
              code: 359,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "布基纳法索",
              code: 226,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "冰岛",
              code: 354,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "北马其顿",
              code: 389,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "巴基斯坦",
              code: 92,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "巴勒斯坦",
              code: 970,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "巴拿马",
              code: 507,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "巴布亚新几内亚",
              code: 675,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "巴拉圭",
              code: 595,
            },
          ],
        },
        {
          initial: "D",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "丹麦",
              code: 45,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "德国",
              code: 49,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "多哥",
              code: 228,
            },
          ],
        },
        {
          initial: "E",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "厄瓜多尔",
              code: 593,
            },
          ],
        },
        {
          initial: "F",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "法罗群岛",
              code: 298,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "斐济",
              code: 679,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "芬兰",
              code: 358,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "法属波利尼西亚",
              code: 689,
            },
          ],
        },
        {
          initial: "G",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "哥斯达黎加",
              code: 506,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "冈比亚",
              code: 220,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "格林兰",
              code: 299,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "圭亚那",
              code: 592,
            },
          ],
        },
        {
          initial: "H",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "韩国",
              code: 82,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "哈萨克斯坦",
              code: 7,
            },
          ],
        },
        {
          initial: "J",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "吉布提",
              code: 253,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "加蓬",
              code: 241,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "加纳",
              code: 233,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "几内亚",
              code: 224,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "吉尔吉斯坦",
              code: 996,
            },
          ],
        },
        {
          initial: "K",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "喀麦隆",
              code: 237,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "库克群岛",
              code: 682,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "克罗地亚",
              code: 385,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "肯尼亚",
              code: 254,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "科威特",
              code: 965,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "卡塔尔",
              code: 974,
            },
          ],
        },
        {
          initial: "L",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "寮国",
              code: 856,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "拉脱维亚",
              code: 371,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "黎巴嫩",
              code: 961,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "莱索托",
              code: 266,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "利比里亚",
              code: 231,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "列支敦士登",
              code: 423,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "卢森堡",
              code: 352,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "卢旺达",
              code: 250,
            },
          ],
        },
        {
          initial: "M",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "孟加拉国",
              code: 880,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "马来西亚",
              code: 60,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "马达加斯加",
              code: 261,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "马拉维",
              code: 265,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "马尔代夫",
              code: 960,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "马里",
              code: 223,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "马耳他",
              code: 356,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "毛里塔尼亚",
              code: 222,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "毛里求斯",
              code: 230,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "墨西哥",
              code: 52,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "摩尔多瓦",
              code: 373,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "蒙古",
              code: 976,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "蒙特内格罗",
              code: 382,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "摩洛哥",
              code: 212,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "秘鲁",
              code: 51,
            },
          ],
        },
        {
          initial: "N",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "纳米比亚",
              code: 264,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "尼泊尔",
              code: 977,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "尼日尔",
              code: 227,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "尼日利亚",
              code: 234,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "挪威",
              code: 47,
            },
          ],
        },
        {
          initial: "Q",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "乔治亚洲",
              code: 995,
            },
          ],
        },
        {
          initial: "R",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "日本",
              code: 81,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "瑞典",
              code: 46,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "瑞士",
              code: 41,
            },
          ],
        },
        {
          initial: "S",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "塞浦路斯",
              code: 357,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "萨尔瓦多",
              code: 503,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "圣马力诺",
              code: 378,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "圣多美和普林西比",
              code: 239,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "沙特阿拉伯",
              code: 966,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "塞内加尔",
              code: 221,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "塞舌尔",
              code: 248,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "塞拉利昂",
              code: 232,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "斯洛伐克",
              code: 421,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "斯洛文尼亚",
              code: 386,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "所罗门群岛",
              code: 677,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "斯里兰卡",
              code: 94,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "苏里南",
              code: 597,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "斯威士兰",
              code: 268,
            },
          ],
        },
        {
          initial: "T",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "泰国",
              code: 66,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "坦桑尼亚",
              code: 255,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "汤加",
              code: 676,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "突尼斯",
              code: 216,
            },
          ],
        },
        {
          initial: "W",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "文莱",
              code: 673,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "佛得角共和国",
              code: 238,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "危地马拉",
              code: 502,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "乌干达",
              code: 256,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "乌拉圭",
              code: 598,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "瓦努阿图",
              code: 678,
            },
          ],
        },
        {
          initial: "X",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "匈牙利",
              code: 36,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "科特迪瓦",
              code: 225,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "新喀里多尼亚",
              code: 687,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "新西兰",
              code: 64,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "西班牙",
              code: 34,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "西萨摩阿",
              code: 685,
            },
          ],
        },
        {
          initial: "Y",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "亚美尼亚",
              code: 374,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "意大利",
              code: 39,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "约旦",
              code: 962,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "印度",
              code: 91,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "印度尼西亚",
              code: 62,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "越南",
              code: 84,
            },
          ],
        },
        {
          initial: "Z",
          items: [
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "中非共和国",
              code: 236,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "智利",
              code: 56,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "直布罗陀",
              code: 350,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "中国",
              code: 86,
            },
            {
              icon: require("../../../../../../static/img/common/icon68.png"),
              name: "赞比亚",
              code: 260,
            },
          ],
        },
      ],

      formData: { phone: "", code: "" },
      popShow: false,
      confirmSub: false,
      checked: {},
      wrapId: "",
      activeAnchorIndex: 0,
      anchorList: [],
      searchValue: "",
      singleCountryList: [],
      showCountryList: [],
      modalShow: false,
      isFocus: false,
    };
  },
  mounted() {
    this.handleGetCountryCode();
  },
  methods: {
    onClickLeft() {
      uni.navigateBack({
        delta: 1,
      });
    },
    inputOnFocus() {
      this.isFocus = true;
    },
    inputOnBlur() {
      this.isFocus = false;
    },
    handleSetPopup() {
      this.popShow = !this.popShow;
    },
    handleSetCode(payload) {
      this.popShow = false;
      this.checked = payload;
    },
    handleScrollToWrap(payload) {
      this.wrapId = payload.initial;
    },
    scrollAnchor(e) {
      const {
        detail: { scrollTop },
      } = e;
      let activeIndex = this.anchorList.findIndex((item) => {
        return item.top >= scrollTop;
      });
      this.activeAnchorIndex = activeIndex;
    },
    handleFilterArray(payload) {
      this.showCountryList = this.handleQuery(this.singleCountryList, payload);
    },
    handleQuery(arr, value) {
      let result = arr.filter((v) => Object.values(v).some((v) => new RegExp(value + "").test(v)));
      return this.handleUnique(result);
    },
    handleUnique(arr) {
      const res = new Map();
      return arr.filter((arr) => !res.has(arr.code) && res.set(arr.code, 1));
    },
    handleGetCountryCode() {
      requestCountryCode({ lang: "en" }).then((res) => {
        const { code, data } = res;
        if (code != 200) return;
        console.log(data);
        // this.countryList = data;
        let anchorList = [];
        let array = [];
        for (let i = 0; i < this.countryList.length; i++) {
          anchorList.push({ initial: this.countryList[i].initial });
          array.push(...this.countryList[i].items);
        }
        this.anchorList = anchorList;
        this.singleCountryList = array;
        this.showCountryList = array;
      });
    },
    handleGetCode() {
      requestPhoneCode({ countryCode: this.checked.code, phone: this.formData.phone }).then(
        (res) => {
          // uni.navigateTo({
          //   url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/setPhone/changePhone/changePhone",
          // });
          console.log(res);
        }
      );
      uni.navigateTo({
        url: "/pages/tabbar/tabbar-5/mineInfo/mineInfoEdit/setPhone/changePhone/changePhone",
      });
    },
  },
  watch: {
    popShow: {
      handler: function (newVal) {
        if (newVal) {
          this.$nextTick(() => {
            this.anchorList.map((item) => {
              const query = uni.createSelectorQuery().in(this);
              query
                .select(`#${item.initial}`)
                .boundingClientRect((data) => {
                  item.top = data.top;
                })
                .exec();
            });
          });
        }
      },
      immediate: true,
      deep: true,
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;

  .card-wrap {
    margin: 40upx;
    margin-top: 32upx;
    border-radius: 20upx;
    box-sizing: border-box;
    flex: 1;
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    .code-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .code-wrap {
        padding: 0 20upx 0 30upx;
        border-radius: 24upx;
        height: 112upx;
        border: 2upx solid rgba(238, 238, 238, 1);
        display: flex;
        align-items: center;
        margin-right: 40upx;
        .num {
          width: 100upx;
        }
        .icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        image {
          width: 36upx;
          height: 36upx;
        }
      }
      /deep/ .input-container {
        margin-bottom: 0;
      }
    }
    .bottom-input {
      border: 2upx solid #e5e7eb;
      border-radius: 16upx;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 8upx 24upx;
      height: 92upx;
      box-sizing: border-box;
      .code-wrap {
        padding: 0 20upx 0 0;

        height: 40upx;
        border-right: 2upx solid #cccccc;
        display: flex;
        align-items: center;
        margin-right: 40upx;
        .num {
          width: 80upx;
          color: #292929;
        }
        .icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        image {
          width: 24upx;
          height: 24upx;
        }
      }
      input {
        flex: 1;
      }
      .input-tip {
        display: flex;
        align-items: center;
        color: $uni-text-color-grey;
        height: 100%;

        .tip-num {
          margin: 0 2upx;
        }
        .input-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          width: 40upx;
          image {
            width: 24upx;
            height: 24upx;
            margin-left: 16upx;
          }
        }
      }
      &.focus {
        border: 2upx solid $uni-color-primary;
      }
    }
  }
  .search-wrap {
    width: 100%;
    padding: 0 50upx;
    box-sizing: border-box;

    /deep/ .input-container {
      background-color: #fafafa;
      border-radius: 16upx;
      margin: 0;
    }
  }
  // .scroll-wrap {
  //   display: flex;
  //   position: relative;
  //   overflow: hidden;
  //   width: 100%;
  //   margin-top: 40upx;
  //   flex: 1;
  //   .list-anchor {
  //     position: fixed;
  //     right: 8upx;
  //     display: flex;
  //     flex-direction: column;
  //     align-items: center;
  //     z-index: 999;
  //     .anchor-item {
  //       padding: 0 10upx;
  //       color: rgba(153, 153, 153, 1);
  //       margin-bottom: 8upx;
  //       // transition: linear all 0.2s;
  //       &.active {
  //         color: $uni-color-primary;
  //       }
  //     }
  //   }
  //   .content-wrap {
  //     width: 100%;
  //     flex: 1;
  //     overflow: scroll;
  //     display: flex;
  //     flex-direction: column;
  //     position: relative;
  //     padding-bottom: 50upx;
  //     .list-wrap {
  //       padding: 0 54upx 0 40upx;
  //       display: flex;
  //       flex-direction: column;
  //       margin-bottom: 70upx;
  //       margin-right: 20upx;
  //       &.search {
  //         margin-bottom: 0;
  //       }
  //       .list-title {
  //         height: 64upx;
  //         display: flex;
  //         color: rgba(102, 102, 102, 0.6);
  //         // justify-content: center;
  //         // align-items: center;
  //       }
  //       .list-item {
  //         padding: 26upx 30upx;
  //         color: #292929;
  //         border-radius: 24upx;
  //         display: flex;
  //         align-items: center;
  //         // height: 112upx;
  //         background-color: #fafafa;
  //         &.active {
  //           background-color: rgba(25, 116, 254, 0.08);
  //         }
  //         .icon {
  //           width: 64upx;
  //           height: 64upx;
  //           margin-right: 20upx;
  //         }
  //         .name {
  //           margin-right: 10upx;
  //         }
  //       }
  //     }
  //   }
  // }
}
</style>
