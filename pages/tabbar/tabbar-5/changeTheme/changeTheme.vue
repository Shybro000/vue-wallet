<template>
  <view>
    <view>
      <view v-for="item in scheme" :key="item" @click="selectChange(item)">{{ item }}</view>
    </view>
  </view>
</template>

<script>
import { mapMutations, mapGetters, mapState } from "vuex";
export default {
  computed: {
    ...mapGetters("theme", ["theme"]),
    ...mapState("theme", ["theme", "scheme"]),
  },
  methods: {
    ...mapMutations("theme", ["updateTheme"]),
    selectChange(theme) {
      this.updateTheme({ theme });
    },
  },
};
</script>

<style scoped lang="scss"></style>
