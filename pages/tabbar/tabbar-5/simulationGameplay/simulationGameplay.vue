<template>
  <view class="page-wrap">
    <view class="header nav-img">
      <image
        @click="handleBack"
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBjbGFzcz0iY3Vyc29yLXBvaW50ZXIiPjxwYXRoIGQ9Ik05Ljk1IDMuMjU1TDguNjQzIDIgMCAxMWw4LjY0MyA5IDEuMzA3LTEuMjU2TDIuNTEzIDExeiIgZmlsbD0iIzMzMyIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+"
      ></image>
      <view @click="handChange(1)" :class="['head-btn', activeId === 1 ? 'active' : 'disable']"
        >模拟投注</view
      >
      <view @click="handChange(2)" :class="['head-btn', activeId === 2 ? 'active' : 'disable']"
        >玩法教程</view
      >
    </view>
    <view class="simulation-content">
      <view class="header-type">
        <view
          v-for="item in typeArr"
          :key="item.gameplay"
          @click="handleTypeChange(item)"
          :class="['fz14', activeType.gameplay === item.gameplay ? 'activeType' : '']"
        >
          {{ item.gameplay }}
        </view>
      </view>
      <view class="body" v-show="activeId == 1">
        <view class="body-header">
          <p class="fz20">单选题</p>
          <view class="fz14"> 根据赛果选择会盈利的投注选项 </view>
        </view>
        <view class="score-content">
          <view :class="['score-image', activeType.market === 'or' ? 'champion' : '']">
            <view class="team-val" v-show="activeType.market !== 'or'">
              <view>巴塞罗那</view>
              <view>皇家马德里</view>
            </view>

            <view class="score-team" v-show="activeType.market !== 'or'">
              <image
                mode="widthFix"
                src="https://fe-source.czcbnnm.com/frontend/prod/game-wiki/simulation/icon/home.png"
              ></image>
              <view>2 : 0</view>
              <image
                mode="widthFix"
                src="https://fe-source.czcbnnm.com/frontend/prod/game-wiki/simulation/icon/away.png"
              ></image>
            </view>
            <image
              v-show="activeType.market != 'or'"
              class="sceneImg"
              mode="widthFix"
              src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/bg.57bb79006393f2a4b639.png"
            ></image>
            <view class="team-val-champion fz16" v-show="activeType.market === 'or'">
              <view>西班牙足球甲级联赛</view>
            </view>
            <view class="score-amidithion fz14" v-show="activeType.market === 'or'"> 赛果 </view>
            <view class="score-title-champion">皇家馬德里奪冠，巴塞羅那亞軍、馬德里競技季軍</view>
          </view>
          <view class="vs">{{ activeType.market == "or" ? activeType.gameplay : "vs" }}</view>
          <view class="score-val">
            <view
              v-for="item in scoreList"
              :class="[
                'score-val-content',
                activeOdds.id == item.id ? 'score-val-active' : '',
                activeType.market == 'or' ? 'score-market' : '',
                activeType.market == 'cs' || activeType.market == '1x2' ? 'score-flex' : '',
              ]"
              :key="item.id"
              @click="handleOdds(item)"
            >
              <view>1</view>
              <view>1.98</view>
            </view>
          </view>
        </view>
      </view>
      <view class="tutorial-body" v-show="activeId == 2">
        <view class="tutorial-header fz14">
          滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1
        </view>
        <view class="tutorial-content">
          <view class="title fz20">0（平手盘）</view>
          <image
            src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/up.3b9eff727deb3a9ad276.png"
            class="icon"
            :lazy-load="true"
          ></image>

          <view class="value">
            <view class="score">1 : 1</view>
            <view class="fz14 tips">打平退回本金（走水）</view>
            <image
              mode="widthFix"
              :lazy-load="true"
              src="https://fe-source.czcbnnm.com/frontend/prod/game-wiki/rule/CN/ah/1.png"
            ></image>
          </view>

          <image
            src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/down.93d9dc368fabec515659.png"
            class="icon"
            mode="widthFix"
            :lazy-load="true"
          ></image>
        </view>
        <!-- <view v-for="item in tutorialList" :key="item.id">
          
          
        </view> -->
      </view>
    </view>
    <view class="simulation-footer" v-show="JSON.stringify(activeOdds) !== '{}'">
      <view class="footer-header">
        <view class="fz20 fw tips">投注结果</view>
        <image
          mode="widthFix"
          src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/win.b7be7e01532ef35bd122.png"
          :lazy-load="true"
          v-show="activeOdds.result_1 === 'win'"
        />
        <image
          v-show="activeOdds.result_1 === 'lose'"
          mode="widthFix"
          src="https://vd001-universe-portal-wap.czcbnnm.com/static/media/win.b7be7e01532ef35bd122.png"
          :lazy-load="true"
        />
      </view>
      <view class="title fz14">巴塞罗那 0 @1.98</view>
      <view class="val fz14"
        >平手盘 （ 0 ） 时投注获胜的队伍为赢 , 巴塞罗那获胜 故投注巴塞罗那 （ 0 ） 为赢</view
      >
    </view>
  </view>
