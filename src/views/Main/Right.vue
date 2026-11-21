<template>
  <div class="right">
    <div class="widgets"><Func /></div>
    <Link />
  </div>
</template>

<script setup>
import Func from "@/views/Func/index.vue";
import Link from "@/components/Links.vue";
</script>

<style lang="scss" scoped>
.right {
  width: 50%;
  min-width: 0;
  margin-left: 0.75rem;
  @media (max-width: 720px) {
    width: 100%;
    margin-left: 0;
    display: flex;
    flex-direction: column;
    .links {
      order: 0;
      margin-top: 0;
    }
    .widgets {
      order: 1;
      margin-top: 24px;
    }
  }
}
</style>
