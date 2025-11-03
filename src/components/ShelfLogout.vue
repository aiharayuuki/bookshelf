<script setup>
import { getAuth, signOut } from "firebase/auth";
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
const auth = getAuth();

const onClickLogOut = () => {
  signOut(auth)
    .then(() => {
      // ログアウトに成功したときの処理
      console.log('ログアウトしました');
    })
    .catch((error) => {
      // ログアウトに失敗したときの処理
      console.error('ログアウトエラー', error);
    });
};
</script>

<template>
  <button
    @click="onClickLogOut"
    class="btn btn-sm btn-outline"
  >
    ログアウト
  </button>
</template>

<style scoped>
</style>