</template>

<script >
export default {
  data() {
    return {
      activeId: 1,
      list: [
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0（平手盘）",
          results: "1 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: 0,
          bet_2: 0,
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "主客队实力相当，均不让球，投注赢球方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/0",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/0",
          market: "ah",
          gameplay_group: "ah1",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0（平手盘）",
          results: "1 ： 1",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: 0,
          bet_2: 0,
          result_1: "退本金",
          result_2: "退本金",
          result_3: "",
          rules: "打平退回本金（走水）",
          imagePath: "game-wiki\/rule\/CN\/ah\/1",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/1",
          market: "ah",
          gameplay_group: "ah1",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0/0.5（平手/半球盘）",
          results: "1 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-0/0.5",
          bet_2: "+0/0.5",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "让球方赢1球或以上，投注让球方全赢，投注受让方全输",
          imagePath: "game-wiki\/rule\/CN\/ah\/2",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/2",
          market: "ah",
          gameplay_group: "ah2",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0/0.5（平手/半球盘）",
          results: "0 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-0/0.5",
          bet_2: "+0/0.5",
          result_1: "输半",
          result_2: "赢半",
          result_3: "",
          rules: "打平，投注让球方输一半，投注受让方赢一半",
          imagePath: "game-wiki\/rule\/CN\/ah\/3",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/3",
          market: "ah",
          gameplay_group: "ah2",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0/0.5（平手/半球盘）",
          results: "0 ： 1",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-0/0.5",
          bet_2: "+0/0.5",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "让球方输球，投注让球方全输，投注受让方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/4",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/4",
          market: "ah",
          gameplay_group: "ah2",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0.5（半球盘）",
          results: "1 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -0.5,
          bet_2: "+0.5",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "让球方赢1球或以上，投注让球方全赢，投注受让方全输",
          imagePath: "game-wiki\/rule\/CN\/ah\/5",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/5",
          market: "ah",
          gameplay_group: "ah3",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0.5（半球盘）",
          results: "0 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -0.5,
          bet_2: "+0.5",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "打平或让球方输球，投注让球方全输，投注受让方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/6",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/6",
          market: "ah",
          gameplay_group: "ah3",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0.5/1（半球/一球盘）",
          results: "2 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-0.5/1",
          bet_2: "+0.5/1",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "让球方赢2球或以上，投注让球方全赢，投注受让方全输",
          imagePath: "game-wiki\/rule\/CN\/ah\/7",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/7",
          market: "ah",
          gameplay_group: "ah4",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0.5/1（半球/一球盘）",
          results: "1 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-0.5/1",
          bet_2: "+0.5/1",
          result_1: "赢半",
          result_2: "输半",
          result_3: "",
          rules: "让球方赢1球，投注让球方赢一半，投注受让方输一半",
          imagePath: "game-wiki\/rule\/CN\/ah\/8",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/8",
          market: "ah",
          gameplay_group: "ah4",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "0.5/1（半球/一球盘）",
          results: "0 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-0.5/1",
          bet_2: "+0.5/1",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "打平或让球方输球，投注让球方全输，投注受让方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/9",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/9",
          market: "ah",
          gameplay_group: "ah4",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1（一球盘）",
          results: "2 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -1,
          bet_2: "+1",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "让球方赢2球或以上，投注让球方全赢，投注受让方全输",
          imagePath: "game-wiki\/rule\/CN\/ah\/10",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/10",
          market: "ah",
          gameplay_group: "ah5",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1（一球盘）",
          results: "1 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -1,
          bet_2: "+1",
          result_1: "退本金",
          result_2: "退本金",
          result_3: "",
          rules: "让球方赢1球，投注主客均退回本金（走水）",
          imagePath: "game-wiki\/rule\/CN\/ah\/11",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/11",
          market: "ah",
          gameplay_group: "ah5",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1（一球盘）",
          results: "0 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -1,
          bet_2: "+1",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "打平或让球方输球，投注让球方全输，投注受让方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/12",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/12",
          market: "ah",
          gameplay_group: "ah5",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1/1.5（一球/球半盘）",
          results: "2 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-1/1.5",
          bet_2: "+1/1.5",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "让球方赢2球或以上，投注让球方全赢，投注受让方全输",
          imagePath: "game-wiki\/rule\/CN\/ah\/13",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/13",
          market: "ah",
          gameplay_group: "ah6",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1/1.5（一球/球半盘）",
          results: "1 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-1/1.5",
          bet_2: "+1/1.5",
          result_1: "输半",
          result_2: "赢半",
          result_3: "",
          rules: "让球方赢1球，投注让球方输一半，投注受让方赢一半",
          imagePath: "game-wiki\/rule\/CN\/ah\/14",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/14",
          market: "ah",
          gameplay_group: "ah6",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1/1.5（一球/球半盘）",
          results: "0 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-1/1.5",
          bet_2: "+1/1.5",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "打平或让球方输球，投注让球方全输，投注受让方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/15",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/15",
          market: "ah",
          gameplay_group: "ah6",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1.5（球半盘）",
          results: "2 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -1.5,
          bet_2: "+1.5",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "让球方赢2球或以上，投注让球方全赢，投注受让方全输",
          imagePath: "game-wiki\/rule\/CN\/ah\/16",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/16",
          market: "ah",
          gameplay_group: "ah7",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1.5（球半盘）",
          results: "1 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -1.5,
          bet_2: "+1.5",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "让球方赢1球，投注让球方全输，投注受让方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/17",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/17",
          market: "ah",
          gameplay_group: "ah7",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1.5（球半盘）",
          results: "0 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -1.5,
          bet_2: "+1.5",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "打平或让球方输球，投注让球方全输，投注受让方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/18",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/18",
          market: "ah",
          gameplay_group: "ah7",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1.5/2（球半/两球盘）",
          results: "3 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-1.5/2",
          bet_2: "+1.5/2",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "让球方赢3球或以上，投注让球方全赢，投注受让方全输",
          imagePath: "game-wiki\/rule\/CN\/ah\/19",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/19",
          market: "ah",
          gameplay_group: "ah8",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1.5/2（球半/两球盘）",
          results: "2 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-1.5/2",
          bet_2: "+1.5/2",
          result_1: "赢半",
          result_2: "输半",
          result_3: "",
          rules: "让球方赢2球，投注让球方输一半，投注受让方赢一半",
          imagePath: "game-wiki\/rule\/CN\/ah\/20",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/20",
          market: "ah",
          gameplay_group: "ah8",
        },
        {
          gameplay: "让球",
          game_rules:
            "滚球-让球赛果为投注后的进球比分。例如：投注时比分：1-0，完场比分：2-1，则滚球-让球盘赛果为：1-1",
          Handicap: "1.5/2（球半/两球盘）",
          results: "1 ： 0",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: "-1.5/2",
          bet_2: "+1.5/2",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "让球方赢1球或打平或输球，投注让球方全输，投注受让方全赢",
          imagePath: "game-wiki\/rule\/CN\/ah\/21",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ah\/21",
          market: "ah",
          gameplay_group: "ah8",
        },
        {
          gameplay: "大小",
          game_rules: "",
          Handicap: "大小球",
          results: "1 ： 1",
          player_1: "投大球",
          player_2: "投小球",
          player_3: "",
          bet_1: "大 1.5",
          bet_2: "小 1.5",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "总进球数大于投注项，投注大球全赢，投注小球全输",
          imagePath: "game-wiki\/rule\/CN\/ou\/0",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ou\/0",
          market: "ou",
          gameplay_group: "ou1",
        },
        {
          gameplay: "大小",
          game_rules: "",
          Handicap: "大小球",
          results: "1 ： 1",
          player_1: "投大球",
          player_2: "投小球",
          player_3: "",
          bet_1: "大 1.5/2",
          bet_2: "小 1.5/2",
          result_1: "赢半",
          result_2: "输半",
          result_3: "",
          rules: "总进球数仅大于一半投注项，投注大球赢一半，投注小球输一半",
          imagePath: "game-wiki\/rule\/CN\/ou\/1",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ou\/1",
          market: "ou",
          gameplay_group: "ou1",
        },
        {
          gameplay: "大小",
          game_rules: "",
          Handicap: "大小球",
          results: "1 ： 1",
          player_1: "投大球",
          player_2: "投小球",
          player_3: "",
          bet_1: "大 2",
          bet_2: "小 2",
          result_1: "退本金",
          result_2: "退本金",
          result_3: "",
          rules: "总进球数等于投注项，退回本金（走水）",
          imagePath: "game-wiki\/rule\/CN\/ou\/2",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/ou\/2",
          market: "ou",
          gameplay_group: "ou1",
        },
        {
          gameplay: "独赢",
          game_rules: "",
          Handicap: "胜/平/负",
          results: "1 ： 0",
          player_1: "投主胜",
          player_2: "投和局",
          player_3: "投客胜",
          bet_1: "",
          bet_2: "",
          result_1: "赢",
          result_2: "输",
          result_3: "输",
          rules: "竞猜完场胜/平/负，投注项与赛果完全一致全赢，反之全输",
          imagePath: "game-wiki\/rule\/CN\/1x2\/0",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/1x2\/0",
          market: "1x2",
          gameplay_group: "1x21",
        },
        {
          gameplay: "独赢",
          game_rules: "",
          Handicap: "胜/平/负",
          results: "1 ： 1",
          player_1: "投主胜",
          player_2: "投和局",
          player_3: "投客胜",
          bet_1: "",
          bet_2: "",
          result_1: "输",
          result_2: "赢",
          result_3: "输",
          rules: "竞猜完场胜/平/负，投注项与赛果完全一致全赢，反之全输",
          imagePath: "game-wiki\/rule\/CN\/1x2\/1",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/1x2\/1",
          market: "1x2",
          gameplay_group: "1x21",
        },
        {
          gameplay: "独赢",
          game_rules: "",
          Handicap: "胜/平/负",
          results: "0 ： 1",
          player_1: "投主胜",
          player_2: "投和局",
          player_3: "投客胜",
          bet_1: "",
          bet_2: "",
          result_1: "输",
          result_2: "输",
          result_3: "赢",
          rules: "竞猜完场胜/平/负，投注项与赛果完全一致全赢，反之全输",
          imagePath: "game-wiki\/rule\/CN\/1x2\/2",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/1x2\/2",
          market: "1x2",
          gameplay_group: "1x21",
        },
        {
          gameplay: "角球",
          game_rules: "以主客队角球数来判定胜负",
          Handicap: "角球-让球",
          results: "7 ： 5",
          player_1: "投主队",
          player_2: "投客队",
          player_3: "",
          bet_1: -1.5,
          bet_2: "+1.5",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "角球赛果",
          imagePath: "game-wiki\/rule\/CN\/cr\/0",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/cr\/0",
          market: "cr",
          gameplay_group: "cr1",
        },
        {
          gameplay: "角球",
          game_rules: "以主客队角球数来判定胜负",
          Handicap: "角球-大小",
          results: "7 ： 5",
          player_1: "投大球",
          player_2: "投小球",
          player_3: "",
          bet_1: "大11.5",
          bet_2: "小11.5",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "角球赛果",
          imagePath: "game-wiki\/rule\/CN\/cr\/1",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/cr\/1",
          market: "cr",
          gameplay_group: "cr2",
        },
        {
          gameplay: "角球",
          game_rules: "以主客队角球数来判定胜负",
          Handicap: "角球-独赢",
          results: "7 ： 5",
          player_1: "投主胜",
          player_2: "投和局",
          player_3: "投客胜",
          bet_1: "",
          bet_2: "",
          result_1: "赢",
          result_2: "输",
          result_3: "输",
          rules: "角球赛果",
          imagePath: "game-wiki\/rule\/CN\/cr\/2",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/cr\/2",
          market: "cr",
          gameplay_group: "cr3",
        },
        {
          gameplay: "角球",
          game_rules: "以主客队角球数来判定胜负",
          Handicap: "角球-单双",
          results: "7 ： 5",
          player_1: '投"单',
          player_2: '投"双',
          player_3: "",
          bet_1: "单",
          bet_2: "双",
          result_1: "输",
          result_2: "赢",
          result_3: "",
          rules: "角球赛果",
          imagePath: "game-wiki\/rule\/CN\/cr\/3",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/cr\/3",
          market: "cr",
          gameplay_group: "cr4",
        },
        {
          gameplay: "单双",
          game_rules: "",
          Handicap: "单/双",
          results: "1 ： 0",
          player_1: '投"单',
          player_2: '投"双',
          player_3: "",
          bet_1: "单",
          bet_2: "双",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: '总进球数为单数，投注"单"全赢，投注"双"全输',
          imagePath: "game-wiki\/rule\/CN\/oe\/0",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/oe\/0",
          market: "oe",
          gameplay_group: "oe1",
        },
        {
          gameplay: "单双",
          game_rules: "",
          Handicap: "单/双",
          results: "0 ： 0",
          player_1: '投"单',
          player_2: '投"双',
          player_3: "",
          bet_1: "单",
          bet_2: "双",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: '总进球数为双数，投注"单"全输，投注"双"全赢（0-0为双）',
          imagePath: "game-wiki\/rule\/CN\/oe\/1",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/oe\/1",
          market: "oe",
          gameplay_group: "oe1",
        },
        {
          gameplay: "波胆",
          game_rules: "",
          Handicap: "赛果比分",
          results: "1 ： 0",
          player_1: "投1-0",
          player_2: "投0-0",
          player_3: "投0-1",
          bet_1: "",
          bet_2: "",
          result_1: "赢",
          result_2: "输",
          result_3: "输",
          rules: "竞猜完场赛果比分，投注项与赛果完全一致全赢，反之全输",
          imagePath: "game-wiki\/rule\/CN\/cs\/0",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/cs\/0",
          market: "cs",
          gameplay_group: "cs1",
        },
        {
          gameplay: "波胆",
          game_rules: "",
          Handicap: "赛果比分",
          results: "1 ： 0",
          player_1: "投2-0",
          player_2: "投1-1",
          player_3: "投0-2",
          bet_1: "",
          bet_2: "",
          result_1: "输",
          result_2: "输",
          result_3: "输",
          rules: "竞猜完场赛果比分，投注项与赛果完全一致全赢，反之全输",
          imagePath: "game-wiki\/rule\/CN\/cs\/1",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/cs\/1",
          market: "cs",
          gameplay_group: "cs1",
        },
        {
          gameplay: "波胆",
          game_rules: "",
          Handicap: "赛果比分",
          results: "1 ： 0",
          player_1: "投2-1",
          player_2: "投其他比分",
          player_3: "投1-2",
          bet_1: "",
          bet_2: "",
          result_1: "输",
          result_2: "输",
          result_3: "输",
          rules: "竞猜完场赛果比分，投注项与赛果完全一致全赢，反之全输",
          imagePath: "game-wiki\/rule\/CN\/cs\/2",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/cs\/2",
          market: "cs",
          gameplay_group: "cs1",
        },
        {
          gameplay: "冠军",
          game_rules: "",
          Handicap: "冠军盘",
          results: "皇家马德里夺冠",
          player_1: "投皇家马德里",
          player_2: "投其他队伍",
          player_3: "",
          bet_1: "",
          bet_2: "",
          result_1: "赢",
          result_2: "输",
          result_3: "",
          rules: "西班牙足球甲级联赛\n投注冠军获取队伍则获胜，其他则全输",
          imagePath: "game-wiki\/rule\/CN\/or\/0",
          path: "game-wiki\/rule\/",
          imagepath: "CN\/or\/0",
          market: "or",
          gameplay_group: "or1",
        },
      ],
      typeArr: [],
      scoreList: [
        { name: 1, odds: 1.98, id: 0 },
        { name: 0, odds: 1.98, id: 1 },
        { name: 33, odds: 1.98, id: 3 },
        { name: 44, odds: 1.98, id: 4 },
      ],
      activeType: "",
      activeOdds: {},
    };
  },
  mounted() {
    const map = new Map();
    this.typeArr = this.list.filter((v) => !map.has(v.gameplay) && map.set(v.gameplay, 1));
    this.handChange(1);
  },
  methods: {
    handChange(payload) {
      this.activeId = payload;
      this.activeType = this.list[0];
    },
    handleTypeChange(payload) {
      this.activeType = payload;
      console.log(payload);
    },
    handleOdds(payload) {
      this.activeOdds = payload;
    },
    handleBack() {
      uni.navigateBack();
    },
  },
};
</script>

