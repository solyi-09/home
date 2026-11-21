<template>
  <footer
    id="footer"
    :class="{ blur: store.footerBlur, 'showing-lyrics': store.playerState && store.playerLrcShow }"
  >
    <Transition name="fade" mode="out-in">
      <div v-if="!store.playerState || !store.playerLrcShow" class="power">
        <span>
          Copyright&nbsp;&copy;
          <span v-if="siteStartDate?.length >= 4" class="site-start">
            {{ siteStartDate.substring(0, 4) }}
            -
          </span>
          {{ fullYear }}
          <a :href="siteUrl">{{ siteAnthor }}</a>
        </span>
        <!-- 以下信息请不要修改哦 -->
        <!-- <span class="hidden">
          &amp;&nbsp;Made&nbsp;by
          <a :href="config.github" target="_blank">
            {{ config.author }}
          </a>
        </span> -->
        <!-- 站点备案 -->
        <a v-if="siteIcp" href="https://beian.miit.gov.cn" target="_blank">
          &amp;
          {{ siteIcp }}
        </a>
        <a v-if="siteIcpMoe" :href="'https://icp.gov.moe/?keyword=' + siteIcpMoe" target="_blank">
          &amp; 萌ICP备 {{ siteIcpMoe }} 号
        </a>
      </div>
      <div v-else class="lrc">
        <Transition name="fade" mode="out-in">
          <div class="lrc-all" :key="store.getPlayerLrc">
            <music-one theme="filled" size="18" fill="#efefef" />
            <span class="lrc-text" v-html="store.getPlayerLrc" />
            <music-one theme="filled" size="18" fill="#efefef" />
          </div>
        </Transition>
      </div>
    </Transition>
    <a
      v-for="item in footerLinks"
      :key="item.link"
      class="stats"
      :href="item.link"
      target="_blank"
      rel="noopener noreferrer"
      >访问统计</a
    >
  </footer>
</template>

<script setup>
import { MusicOne } from "@icon-park/vue-next";
import { mainStore } from "@/store";
import siteLinks from "@/assets/siteLinks.json";
const footerLinks = siteLinks.filter((item) => item.group === "footer");

const store = mainStore();
const fullYear = new Date().getFullYear();

// 加载配置数据
const siteStartDate = ref(import.meta.env.VITE_SITE_START);
const siteIcp = ref(import.meta.env.VITE_SITE_ICP);
const siteIcpMoe = ref(import.meta.env.VITE_SITE_ICP_MOE);
const siteAnthor = ref(import.meta.env.VITE_SITE_ANTHOR);
const siteUrl = computed(() => {
  const url = import.meta.env.VITE_SITE_URL;
  if (!url) return "https://www.solyi.cn";
  // 判断协议前缀
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return "//" + url;
  }
  return url;
});
</script>

<style lang="scss" scoped>
#footer {
  width: 100%;
  position: relative;
  bottom: 0;
  left: 0;
  min-height: 54px;
  padding: 14px 16px;
  line-height: 26px;
  text-align: center;
  z-index: 0;
  font-size: 14px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0 16px;
  .power,
  .lrc {
    grid-column: 2;
    grid-row: 1;
    min-width: 0;
  }
  .stats {
    grid-column: 3;
    grid-row: 1;
    justify-self: end;
    white-space: nowrap;
    opacity: 0.7;
  }
  .stats:hover {
    opacity: 1;
  }

  .power {
    animation: fade 0.3s;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 14px;
  }
  &.showing-lyrics {
    grid-template-columns: 100px minmax(0, 1fr) 100px;
  }
  .lrc {
    padding: 0;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    .lrc-all {
      width: 100%;
      min-width: 0;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      .lrc-text {
        margin: 0 8px;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .i-icon {
        flex-shrink: 0;
        width: 18px;
        height: 18px;
        display: inherit;
      }
    }
  }
  &.blur {
    backdrop-filter: blur(10px);
    background: rgb(0 0 0 / 25%);
    font-size: 16px;
  }
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.15s ease-in-out;
  }
  @media (max-width: 900px) {
    &,
    &.showing-lyrics {
      grid-template-columns: minmax(0, 1fr) auto;
    }
    .power,
    .lrc {
      grid-column: 1;
    }
    .stats {
      grid-column: 2;
    }
  }
  @media (max-width: 720px) {
    font-size: 0.85rem;
    &.blur {
      font-size: 0.85rem;
    }
  }
  @media (max-width: 480px) {
    .hidden {
      display: none;
    }
  }
}
</style>
