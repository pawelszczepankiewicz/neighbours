<template>
  <nav>
    <ul>
      <li
        v-for="item in menuItems"
        :key="item.item"
        :class="{ active: isActive(item.link) }"
      >
        <NuxtLink :to="item.link" :class="{ active: isActive(item.link) }">
          <span :class="item.icon"></span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

const menuItems = ref([
  { item: 'favorites', icon: 'fa-regular fa-heart fa-lg', link: '/favorites' },
  { item: 'chat', icon: 'fa-regular fa-comment fa-lg', link: '/chat' },
  { item: 'home', icon: 'fa-solid fa-satellite-dish fa-xl', link: '/' },
  { item: 'offers', icon: 'fa-solid fa-bullhorn fa-lg', link: '/offers' },
  { item: 'settings', icon: 'fa-regular fa-user fa-lg', link: '/settings' },
]);

const isActive = (path: string) => route.path === path;
</script>

<style lang="scss" scoped>
nav {
  position: fixed;
  inset: auto 0 0 0;
  border-top: 1px solid var(--color-gray-light);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;

  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);

  ul {
    width: 100%;
    max-width: 300px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    cursor: pointer;
  }

  a {
    text-decoration: none;
    color: var(--color-balck);

    &.active {
      color: var(--color-green);
    }
  }
}
</style>
