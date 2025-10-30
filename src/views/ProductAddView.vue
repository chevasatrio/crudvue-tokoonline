<template>
  <div>
    <h1>Tambah Produk Baru</h1>
    <form @submit.prevent="addProduct">
      <div>
        <label>Nama Produk:</label>
        <input v-model="form.name" type="text" required />
      </div>
      <div>
        <label>Deskripsi:</label>
        <textarea v-model="form.description"></textarea>
      </div>
      <div>
        <label>Harga:</label>
        <input v-model.number="form.price" type="number" required />
      </div>
      <div>
        <label>Stok:</label>
        <input v-model.number="form.stock" type="number" required />
      </div>
      <button type="submit">Simpan</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useRouter } from 'vue-router';

const router = useRouter();
const form = ref({
  name: '',
  description: '',
  price: 0,
  stock: 0
});

async function addProduct() {
  try {
    await addDoc(collection(db, "products"), form.value);
    router.push('/'); // Kembali ke halaman utama
  } catch (error) {
    console.error("Error adding document: ", error);
  }
}
</script>