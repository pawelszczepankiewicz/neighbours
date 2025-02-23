<template>
  <section class="edit-section">
    <PageTitleBack title="Edit offer" />
    <NeighborsEditForm :offer-id="$route.params.id" />
  </section>
</template>

<style lang="scss" scoped>
.edit-section {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}
</style>
