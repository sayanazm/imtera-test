<script lang="ts" setup>
import { MENU_ITEMS } from "@/modules/SidebarMenu/constants";

defineOptions({
  name: "SidebarMenu",
});
</script>

<template>
  <div class="sidebar-menu">
    <img class="sidebar-menu__logo" src="@/assets/logo.svg" alt="logo" />
    <span class="sidebar-menu__account-name">Название аккаунта</span>
    <div
      v-for="(item, index) in MENU_ITEMS"
      :key="index"
      class="sidebar-menu__item item"
    >
      <div class="item__info info">
        <span :class="item.icon" class="info__icon" />
        <span class="info_title">{{ item.title }}</span>
      </div>

      <nav class="item__children children">
        <RouterLink
          v-for="(child, childIndex) in item.children"
          :key="childIndex"
          class="children__child"
          :to="child.to"
        >
          {{ child.title }}
        </RouterLink>
      </nav>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.sidebar-menu {
  display: flex;
  flex-direction: column;
  gap: 14px;
  background-color: #f6f8fa;
  box-shadow: 0 4px 3px 0 rgba(229, 229, 229, 1);
  padding: 30px 15px;

  &__logo {
    margin-left: 14px;
    width: 160px;
  }

  &__account-name {
    color: rgba(108, 117, 125, 1);

    @include title;
  }

  .item {
    display: flex;
    flex-direction: column;
    gap: 3px;

    .info {
      display: flex;
      gap: 12px;
      align-items: center;
      height: 48px;
      border-radius: 12px;
      padding: 12px 14px;
      box-shadow: 0 2px 1px 0 rgba(0, 0, 0, 0.02);
      background: rgba(255, 255, 255, 1);

      &__icon {
        width: 24px;
        height: 24px;
        background-color: rgba(220, 228, 234, 1);
      }

      &__title {
        color: rgba(54, 55, 64, 1);

        @include subtitle;
      }
    }

    .children {
      display: flex;
      flex-direction: column;
      gap: 3px;

      &__child {
        height: 23px;
        padding: 4px 0 4px 50px;
        border-radius: 12px;
        color: rgba(54, 55, 64, 1);

        @include body-s;
      }

      :not(.router-link-active) {
        background: rgba(255, 255, 255, 1);
        box-shadow: 0 2px 1px 0 rgba(0, 0, 0, 0.02);
      }
    }
  }
}
</style>
