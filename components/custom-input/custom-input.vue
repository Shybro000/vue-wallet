<template>
  <view class="input-container">
    <view
      class="input-warp"
      :class="[error ? 'error' : focus ? 'focus' : '', border ? '' : 'border_none']"
    >
      <view v-if="pre" class="search_wrap">
        <image src="../../static/img/common/search.png"></image>
      </view>
      <!-- <view v-if="!pre" class="title fz15" :class="titleFocus ? 'focus' : ''">{{ title }}</view> -->
      <input
        ref="input"
        :value="value"
        :type="innerType"
        :disabled="disabled"
        :readonly="readonly"
        :placeholder="title"
        :required="required"
        placeholder-class="fz14"
        @change="$emit('change', $event.target.value)"
        @input="$emit('input', $event.target.value)"
        @focus="onfocus"
        @blur="onblur"
        :maxlength="maxlength"
      />
      <slot name="rightIcon"></slot>
      <view v-if="eye" class="icon-wrap">
        <image
          class="icon"
          @click="setType"
          v-if="innerType == 'password'"
          src="../../static/img/common/eyeoff.png"
        >
        </image>
        <image class="icon" @click="setType" v-else src="../../static/img/common/eyeon.png">
        </image>
      </view>
    </view>
    <view style="background-color: transparent">
      <slot name="extra"></slot>
    </view>
    <view class="tip fz12" v-if="focus && tip && !error">{{ tip }}</view>
    <view v-if="error" class="tip fz12" :class="error ? 'error' : ''">
      {{ errorTip }}
    </view>
  </view>
</template>
<script>
export default {
  props: {
    title: String,
    readonly: false,
    disabled: false,
    value: { type: [String, Number, Boolean], default: "" },
    type: { type: String, default: "text" },
    error: { type: Boolean, default: false },
    tip: { type: String, default: "" },
    errorTip: { type: String, default: "" },
    eye: { type: Boolean, default: false },
    pre: { type: Boolean, default: false },
    autofocus: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    maxlength: { type: Number },
    border: { type: Boolean, default: true },
  },
  data() {
    return {
      focus: false,
      innerType: "text",
      titleFocus: false,
    };
  },
  methods: {
    setType() {
      if (this.innerType == "text") {
        this.innerType = "password";
      } else {
        this.innerType = "text";
      }
    },
    onfocus(e) {
      this.focus = true;
      this.titleFocus = true;
      this.$emit("focus", e.target.value);
    },
    onblur(e) {
      if (!this.value) {
        this.titleFocus = false;
      }
      this.focus = false;
      this.$emit("blur", e.target.value);
    },
  },
  watch: {
    type: {
      handler: function (newVal) {
        this.innerType = newVal;
      },
      immediate: true,
      deep: true,
    },
    value: {
      handler: function (newVal) {
        this.titleFocus = newVal;
      },
      immediate: true,
      deep: true,
    },
  },
  mounted() {
    if (this.value) {
      return this.$nextTick(() => {
        this.$refs.input.focus = true;
      });
    }
    if (!this.autofocus) return;
    this.$nextTick(() => {
      this.$refs.input.focus = true;
    });
  },
};
</script>

<style scoped lang="scss">
.input-container {
  margin-bottom: 30upx;
  display: flex;
  flex-direction: column;

  .input-warp {
    position: relative;
    // background-color: $uni-bg-color;
    border: 2upx solid #e5e7eb;
    box-sizing: border-box;
    padding: 0 24upx 0 28upx;
    border-radius: 16upx;
    height: 92upx;
    justify-content: center;
    align-items: center;
    display: flex;
    transition: linear all 0.1s;
    .search_wrap {
      width: 50upx;
      height: 100%;
      display: flex;
      align-items: center;
      // justify-content: center;
      image {
        width: 40upx;
        height: 40upx;
      }
    }
    &.focus {
      border: 2upx solid $uni-color-primary;
    }
    &.error {
      border: 2upx solid $uni-color-error;
    }
    &.border_none {
      border: none;
    }
    input {
      flex: 1;
      font-size: 32upx;
      height: 100%;
    }
    .title {
      left: 20upx;
      // top: 50%;
      color: rgb(187, 187, 187);
      position: absolute;
      transition: linear all 0.05s;
      &.focus {
        transform: translateY(-38upx) scale(0.68);
      }
    }
    .icon-wrap {
      height: 100%;
      width: 100upx;
      display: flex;
      align-items: center;
      // justify-content: center;
      justify-content: flex-end;
    }
    .icon {
      width: 40upx;
      height: 40upx;
    }
  }
  .tip {
    display: flex;
    align-items: center;
    padding: 10upx 0;
    line-height: 36upx;
    &.error {
      color: $uni-color-error;
    }
    &.error::before {
      background-color: $uni-color-error;
      height: 8upx;
      width: 8upx;
      display: inline-block;
      margin-right: 20upx;
      content: "";
      border-radius: 10upx;
    }
  }
}
</style>
