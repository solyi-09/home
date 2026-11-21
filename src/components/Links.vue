<template>
  <nav class="links" aria-label="网站导航">
    <div class="group-switch" role="group" aria-label="切换网站分类">
      <button
        v-for="group in groups"
        :key="group.id"
        type="button"
        :aria-pressed="activeGroup === group.id"
        :aria-controls="`links-${group.id}`"
        @click="activeGroup = group.id"
      >
        {{ group.name }}
      </button>
    </div>
    <div
      v-for="group in groups"
      :key="group.id"
      v-show="activeGroup === group.id"
      :id="`links-${group.id}`"
      :class="group.id === 'primary' ? 'primary-grid' : 'tool-grid'"
      role="region"
      :aria-label="group.name"
    >
      <a
        v-for="item in group.links"
        :key="item.link"
        class="item cards"
        :class="{ primary: group.id === 'primary' }"
        :href="item.link"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon :size="group.id === 'primary' ? 25 : 22"
          ><component :is="siteIcon[item.icon]"
        /></Icon>
        <span class="copy"
          ><span class="name">{{ item.name }}</span
          ><span class="description">{{ item.description }}</span></span
        >
      </a>
    </div>
  </nav>
</template>

<script setup>
import { Icon } from "@vicons/utils";
import { Book, Heart, BrandGithub, Compass, Pencil, School, Bolt, Photo } from "@vicons/tabler";
import siteLinks from "@/assets/siteLinks.json";

const siteIcon = { Book, Heart, BrandGithub, Compass, Pencil, School, Bolt, Photo };
const activeGroup = ref("primary");
const groups = [
  {
    id: "primary",
    name: "我的小天地",
    links: siteLinks.filter((item) => item.group === "primary"),
  },
  { id: "tools", name: "工具与推荐", links: siteLinks.filter((item) => item.group === "tools") },
];
</script>

<style lang="scss" scoped>
.links {
  margin-top: 28px;
  .group-switch {
    display: inline-flex;
    max-width: 100%;
    gap: 4px;
    padding: 4px;
    margin-bottom: 16px;
    border: 1px solid #ffffff20;
    border-radius: 12px;
    background: #00000030;
    backdrop-filter: blur(10px);
    button {
      border: 0;
      border-radius: 8px;
      padding: 10px 14px;
      font: inherit;
      font-size: 0.95rem;
      color: #ffffffb3;
      background: transparent;
      cursor: pointer;
      transition:
        background 0.2s,
        color 0.2s;
      &:hover {
        color: #fff;
        background: #ffffff10;
      }
      &[aria-pressed="true"] {
        color: #fff;
        background: #ffffff26;
      }
    }
  }
  .primary-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }
  .item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 18px 14px;
    border: 1px solid #ffffff18;
    border-radius: 12px;
    min-width: 0;
    &:hover {
      background: #00000060;
      transform: translateY(-2px);
    }
    .xicon {
      flex-shrink: 0;
    }
    .copy {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    .name {
      font-size: 1rem;
      overflow-wrap: anywhere;
    }
    .description {
      font-size: 0.75rem;
      line-height: 1.5;
      opacity: 0.65;
    }
    &.primary {
      flex-direction: column;
      align-items: flex-start;
      min-height: 128px;
    }
  }
  .tool-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    padding-bottom: 8px;
  }
  @media (min-width: 721px) and (max-width: 990px) {
    .primary-grid {
      grid-template-columns: 1fr;
    }
    .item.primary {
      flex-direction: row;
      align-items: center;
      min-height: 0;
      padding: 14px;
    }
    .tool-grid {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 380px) {
    .primary-grid {
      gap: 8px;
    }
    .item {
      padding: 14px 10px;
    }
    .tool-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
