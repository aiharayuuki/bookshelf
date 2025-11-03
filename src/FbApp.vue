<script setup>
import FbUserHome from './components/FbUserHome.vue'

import { ref } from 'vue';
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";

const mail = ref("");
const pass = ref("");
const errorMessage = ref("");
const currentUID = ref(null);

const auth = getAuth();

const logIn = () => {
  // ログインの実行
  signInWithEmailAndPassword(auth, mail.value, pass.value)
    .then((userCredential) => {
      // ログインに成功したときの処理
      const user = userCredential.user;
      console.log('ログインしました', user);
      errorMessage.value = "";
      mail.value = "";
      pass.value = "";
    })
    .catch((error) => {
      // ログインに失敗したときの処理
      errorMessage.value = "メールアドレスかパスワードが間違っています";
    });
};

// ログイン状態の変化を監視する
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log('状態：ログイン中');
    currentUID.value = user.uid;
  } else {
    // ログインに失敗したときの処理
    console.log('状態：ログアウト');
    currentUID.value = "";
  }
});
</script>

<template>
  <div class="w-auto p-4">
    <div v-if="currentUID === null">
    </div>

    <div v-else-if="currentUID === ''">
      <h1 class="text-3xl font-bold">ログイン</h1>

      <div class="alert alert-error w-6/12 mt-4" v-if="errorMessage !== ''">
          <div class="w-full">
              {{ errorMessage }}
          </div>
      </div>

      <form>
        <div class="form-control w-6/12 mt-4">
          <label for="mail" class="label">
              <span class="label-text">メールアドレス：</span>
          </label>
          <input type="email" v-model="mail" class="input input-bordered">
        </div>

        <div class="form-control w-6/12 mt-4">
          <label for="pass" class="label">
              <span class="label-text">パスワード：</span>
          </label>
          <input type="password" v-model="pass" class="input input-bordered">
        </div>

        <button type="button" class="btn btn-primary mt-7" @click="logIn">
          ログイン
        </button>
      </form>
    </div>

    <div v-else>
      <FbUserHome />
    </div>
  </div>
</template>

<style scoped>
</style>
