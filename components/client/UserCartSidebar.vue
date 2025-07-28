<template>
  <PrimeDrawer v-model:visible="visible" position="right" header="Savat"
    :style="{ width: '400px', background: '#f9f9f9' }" class="border-l border-gray-200">
    <template v-if="userCart.length > 0">
      <div v-for="product in userCart" :key="product.id" class="p-4 border-b flex justify-between items-center">
        <div>
          <div class="flex gap-2 items-center">
            <img :src="product.image_urls[0]" class="w-9" />
            <div class="flex flex-col gap-1">
              <p class="font-semibold">{{ product.title }}</p>
              <p class="text-gray-600 text-sm">Narxi: {{ product.price }}$</p>
            </div>
          </div>
        </div>
        <button @click="removeFromCart(product.id)" class="text-red-500 hover:text-red-700">
          <AppIcon icon="trash" />
        </button>
      </div>
      <div class="p-4 text-right">
        <p>Narx: <span class="font-bold">{{ subtotal }}$</span></p>
        <p>Yetkazib berish xizmati: <span class="font-bold">5 $</span></p>
        <p class="font-bold mt-2">Umumiy hisob: {{ total }}$</p>
        <AppButton label="Buyurtma berish" class="w-full mt-4 bg-yellow-600 text-white hover:bg-yellow-700"
          @click="checkoutOrder" />
      </div>
    </template>
    <template v-else>
      <AppSorry
        sorry-text="Sizning savatingiz bo'sh."
      />
    </template>
  </PrimeDrawer>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import PrimeDrawer from 'primevue/drawer'
import { RouterPaths } from '~/types/router'

const { userCart } = useProductStore()
const visible = ref(false)
const router = useRouter()

const subtotal = computed(() => userCart.reduce((sum, product) => sum + product.price, 0).toFixed(2))
const total = computed(() => (Number(subtotal.value) + 5).toFixed(2))

const open = () => {
  visible.value = true
}

const close = () => {
  visible.value = false
}

const removeFromCart = (id: number) => {
  // Logic to remove item from cart
  console.log(`Removing item with id ${id}`)
}


function checkoutOrder() {
  close()
  router.push({name: RouterPaths.ORDER})
}

watch(userCart, (newVal) => {
  if (newVal.length > 0 && !visible.value) {
    open()
  }
}, { deep: true })

watch(visible, (newVal) => {
  !newVal ? close() : open()
}, { deep: true })

defineExpose({ open, close })
</script>

<style scoped>
:deep(.p-drawer-header) {
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
}
</style>