<template>
  <view class="divider fz15">
    <!-- <view class="before"></view> -->
    <view class="content">{{ title }} </view>

    <!-- <view class="after"></view> -->
  </view>
</template>

<script>
export default {
  props: {
    title: "",
  },
  data() {
    return {};
  },
};
</script>

<style scoped lang="scss">
.divider {
  margin: 20px 0;
  display: flex;
  align-items: center;
  &::before,
  &::after {
    display: block;
    flex: 1;
    box-sizing: border-box;
    height: 1px;
    border-color: inherit;
    border-style: inherit;
    background-color: #969799;
  }

  &::before {
    content: "";
  }
  &::after {
    content: "";
  }
  &--hairline {
    &::before,
    &::after {
      transform: scaleY(0.5);
    }
  }

  &--dashed {
    border-style: dashed;
  }

  &--content-center,
  &--content-left,
  &--content-right {
    &::before {
      margin-right: 5px;
    }

    &::after {
      margin-left: 5px;
      content: "";
    }
  }
  .content{
    margin: 0 10px;
    color:#969799;
  }
  &--content-left {
    &::before {
      // max-width: @divider-content-left-width;
    }
  }

  &--content-right {
    &::after {
      // max-width: @divider-content-right-width;
    }
  }
}
</style>