<style scoped lang="scss">
.page-wrap {
  padding-top: env(safe-area-inset-top);

  .header {
    overflow: hidden;
    height: 116upx;
    width: 100%;
    min-height: 90upx;
    background-color: $uni-bg-color;
    padding: 0 32upx;
    padding-left: 20upx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    flex-direction: row;
    justify-content: space-between;
    white-space: nowrap;
    .head-btn {
      align-items: center;
      font-weight: 600;
      box-sizing: border-box;
      padding: 18upx 40upx;
      border-radius: 20upx;
      white-space: nowrap;
      height: 72upx;
      flex: 1;
      display: flex;
      flex-direction: row;
      justify-content: center;
      transition-duration: 0.15s;
      transition-property: color, background-color, border-color, text-decoration-color, fill,
        stroke;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      color: $uni-text-color-inverse;
      background: $uni-bg-color-gray;
      &:first-of-type {
        margin-right: 20upx;
      }
    }
    .active {
      background: $uni-color-primary !important;
    }
  }
  .simulation-content {
    .header-type {
      align-items: stretch;
      background-color: $uni-bg-color;
      display: flex;
      height: 90upx;
      box-sizing: border-box;
      justify-content: space-between;
      min-height: 90upx;
      flex-direction: row;
      overflow-x: auto;
      padding-left: 40upx;
      padding-right: 32upx;
      white-space: nowrap;
      width: 100%;
      view {
        display: flex;
        flex: 1 1;
        flex-direction: row;
        flex-grow: 0;
        justify-content: center;
        align-items: center;
        line-height: 40upx;
        text-align: center;
      }
      .activeType {
        border-color: $uni-text-color-mark;
        color: $uni-text-color-mark;
        border-bottom: 4upx solid $uni-text-color-mark;
        font-weight: 600;
      }
    }
    .body {
      .body-header {
        box-sizing: border-box;
        color: $uni-text-color-title;
        padding: 24upx 48upx 0 48upx;
        margin-bottom: 32upx;
        p {
          font-weight: 600;
          line-height: 60upx;
          color: $uni-text-color;
        }
      }
      .score-content {
        background-color: $uni-bg-color;
        box-shadow: 0 4upx 20upx 0 rgba(0, 0, 0, 0.16);
        justify-content: center;
        margin-top: 32upx;
        width: 100%;
        align-items: center;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        padding-left: 20upx;
        padding-right: 20upx;
        .score-image {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-direction: column;
          .team-val {
            width: 100%;
            display: flex;
            justify-content: space-around;
            flex-direction: row;
            align-items: center;
            color: $uni-text-color;
            margin: 24upx 0;
          }
          .score-team {
            width: 100%;
            display: flex;
            justify-content: space-around;
            flex-direction: row;
            align-items: center;
            image {
              width: 120upx;
              max-width: 120upx;
              max-height: 120upx;
            }
          }
          .sceneImg {
            margin-top: -40upx;
            max-width: 640upx;
            max-height: 150upx;
          }
        }
        .champion {
          width: inherit;
          padding: 38upx 0;
          .team-val-champion {
            line-height: 48upx;
          }
          .score-amidithion {
            font-weight: 600;
            line-height: 42upx;
            margin: 6upx 0;
          }
          .score-title-champion {
            font-size: 24upx;
            line-height: 36upx;
          }
        }
        .vs {
          font-size: 24upx;
          line-height: 32upx;
          margin: 12upx 0;
        }
        .score-val {
          width: 100%;
          display: flex;
          justify-content: flex-start;
          flex-wrap: wrap;
          flex-direction: row;
          .score-val-content {
            width: calc(50% - 4upx);
            align-items: center;
            background-color: rgb(247, 248, 249);
            border-radius: 10upx;
            display: flex;
            flex-wrap: wrap;
            flex-direction: row;
            justify-content: space-between;
            margin-bottom: 10upx;
            margin-right: 4upx;
            box-sizing: border-box;
            padding: 24upx 20upx;
            & :first-of-type {
              color: $uni-color-primary;
            }
            color: $uni-text-color;
          }
          .score-market {
            height: 90upx;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 0 20upx;
          }
          .score-flex {
            flex: 1;
          }
          .score-val-active {
            background: $uni-color-primary;
            color: $uni-text-color-inverse;
            font-weight: 600;
            & :first-of-type {
              color: $uni-text-color-inverse;
            }
          }
        }
      }
    }
    .tutorial-body {
      .tutorial-header {
        border-left: 4upx solid $uni-color-primary;
        padding-left: 40upx;
        box-sizing: border-box;
        margin: 24upx 50upx 48upx 50upx;
        height: 122upx;
        color: $uni-text-color-title;
        letter-spacing: 1upx;
      }
      .tutorial-content {
        margin-bottom: 40upx;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        .title {
          height: 60upx;
          margin-left: 50upx;
          margin-bottom: 40upx;
          font-weight: 600;
          color: $uni-text-color;
        }
        .value {
          align-items: center;
          background-size: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: auto;
          padding-top: 30upx;
          background-image: url("https://vd001-universe-portal-wap.czcbnnm.com/static/media/mid.9361b15e9ba98f1bcce3.png");
          .score {
            font-size: 60upx;
            color: $uni-text-color;
          }
          .tips {
            padding: 0 20upx;
            height: 40upx;
          }
          image {
            width: 100%;
          }
        }
        .icon {
          width: 100%;
          height: 40upx;
        }
      }
    }
  }
  .simulation-footer {
    width: 100%;
    box-sizing: border-box;
    padding: 32upx 50upx 0 50upx;
    .footer-header {
      width: 100%;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      position: relative;
      .tips {
        height: 60upx;
        line-height: 60upx;
      }
      image {
        position: absolute;
        width: 120upx;
        right: 0;
      }
    }
    .title {
      color: $uni-text-color;
      height: 42upx;
      line-height: 42upx;
      margin-bottom: 24upx;
    }
    .val {
      border-left: 2upx solid $uni-color-primary;
      box-sizing: border-box;
      height: 84upx;
      padding-left: 20upx;
      line-height: 42upx;
      color: $uni-text-color-title;
    }
  }
}
</style>
