<template>
  <div>
    <div v-if="loading">Loading...</div>

    <div v-else-if="product">
      <h1>Detail Produk: {{ product.name }}</h1>
      <p><strong>Deskripsi:</strong> {{ product.description || 'Tidak ada' }}</p>
      <p><strong>Harga:</strong> Rp {{ product.price }}</p>
      <p><strong>Stok:</strong> {{ product.stock }} unit</p>

      <br />
      <router-link :to="`/edit/${productId}`">[Edit Produk Ini]</router-link> |
      <router-link to="/">[Kembali ke Daftar]</router-link>
    </div>

    <div v-else>
      <p>Produk tidak ditemukan.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '../firebase'
import { doc, getDoc } from 'firebase/firestore'
import { useRoute } from 'vue-router'

const route = useRoute() // Untuk mengambil ID dari URL
const productId = route.params.id // Mendapatkan ID produk dari URL

const product = ref(null) // Mulai dengan null
const loading = ref(true)

// Ambil data produk yang ada saat halaman dimuat
onMounted(async () => {
  try {
    const docRef = doc(db, 'products', productId)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      product.value = docSnap.data()
    } else {
      console.error('No such document!')
      // product.value tetap null
    }
  } catch (error) {
    console.error('Error fetching document:', error)
  } finally {
    loading.value = false
  }
})
</script>