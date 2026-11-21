<template>
  <div class="cover">
    <img
      :src="bgUrl"
      class="bg"
      :class="{ loaded: store.imgLoadStatus }"
      alt="cover"
      @load="imgLoadComplete"
      @error="imgLoadError"
    />
    <div class="gray" />
  </div>
</template>

<script setup>
import { mainStore } from "@/store";
import { Error } from "@icon-park/vue-next";

const store = mainStore();
const bgUrl = ref(null);
// Discover local wallpapers so newly added images join the rotation automatically.
const backgrounds = Object.keys(import.meta.glob("/public/images/background*.jpg")).map((path) =>
  path.replace("/public", ""),
);
let localBackground =
  backgrounds[Math.floor(Math.random() * backgrounds.length)] || "/images/background1.jpg";
let fallbackAttempted = false;

// 更换壁纸链接
const changeBg = (type) => {
  const sources = {
    0: localBackground,
    1: "https://api.dujin.org/bing/1920.php",
    2: "https://api.aixiaowai.cn/gqapi/gqapi.php",
    3: "https://api.aixiaowai.cn/api/api.php",
  };
  const nextUrl = sources[type] || localBackground;
  fallbackAttempted = false;
  // A fallback may already be showing this URL; no new load event will fire.
  if (nextUrl === bgUrl.value) return;
  store.setImgLoadStatus(false);
  bgUrl.value = nextUrl;
};

// Switch to another local wallpaper without leaving the homepage.
const nextWallpaper = () => {
  const candidates = backgrounds.filter((url) => url !== bgUrl.value);
  if (!candidates.length) return;
  localBackground = candidates[Math.floor(Math.random() * candidates.length)];
  store.coverType = "0";
  changeBg("0");
};

defineExpose({ nextWallpaper });

// Only the wallpaper waits for the image; page content is already available.
const imgLoadComplete = () => {
  store.setImgLoadStatus(true);
};

// 图片显示失败
const imgLoadError = () => {
  store.setImgLoadStatus(false);
  if (!fallbackAttempted && bgUrl.value !== localBackground) {
    fallbackAttempted = true;
    bgUrl.value = localBackground;
    return;
  }
  ElMessage({
    message: "壁纸暂时无法加载，仍可正常浏览主页",
    grouping: true,
    icon: h(Error, { theme: "filled", fill: "#efefef" }),
  });
};

// 监听壁纸切换
watch(
  () => store.coverType,
  (value) => {
    changeBg(value);
  },
);

onMounted(() => {
  // 加载壁纸
  changeBg(store.coverType);
});
</script>

<style lang="scss" scoped>
.cover {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: 0.25s;
  z-index: -1;
  background: linear-gradient(135deg, #253b54, #456d78);

  .bg {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    backface-visibility: hidden;
    opacity: 0;
    filter: blur(0) brightness(0.85);
    transition:
      filter 0.3s,
      transform 0.3s;
    &.loaded {
      opacity: 1;
      animation: fade 0.6s ease;
    }
  }
  .gray {
    opacity: 1;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-image:
      radial-gradient(rgba(0, 0, 0, 0) 0, rgba(0, 0, 0, 0.5) 100%),
      radial-gradient(rgba(0, 0, 0, 0) 33%, rgba(0, 0, 0, 0.3) 166%);
  }
}
</style>
