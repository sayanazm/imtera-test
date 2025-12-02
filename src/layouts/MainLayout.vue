<script lang="ts" setup>
import { defineComponent } from "vue";
import SidebarMenu from "@/modules/SidebarMenu/components/SidebarMenu.vue";
import TransitionSlideFade from "@/ui/TransitionSlideFade.vue";

defineComponent({
  name: "MainLayout",
});
</script>

<template>
  <div class="main-layout">
    <SidebarMenu />
    <div class="main-layout__content content">
      <header class="content__header header">
        <button class="header__button" type="button">
          <span class="icon-exit" />
        </button>
      </header>
      <TransitionSlideFade>
        <RouterView />
      </TransitionSlideFade>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.main-layout {
  height: 100%;
  width: 100%;
  display: grid;
  grid-template-columns: 280px 1fr;

  .content {
    display: grid;
    grid-template-rows: 75px 1fr;

    .header {
      display: flex;
      align-items: center;
      justify-content: end;
      padding: 14px 46px 16px;
      border-bottom: 1px solid rgba(220, 228, 234, 1);

      &__button {
        width: 44px;
        height: 44px;

        .icon-exit {
          width: 44px;
          height: 44px;
          background-color: rgba(144, 154, 180, 1);
        }
      }
    }
  }
}
</style>
