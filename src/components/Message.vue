<template>
  <!-- 基本信息 -->
  <div class="message">
    <!-- Logo -->
    <div class="logo">
      <div class="avatar">
        <img class="logo-img" :src="siteLogo" alt="logo" />
        <span v-for="spark in 5" :key="spark" class="avatar-spark" aria-hidden="true" />
      </div>
      <div :class="{ name: true, 'text-hidden': true, long: siteUrl[0].length >= 6 }">
        <span class="bg">{{ siteUrl[0] }}</span>
        <span class="sm">.{{ siteUrl[1] }}</span>
      </div>
    </div>
    <!-- 简介 -->
    <div class="description cards" @click="changeBox">
      <div class="content">
        <Icon size="16">
          <QuoteLeft />
        </Icon>
        <Transition name="fade" mode="out-in">
          <div :key="descriptionText.hello + descriptionText.text" class="text">
            <p>{{ descriptionText.hello }}</p>
            <p>{{ descriptionText.text }}</p>
          </div>
        </Transition>
        <Icon size="16">
          <QuoteRight />
        </Icon>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@vicons/utils";
import { QuoteLeft, QuoteRight } from "@vicons/fa";
import { Error } from "@icon-park/vue-next";
import { mainStore } from "@/store";
const store = mainStore();

// 主页站点logo
const siteLogo = import.meta.env.VITE_SITE_MAIN_LOGO;
// 站点链接
const siteUrl = computed(() => {
  const url = import.meta.env.VITE_SITE_URL;
  if (!url) return "solyi.cn".split(".");
  // 判断协议前缀
  if (url.startsWith("http://") || url.startsWith("https://")) {
    const urlFormat = url.replace(/^(https?:\/\/)/, "");
    return urlFormat.split(".");
  }
  return url.split(".");
});

// 简介区域文字
const descriptionText = reactive({
  hello: import.meta.env.VITE_DESC_HELLO,
  text: import.meta.env.VITE_DESC_TEXT,
});

// 切换右侧功能区
const changeBox = () => {
  if (store.getInnerWidth >= 990) {
    store.boxOpenState = !store.boxOpenState;
  } else {
    ElMessage({
      message: "当前页面宽度不足以开启盒子",
      grouping: true,
      icon: h(Error, {
        theme: "filled",
        fill: "#efefef",
      }),
    });
  }
};

// 监听状态变化
watch(
  () => store.boxOpenState,
  (value) => {
    if (value) {
      descriptionText.hello = import.meta.env.VITE_DESC_HELLO_OTHER;
      descriptionText.text = import.meta.env.VITE_DESC_TEXT_OTHER;
    } else {
      descriptionText.hello = import.meta.env.VITE_DESC_HELLO;
      descriptionText.text = import.meta.env.VITE_DESC_TEXT;
    }
  },
);
</script>

<style lang="scss" scoped>
.message {
  .logo {
    display: flex;
    flex-direction: row;
    align-items: center;
    animation: fade 0.5s;
    max-width: 550px;
    .avatar {
      position: relative;
      width: 96px;
      aspect-ratio: 1;
      flex-shrink: 0;
    }
    .avatar-spark {
      position: absolute;
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: #fff;
      box-shadow:
        0 0 4px 1px #ffffffb3,
        0 0 8px #e8efff66;
      pointer-events: none;
      opacity: 0.2;
      animation: avatar-twinkle 4.8s ease-in-out infinite;
      &:nth-of-type(1) {
        top: -5px;
        left: 34%;
        animation-delay: -0.6s;
      }
      &:nth-of-type(2) {
        top: 20%;
        right: -5px;
        animation-delay: -2.4s;
      }
      &:nth-of-type(3) {
        bottom: 4%;
        right: 12%;
        animation-delay: -3.7s;
      }
      &:nth-of-type(4) {
        bottom: 18%;
        left: -6px;
        animation-delay: -1.5s;
      }
      &:nth-of-type(5) {
        top: 10%;
        left: 9%;
        animation-delay: -4.3s;
      }
    }
    .logo-img {
      display: block;
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 50%;
      border: 3px solid #fff;
      box-shadow:
        0 0 0 3px #ffffff55,
        0 0 0 8px #ffffff26,
        0 0 18px 3px #edf3ff40;
      animation: avatar-breathe 3.6s ease-in-out infinite;
      flex-shrink: 0;
    }
    .name {
      width: 100%;
      padding-left: 28px;
      transform: translateY(-8px);
      font-family: "Pacifico-Regular";

      .bg {
        font-size: 5rem;
      }

      .sm {
        margin-left: 6px;
        font-size: 2rem;
        @media (min-width: 720px) and (max-width: 789px) {
          display: none;
        }
      }
    }
    @media (max-width: 768px) {
      .name {
        height: 128px;
        .bg {
          font-size: 4.5rem;
        }
      }
    }

    @media (max-width: 720px) {
      max-width: 100%;
    }
  }

  .description {
    padding: 1rem;
    margin-top: 3.5rem;
    max-width: 460px;
    animation: fade 0.5s;

    .content {
      display: flex;
      justify-content: space-between;

      .text {
        margin: 0.75rem 1rem;
        line-height: 2rem;
        margin-right: auto;
        transition: opacity 0.2s;

        p {
          &:nth-of-type(1) {
            font-family: "Pacifico-Regular";
          }
        }
      }

      .xicon:nth-of-type(2) {
        align-self: flex-end;
      }
    }
    @media (max-width: 720px) {
      max-width: 100%;
      pointer-events: none;
    }
  }
  @media (max-width: 720px) {
    .logo {
      justify-content: center;
      .avatar {
        width: clamp(64px, 18vw, 96px);
        flex-shrink: 0;
      }
      .name {
        width: auto;
        min-width: 0;
        height: auto;
        padding-left: 24px;
        transform: none;
        .bg {
          font-size: clamp(2.6rem, 11vw, 4.5rem);
        }
        .sm {
          font-size: clamp(1.1rem, 4.5vw, 1.8rem);
        }
      }
    }
    .description {
      margin-top: 24px;
    }
  }
}

@keyframes avatar-breathe {
  0%,
  100% {
    box-shadow:
      0 0 0 3px #ffffff55,
      0 0 0 6px #ffffff18,
      0 0 12px 2px #edf3ff26;
  }
  50% {
    box-shadow:
      0 0 0 3px #ffffff88,
      0 0 0 10px #ffffff45,
      0 0 24px 5px #edf3ff59;
  }
}

@keyframes avatar-twinkle {
  0%,
  65%,
  100% {
    opacity: 0.15;
    transform: scale(0.65);
  }
  30% {
    opacity: 0.85;
    transform: scale(1.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .message .logo .logo-img,
  .message .logo .avatar-spark {
    animation: none;
  }
}
</style>
