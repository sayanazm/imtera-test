<script lang="ts" setup>
import { defineComponent, ref } from "vue";

defineComponent({
  name: "ReviewsPage",
});

const inputLink = ref("");
</script>

<template>
  <div class="reviews-page">
    <h4>Подключить Яндекс</h4>

    <div class="reviews-page__info">
      <span>Укажите ссылку на Яндекс, пример</span>
      <a
        href="https://yandex.ru/maps/org/samoye_populyarnoye_kafe/1010501395/reviews/"
        target="_blank"
      >
        https://yandex.ru/maps/org/samoye_populyarnoye_kafe/1010501395/reviews/
      </a>
    </div>

    <input v-model="inputLink" type="url" placeholder="Введите ссылку" />

    <button type="submit">Сохранить</button>
    <span>123</span>
  </div>
</template>

<style lang="scss" scoped>
.reviews-page {
  display: flex;
  flex-direction: column;
  padding: 18px 35px;

  > h4 {
    color: rgba(37, 39, 51, 1);
    @include h4;
  }

  &__info {
    display: flex;
    gap: 7px;
    margin-top: 15px;
    align-items: center;

    > span {
      color: rgba(108, 117, 125, 1);
      @include body-m;
    }

    > a {
      color: rgba(120, 131, 151, 1);

      @include link;
    }
  }

  > input {
    margin-top: 9px;
    width: 480px;
    height: 15px;
    border-radius: 6px;
    border: 1px solid rgba(220, 228, 234, 1);
    padding: 4.5px 14px;
    color: rgba(120, 131, 151, 1);
    box-sizing: content-box;
    @include link;

    &:placeholder-shown {
      text-decoration: none;
    }
  }

  > button {
    margin-top: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 128px;
    height: 25px;
    background: rgba(51, 154, 240, 1);
    border-radius: 6px;
    color: rgba(255, 255, 255, 1);
    cursor: pointer;

    @include caption;
  }
}
</style>
