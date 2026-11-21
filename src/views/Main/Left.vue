<template>
  <div class="left">
    <Message />
    <SocialLinks />
  </div>
</template>

<script setup>
import Message from "@/components/Message.vue";
import SocialLinks from "@/components/SocialLinks.vue";
</script>

<style lang="scss" scoped>
.left {
  // flex: 1 0 0%;
  width: 50%;
  margin-right: 10px;
  transform: translateY(20px);

  @media (max-width: 720px) {
    transform: none;
    margin-right: 0;
    width: 100%;
  }
}
</style>
