<script setup>
import ShelfModal from './ShelfModal.vue'
import ShelfLogout from './ShelfLogout.vue'
</script>

<template>
  <div class="navbar bg-base-100 justify-between">
    <a href="./index.html" class="btn btn-ghost">
      <img src="/src/assets/logo.png" alt="Bookshelf"/>
    </a>
    <div class="flex gap-3">
      <ShelfModal />
      <ShelfLogout />
    </div>
  </div>
</template>