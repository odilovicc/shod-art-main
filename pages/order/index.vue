<template>
    <div class="order-wrapper">
        <div class="order-title">Sizning savatingiz ({{ userCart.length }})</div>

        <div class="flex gap-10">
            <div class="flex flex-col gap-5 w-[50%]">
                <div class="order-usercart-container">
                    <div class="order-usercart-product" v-for="el in userCart">
                        <div class="flex gap-3 items-center">
                            <img :src="el.image_urls[0]" />
                            <div class="flex flex-col gap-1">
                                <span>Shod-Art</span>
                                <h1>{{ el.title }}</h1>
                            </div>
                        </div>
                        <p>{{ el.price }}$</p>
                        <AppButton type="danger-icon" prefix-icon="trash" />
                    </div>
                </div>
                <div class="order-delivery-container">
                    <h1 class="order-delivery-title">Yetkazib berish: <span>Shod-Art</span></h1>
                    <p class="order-delivery-time">Yetkazib berish 1 kun ichida amalga oshirib beriladi.</p>
                    <p>Yetkazib berish mahsulotlar soni: {{ userCart.length }}</p>

                    <div class="order-usercart-product mt-4" v-for="el in userCart">
                        <div class="flex gap-3 items-center">
                            <img :src="el.image_urls[0]" />
                            <div class="flex flex-col gap-1">
                                <span>Shod-Art</span>
                                <h1>{{ el.title }}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="order-checkout-container flex-1">
                <h1 class="order-checkout-title">Buyurtma sarhisobi</h1>

                <div class="order-checkout-fields">
                    <div class="order-checkout-field">
                        <div class="flex flex-col gap-1">
                            <h3 class="order-checkout-field-title">Umumiy mahsulotlar hisobi</h3>
                            <span>{{ userCart.length }} {{ userCart.length === 1 ? 'narsa' : 'narsalar' }}</span>
                        </div>
                        <h3>{{ calculateSubtotal }}$</h3>
                    </div>
                    <div class="order-checkout-field">
                        <div class="flex flex-col gap-1">
                            <h3 class="order-checkout-field-title">Yetkazib berish xizmati</h3>
                            <span>O'zbekiston bo'ylab</span>
                        </div>
                        <h3>5$</h3>
                    </div>

                    <div class="order-checkout-field-total">
                        <h3>Umumiy hisob</h3>
                        <h3>{{ calculateTotal }}$</h3>
                    </div>
                </div>

                <AppButton
                    label="Keyingi bosqichga o'tish"
                    class="mt-10"
                    @click="$router.push({name: RouterPaths.REGISTERORDER})"
                />
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { RouterPaths } from '~/types/router';


const { userCart } = useProductStore()

const calculateSubtotal = computed(() => {
  return userCart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
});

const calculateTotal = computed(() => {
  return (parseFloat(calculateSubtotal.value) + 5).toFixed(2);
});
</script>
<style src="~/assets/scss/pages/order.scss" />