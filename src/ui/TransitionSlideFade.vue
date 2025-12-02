<script lang="ts" setup>
defineOptions({
  name: "TransitionSlideFade",
});
</script>

<template>
  <Transition name="fade-slide" mode="out-in">
    <slot />
  </Transition>
</template>

<style lang="scss" scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
