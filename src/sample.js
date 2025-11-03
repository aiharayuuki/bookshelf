import './app.css'

import { createApp } from 'vue'
import FbApp from './FbApp.vue'
import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore";    // 追記

const firebaseConfig = {
  apiKey: "AIzaSyCMXbvxE7mManwrR4easBLA3kDWQMfKqDs",
  authDomain: "bookshelf-c9516.firebaseapp.com",
  projectId: "bookshelf-c9516",
  storageBucket: "bookshelf-c9516.firebasestorage.app",
  messagingSenderId: "554381748233",
  appId: "1:554381748233:web:ef4c0caa540492e01f70d8"
};

const fb = initializeApp(firebaseConfig);
const db = getFirestore(fb);    // 追記

// 以下の1行を修正
createApp(FbApp).provide('db', db)
                .mount('#app');