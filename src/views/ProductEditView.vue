<template>
  <div>
    <h1>Edit Produk</h1>
    <form @submit.prevent="updateProduct">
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
      <button type="submit">Update</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const productId = route.params.id;

const form = ref({
  name: '',
  description: '',
  price: 0,
  stock: 0
});

onMounted(async () => {
  const docRef = doc(db, "products", productId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    form.value = docSnap.data();
  } else {
    console.error("No such document!");
    router.push('/');
  }
});

async function updateProduct() {
  try {
    const docRef = doc(db, "products", productId);
    await updateDoc(docRef, form.value);
    router.push('/');
  } catch (error) {
    console.error("Error updating document: ", error);
  }
}
</script>