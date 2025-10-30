// src/firebase.js

// Import fungsi yang kita butuhkan
import { initializeApp } from 'firebase/app'
// 👇 PASTIKAN BARIS INI ADA
import { getFirestore } from 'firebase/firestore'

// Konfigurasi dari screenshot Anda
const firebaseConfig = {
  apiKey: 'AizaSyC4m9tLzsKeWOJn8WDj8CjBlfJeoeiu4XQ',
  authDomain: 'tokoonline-latihan.firebaseapp.com',
  projectId: 'tokoonline-latihan',
  storageBucket: 'tokoonline-latihan.firebaseio.com',
  messagingSenderId: '840603479931',
  appId: '1:840603479931:web:cf4a7d392f20d0efda97de',
  measurementId: 'G-F23X18N0WB',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// 👇 INI ADALAH BAGIAN YANG HILANG.
// Kita inisialisasi database (db) dan 'export' agar bisa dipakai file lain.
export const db = getFirestore(app)
