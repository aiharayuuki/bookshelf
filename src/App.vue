<script setup>
import ShelfHeader from './components/ShelfHeader.vue'
import ShelfMessage from './components/ShelfMessage.vue'
import ShelfBooks from './components/ShelfBooks.vue'
import ShelfLogin from './components/ShelfLogin.vue'

import { useAuthStore } from './stores/auth';
import { getAuth, onAuthStateChanged } from "firebase/auth";

const authStore = useAuthStore();
const auth = getAuth();

// ログイン状態の変化を監視する
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log('状態：ログイン中');
    authStore.currentUID = user.uid;
  } else {
    // ログインに失敗したときの処理
    console.log('状態：ログアウト');
    authStore.currentUID = "";
  }
});
</script>

<template>
    <div v-if="authStore.currentUID === null">
    </div>

    <div v-else-if="authStore.currentUID === ''">
      <ShelfLogin />
    </div>

    <div v-else>
      <ShelfHeader />
      <ShelfMessage />
      <ShelfBooks />
    </div>
</template>