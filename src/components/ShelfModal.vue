<script setup>
import { ref, inject } from 'vue';
import { IconBookmark, IconX } from '@tabler/icons-vue'
import { storeToRefs } from 'pinia';
import { useAuthStore } from '../stores/auth';
import { getStorage, uploadBytes, ref as getStorageRef  } from "firebase/storage";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const authStore = useAuthStore();
const db = inject('db');

const errorMessage = ref('');
const title = ref('');
const imageFile = ref();
const imageFileEncoded = ref('');
const { isPosting } = storeToRefs(authStore);

const isValidInputs = () => {
  if (title.value.trim().length === 0) {
    errorMessage.value = "タイトルを入力してください";
    return false;
  }

  if (imageFileEncoded.value === '') {
    errorMessage.value = "画像ファイルを指定してください";
    return false;
  }

  errorMessage.value = "";
  return true;
};

const onImageFileChange = (e) => {
  // イベント（e）から画像ファイルを取得する
  const { files } = e.target;
  const file = files[0];

  if (!file) {
    imageFileEncoded.value = '';
    errorMessage.value = "正しい画像ファイルを指定してください";
  } else {
    const reader = new FileReader();
    new Promise((resolve) => {
      reader.onloadend = (event) => resolve(event.target.result);
      reader.readAsDataURL(file);
    })
    .then((res) => {
      imageFileEncoded.value = res;
      errorMessage.value = "";
    })
    .catch((err) => {
      imageFileEncoded.value = '';
      errorMessage.value = "画像の処理に失敗しました";
      console.error(err.message);
    });
  }
};

const onSubmit = async () => {
  isPosting.value = true;

  if (isValidInputs()) {
    const file = imageFile.value.files[0];
    const storageFileName = `book-images/${file.name}`;

    const storage = getStorage();
    const storageRef = getStorageRef(storage, storageFileName);

    await uploadBytes(storageRef, file)
    .then(async (snapshot) => {
      console.log("ファイルをアップロードしました");

      const docRef =await addDoc(collection(db, 'books'), {
        bookTitle: title.value,
        bookImageLocation: storageFileName,
        createdAt: serverTimestamp()
      })
      .then(() => {
        title.value = '';
        imageFileEncoded.value = '';
        console.log("書籍情報が保存されました");
      })
      .catch((error) => {
        console.log("エラーにより書籍情報を保存できませんでした", error);
      });
    })
    .catch((error) => {
      console.log("エラーによりファイルをアップロードできませんでした", error);
    });
  }

  isPosting.value = false;
  document.getElementById('book_registration').close();
  location.reload();
};
</script>

<template>
  <div>
    <button
      class="btn btn-sm btn-outline btn-success book-registration__show-btn"
      onclick="book_registration.showModal()"
    >
      <IconBookmark class="mr-1.5"></IconBookmark>書籍の登録
    </button>
  </div>

  <dialog id="book_registration" class="modal">
    <div class="modal-box">
      <div class="flex justify-between">
        <h3 class="font-bold text-lg">書籍の新規登録</h3>
        <div class="modal-action mt-0">
          <form method="dialog">
            <button><IconX /></button>
          </form>
        </div>
      </div>
      <div class="alert alert-error w-full mt-3" v-if="errorMessage !== ''">
        <div class="w-full">
          {{ errorMessage }}
        </div>
      </div>
      <form @submit.prevent="onSubmit">
        <div class="form-control w-full mt-3">
          <label class="label" for="title">
            <span class="label-text text-lg">タイトル</span>
          </label>
          <input
            id="title"
            type="text"
            placeholder=""
            class="input input-bordered w-full"
            v-model="title"
          />
        </div>
        <div class="form-control w-full mt-3">
          <label class="label" for="file-uploader">
            <span class="label-text text-lg">表紙画像</span>
          </label>
          <input
            id="file-uploader"
            ref="imageFile"
            type="file"
            @change="onImageFileChange"
            class="file-input file-input-bordered w-full"
            accept=".jpg,.jpeg,.png,.gif, image/jpeg,image/png,image/gif"
          />
          <div class="mt-2 w-24 h-24 bg-gray-100 border border-gray-200">
            <img
              v-if="imageFileEncoded"
              class="w-full h-full object-contain"
              :src="imageFileEncoded"
              alt="アップロード画像"
            />
          </div>
        </div>
        <button
          type="submit"
          class="btn btn-outline btn-success w-full mt-5"
          :disabled="isPosting"
        >
          保存する
        </button>
      </form>
    </div>
  </dialog>
</template>

<style scoped>
.book-registration__show-btn {
  padding-right: 1.2rem;
}
</style>