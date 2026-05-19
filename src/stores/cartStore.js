import { defineStore } from "pinia"
import { ref, computed } from "vue"

export const useCartStore = defineStore('cartStore', () => {

    const items = ref([])

    const totalPrice = computed(() => {
        return items.value.reduce((sum, item) => sum + Number(item.price), 0)
    })

    function addItem(item) {
        items.value.push(item)
    }

    function removeItem(index) {
        items.value.splice(index, 1)
    }

    return { items, totalPrice, addItem, removeItem }
})