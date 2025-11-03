<script setup>
import { ref, inject, onMounted } from 'vue'
import { collection, getDocs, query, orderBy, doc, deleteDoc } from "firebase/firestore"; // ← deleteDoc と doc を追加！
import { getStorage, getDownloadURL, ref as getStorageRef  } from "firebase/storage";
import { IconTrash } from '@tabler/icons-vue'

const db = inject('db');

const myBooks = ref([]);
const getBooks = async () => {
  await getDocs(query(collection(db, "books"), orderBy("createdAt")))
  .then((snapshot) => {
    snapshot.forEach(async (doc) => {
      const data = doc.data();

      const book = {
        id: doc.id,
        title: data.bookTitle
      };

      const storage = getStorage();
      const storageRef = getStorageRef(storage, data.bookImageLocation);

      await getDownloadURL(storageRef)
      .then((url) => {
        book.image = url;
      })
      .catch((error) => {
        console.error('URL取得エラー', error);
      })
      .finally(() => {
        myBooks.value.push(book);
      });
    })
  })
  .catch((error) => {
    console.log("エラーにより取得できませんでした", error);
  })
};

// 🔽 ここが追加部分（Firestoreから削除）
const deleteBook = async (bookId) => {
  try {
    // Firestore の "books" コレクションから該当IDを削除
    await deleteDoc(doc(db, "books", bookId));

    // myBooks からも該当の本を除外して再代入
    myBooks.value = myBooks.value.filter((book) => book.id !== bookId);

    console.log(`削除しました: ${bookId}`);
  } catch (error) {
    console.error("削除エラー:", error);
  }
};

onMounted(async () => {
  await getBooks();
});
</script>

<template>
  <div class="p-5">
    <div class="max-w-5xl mx-auto">
      <div
        v-if="myBooks.length === 0"
        class="alert alert-info max-w-2xl mx-auto"
      >
        登録された本はありません。
      </div>

      <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        <div
          v-for="myBook in myBooks"
          :key="myBook.id"
          class="card card-compact bg-base-100 shadow"
        >
          <figure>
            <img :src="myBook.image" alt="" class="w-full" />
          </figure>
          <div class="card-body justify-between p-2">
            <h2 class="card-title font-semibold text-base">{{ myBook.title }}</h2>
            <div class="card-actions justify-end">
              <!-- TODO: 以下のbuttonをクリックしたときに、削除を実行する -->
              <!-- ✅ 削除ボタンにクリックイベント追加 -->
              <button
                class="btn btn-sm btn-outline btn-error pr-4"
                @click="deleteBook(myBook.id)"
              >
                <IconTrash></IconTrash>削除
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
