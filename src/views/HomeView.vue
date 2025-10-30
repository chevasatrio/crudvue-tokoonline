<template>
  <div>
    <h1>Daftar Produk</h1>
    <router-link to="/add">Tambah Produk Baru</router-link>

    <div v-if="loading">Loading...</div>

    <ul v-else>
      <li v-for="product in products" :key="product.id">
        <strong>{{ product.name }}</strong> - Rp {{ product.price }} (Stok: {{ product.stock }})

        <router-link :to="`/view/${product.id}`"> [View] </router-link>

        <router-link :to="`/edit/${product.id}`"> [Edit] </router-link>
        <button @click="deleteProduct(product.id)">[Hapus]</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
// ... (Script setup Anda di sini, tidak perlu diubah) ...
import { ref, onMounted } from 'vue'
import { db } from '../firebase'
import { collection, getDocs, doc, deleteDoc } from 'firebase/firestore'

const products = ref([])
const loading = ref(true)

async function fetchProducts() {
  const querySnapshot = await getDocs(collection(db, 'products'))
  products.value = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  loading.value = false
}

async function deleteProduct(id) {
  if (confirm('Anda yakin ingin menghapus produk ini?')) {
    await deleteDoc(doc(db, 'products', id))
    fetchProducts()
  }
}

onMounted(fetchProducts)
</script>
