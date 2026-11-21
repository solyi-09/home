<template>
  <!-- 壁纸 -->
  <Background ref="background" />
  <!-- 主界面 -->
  <main id="main">
    <div class="container">
      <section class="all" v-show="!store.setOpenState">
        <MainLeft />
        <MainRight v-show="!store.boxOpenState" />
        <Box v-show="store.boxOpenState" />
      </section>
      <section class="more" v-show="store.setOpenState" @click="store.setOpenState = false">
        <MoreSet />
      </section>
    </div>
    <button
      class="wallpaper-toggle"
      type="button"
      v-show="!store.setOpenState"
      @click="background?.nextWallpaper()"
    >
      切换壁纸
    </button>
    <!-- 页脚 -->
    <Footer v-show="!store.setOpenState" />
  </main>
</template>
<script setup>
import { helloInit, checkDays } from "@/utils/getTime.js";
import { mainStore } from "@/store";
import MainLeft from "@/views/Main/Left.vue";
import MainRight from "@/views/Main/Right.vue";
import Background from "@/components/Background.vue";
import Footer from "@/components/Footer.vue";
import Box from "@/views/Box/index.vue";
import MoreSet from "@/views/MoreSet/index.vue";
import cursorInit from "@/utils/cursor.js";

const store = mainStore();
const background = ref(null);

// 页面宽度
const getWidth = () => {
  store.setInnerWidth(window.innerWidth);
};

// 监听宽度变化
watch(
  () => store.innerWidth,
  (value) => {
    if (value < 990) {
      store.boxOpenState = false;
    }
  },
);

onMounted(() => {
  // 自定义鼠标
  cursorInit();

  // 屏蔽右键
  document.oncontextmenu = () => {
    ElMessage({
      message: "为了浏览体验，本站禁用右键",
      grouping: true,
      duration: 2000,
    });
    return false;
  };

  // 内容初始化不依赖壁纸或动画完成。
  helloInit();
  checkDays();

  // 监听当前页面宽度
  getWidth();
  window.addEventListener("resize", getWidth);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", getWidth);
});
</script>

<style lang="scss" scoped>
#main {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  animation: fade 0.35s ease;
  .container {
    width: 100%;
    min-height: calc(100% - 54px);
    margin: 0 auto;
    .all {
      width: 100%;
      min-height: calc(100dvh - 54px);
      padding: 64px 0.75rem 36px;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
    }
    .more {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: #00000080;
      backdrop-filter: blur(20px);
      z-index: 2;
      animation: fade 0.5s;
    }
    @media (max-width: 1200px) {
      padding: 0 2vw;
    }
  }
  .wallpaper-toggle {
    position: fixed;
    right: 20px;
    top: 18px;
    z-index: 3;
    padding: 9px 14px;
    border: 1px solid #ffffff30;
    border-radius: 20px;
    background: #00000040;
    backdrop-filter: blur(10px);
    color: white;
    font: inherit;
    font-size: 0.8rem;
    cursor: pointer;
    &:hover {
      background: #00000070;
    }
  }
  @media (max-width: 720px) {
    .container {
      padding: 0 20px;
      .all {
        flex-direction: column;
        align-items: stretch;
        gap: 24px;
        padding: 76px 0 28px;
        min-height: 0;
      }
    }
  }
}
</style>
