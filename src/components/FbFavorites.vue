<script setup>
import { ref, inject, onMounted } from 'vue'
import { doc, setDoc, getDoc } from "firebase/firestore"

const db = inject('db');
const mykey = ref("");

onMounted(() => {
  /*
  setDoc(doc(db, 'keys', 'mykey'), {
    value: 'myvalue'
  })
  .then(() => {
    console.log("正常に保存されました");
  })
  .catch((error) => {
    console.log("エラーにより保存できませんでした", error);
  });
  */

  const mydoc = doc(db, 'keys', 'mykey');

  getDoc(mydoc)
  .then((snapshot) => {
    if (snapshot.exists()) {
      console.log("データがありました", snapshot.data());
      mykey.value = snapshot.data().value;
    } else {
      console.log("データはありませんでした");
    }
  })
  .catch((error) => {
    console.log("エラーにより取得できませんでした", error);
  });
});
</script>

<template>
  <p class="mt-4">{{ mykey }}</p>
</template>

<style scoped>
</style>