# Zadatak: Pinia – Košarica za kupnju 🛒

## Opis zadatka

Napravi Vue aplikaciju s **Pinia spremnikom** koji simulira jednostavnu košaricu za kupnju.

---

## Što je potrebno napraviti

### 1. Pinia spremnik – `cartStore.js`

U mapi `src/stores/` napravi datoteku `cartStore.js` koja sadrži:

**State (reaktivne varijable):**
- `items` – lista proizvoda u košarici (svaki proizvod ima `name` i `price`)

**Getters (computed):**
- `totalPrice` – ukupna cijena svih proizvoda u košarici

**Actions (funkcije):**
- `addItem(item)` – dodaje proizvod u košaricu
- `removeItem(index)` – uklanja proizvod prema indeksu

---

### 2. Komponenta – `App.vue`

U `App.vue` koristi `cartStore` i prikaži:

- **Formu** s dva polja za unos: naziv proizvoda i cijena
- **Dugme** za dodavanje proizvoda u košaricu
- **Listu** svih proizvoda u košarici (naziv + cijena + dugme za uklanjanje)
- **Ukupnu cijenu** svih proizvoda

---

## Rješenje

### `src/stores/cartStore.js`

```js
import { defineStore } from "pinia"
import { ref, computed } from "vue"

export const useCartStore = defineStore('cartStore', () => {

    // STATE
    const items = ref([])

    // GETTER
    const totalPrice = computed(() => {
        return items.value.reduce((sum, item) => sum + Number(item.price), 0)
    })

    // ACTIONS
    function addItem(item) {
        items.value.push(item)
    }

    function removeItem(index) {
        items.value.splice(index, 1)
    }

    return { items, totalPrice, addItem, removeItem }
})
```

---

### `src/App.vue`

```html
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

    <!-- Forma za dodavanje -->
    <div>
        <input v-model="name" placeholder="Naziv proizvoda" />
        <input v-model="price" type="number" placeholder="Cijena (€)" />
        <button @click="handleAdd">Dodaj u košaricu</button>
    </div>

    <!-- Lista proizvoda -->
    <ul>
        <li v-for="(item, index) in cartStore.items" :key="index">
            {{ item.name }} – {{ item.price }} €
            <button @click="cartStore.removeItem(index)">Ukloni</button>
        </li>
    </ul>

    <!-- Ukupna cijena -->
    <p><strong>Ukupno: {{ cartStore.totalPrice }} €</strong></p>
</template>
```

---

## Ključni koncepti iz skripte

| Koncept | Primjer u zadatku |
|---|---|
| `defineStore()` | Definicija `cartStore` |
| `ref()` → state | `items` – lista proizvoda |
| `computed()` → getter | `totalPrice` – suma cijena |
| Funkcije → actions | `addItem`, `removeItem` |
| `useCartStore()` u komponenti | Pristup spremniku iz `App.vue` |
