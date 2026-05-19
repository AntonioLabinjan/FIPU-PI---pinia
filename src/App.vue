<script setup>
import { ref } from "vue"
import { useCartStore } from "@/stores/cartStore.js"

const cartStore = useCartStore()
const name = ref("")
const price = ref("")

function handleAdd() {
    if (!name.value || !price.value) return
    cartStore.addItem({ name: name.value, price: price.value })
    name.value = ""
    price.value = ""
}
</script>

<template>
    <h1>🛒 Košarica</h1>

    <div>
        <input v-model="name" placeholder="Naziv proizvoda" />
        <input v-model="price" type="number" placeholder="Cijena (€)" />
        <button @click="handleAdd">Dodaj</button>
    </div>

    <ul>
        <li v-for="(item, index) in cartStore.items" :key="index">
            {{ item.name }} – {{ item.price }} €
            <button @click="cartStore.removeItem(index)">Ukloni</button>
        </li>
    </ul>

    <p><strong>Ukupno: {{ cartStore.totalPrice }} €</strong></p>
</template>