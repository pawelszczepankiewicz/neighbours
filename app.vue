<template>
  <div>
    <NuxtRouteAnnouncer />
    <AppLoader />
    <ChatModal />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script lang="ts" setup>
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { myFavourites } = useFavorites(); // Initialized favorites globally (should me moved to plugin)

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const receiverId = useState('receiverId', () => null); // initialized reciver id (I think not nessasary)
</script>
