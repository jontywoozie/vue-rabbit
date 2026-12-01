import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cartStore = ref([])
  function addCart(cart) {
    const isExistent = cartStore.value.find((item) => item.skuId == cart.skuId)
    if (isExistent) {
      // 购物车中存在，在购物车中增加数量

    } else {
      cartStore.value.push(cart)
    }
  }
  return { cartStore, addCart }
},
  {
    persist: true,
  }
)
