<template>
  <nav>
    <ul class="navigation-menu">
      <li
        v-for="item in menuItems"
        :key="item.item"
        :class="{ active: isActive(item.link) }"
      >
        <NuxtLink
          :to="localePath(item.link)"
          :class="{ active: isActive(item.link) }"
        >
          <div class="icon-container">
            <span :class="item.icon"></span>
            <span
              v-if="item.item === 'settings' && unreadCount > 0"
              class="badge"
            >
              {{ unreadCount }}
            </span>
            <!-- Use the combined badge for settings -->
            <CombinedRequestsBadge v-if="item.item === 'settings'" />
          </div>
        </NuxtLink>
      </li>
    </ul>
    <div class="mobile-safe-area"></div>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
const { chats } = useChats();
const localePath = useLocalePath();

const route = useRoute();
const unreadCount = computed(
  () => Object.values(chats.value).filter((chat) => chat.isUnread).length
);

const menuItems = ref([
  { item: 'favorites', icon: 'fa-regular fa-heart fa-lg', link: '/favorites' },
  { item: 'chat', icon: 'fa-regular fa-comment fa-lg', link: '/chat' },
  {
    item: 'home',
    icon: 'fa-solid fa-magnifying-glass-location fa-xl',
    link: '/',
  },
  { item: 'offers', icon: 'fa-solid fa-plus fa-lg', link: '/offers' },
  { item: 'settings', icon: 'fa-regular fa-user fa-lg', link: '/settings' },
]);

const isActive = (path: string) => route.path === localePath(path);
</script>

<style lang="scss" scoped>
nav {
  position: fixed;
  inset: auto 0 0 0;
  border-top: 1px solid var(--color-gray-light);
  border-bottom: 1px solid var(--color-gray-light);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  z-index: 1;
  width: 100%;
}

.navigation-menu {
  height: 60px;
  z-index: 10;
  width: 100%;
  max-width: 300px;
  display: flex;
  justify-content: space-evenly;
  list-style: none;
  padding: 0;
  margin: 0 auto;

  li {
    margin-top: 15px;
    cursor: pointer;
  }

  a {
    text-decoration: none;
    color: var(--color-black);

    &.active {
      color: var(--color-green);
    }
  }
}

.icon-container {
  position: relative;
  display: inline-block;
}

.badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: #ff4136;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.mobile-safe-area {
  background-color: var(--color-black);
  width: 100%;
  height: env(safe-area-inset-bottom);
  min-height: env(safe-area-inset-bottom);
}
</style>
