<template>
    <div class="user-hero-container">
        <h1 class="user-hero-title">Siz orzu qilgan mebel san’ati</h1>
        <p class="user-hero-subtitle">Bizning mebel kolleksiyamiz sizning orzularingizni amalga oshiradi. Har bir detal
            — bu yuqori sifat, zamonaviy dizayn va qulaylikni birlashtirgan noyob asar.</p>
        <button class="user-hero-button">Buyurtma qilish</button>
    </div>
    <div class="user-products-container">
        <div class="user-products-text">
            <h1 class="user-products-title">Precision & Elegance, Since 2010.</h1>
            <div class="user-products-cards">
                <div class="user-products-card">
                    <div class="user-products-card-image">
                        <img src="/images/about/1.jpg" />
                    </div>
                    <div class="user-products-card-text">
                        <h1>Betakror san`at asari</h1>

                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt exercitationem soluta atque
                            facere similique neque officiis nulla dignissimos. Porro debitis neque dolores excepturi?
                            Voluptatem vel aut repellendus voluptate impedit natus!</p>
                    </div>
                </div>
                <div class="user-products-card">
                    <div class="user-products-card-image">
                        <img src="/images/about/2.jpg" />
                    </div>
                    <div class="user-products-card-text">
                        <h1>Betakror san`at asari</h1>

                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt exercitationem soluta atque
                            facere similique neque officiis nulla dignissimos. Porro debitis neque dolores excepturi?
                            Voluptatem vel aut repellendus voluptate impedit natus!</p>
                    </div>
                </div>
                <div class="user-products-card">
                    <div class="user-products-card-image">
                        <img src="/images/about/3.jpg" />
                    </div>
                    <div class="user-products-card-text">
                        <h1>Betakror san`at asari</h1>

                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt exercitationem soluta atque
                            facere similique neque officiis nulla dignissimos. Porro debitis neque dolores excepturi?
                            Voluptatem vel aut repellendus voluptate impedit natus!</p>
                    </div>
                </div>
            </div>

            <AppButton label="Xarid qilishga o'tish" type="ui-primary" class="mt-10"
                @click="$router.push('/products')" />
        </div>
    </div>

    <!-- top products -->
    <div class="top-container">
        <h1 class="top-title">Topdagi mahsulotlarimiz</h1>
        <div class="top-product-container" v-if="products.length > 0">
            <div class="top-product-card" v-for="el in products">
                <div>
                    <Carousel :value="el.image_urls" :show-navigators="false" :circular="true">
                        <template #item="{ data }">
                            <img :src="data" class="w-full" />
                        </template>
                    </Carousel>
                </div>

                <div class="top-product-text">
                    <h1 class="top-product-title">{{ el.title }}</h1>

                    <p class="top-product-description">{{ el.description }}</p>

                    <p class="top-product-size">Eni: {{ el.width }} sm</p>
                    <p class="top-product-size">Bo'yi/Diametri: {{ el.height }} sm</p>

                    <p class="top-product-price">
                        <span class="top-product-oldPrice">{{ (el.price * 50 / 100) + el.price }}$</span>
                        {{ el.price }} $
                    </p>
                </div>

                <div class="top-product-actions">
                    <button class="app-button-primary flex p-3 rounded-full" @click="addToCart(el)">
                        <i class="pi pi-cart-plus text-white"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <div class="features">
        <div class="feature">
            <i class="pi pi-shield"></i>
            <p>600,000+ mijozlar William Wood brendini tanladilar</p>
        </div>
        <div class="feature">
            <i class="pi pi-credit-card"></i>
            <p>3-12 oy davomida to'lovni qo'shimcha xarajatsiz amalga oshiring</p>
        </div>
        <div class="feature">
            <i class="pi pi-clock"></i>
            <p>90 kun ichida qaytarish va tezkor qaytish jarayoni</p>
        </div>
        <div class="feature">
            <i class="pi pi-truck"></i>
            <p>Buyuk Britaniya va Shimoliy Irlandiyaga bepul yetkazib berish</p>
        </div>
    </div>
    <UserReviews/>
    <ExclusiveOffer />
    <AppFooter />
    <Toast />
</template>
<script setup lang="ts">
import type { Product } from '~/types/helpers'
import UserCartSidebar from '~/components/client/UserCartSidebar.vue'
import UserReviews from '~/components/client/UserReviews.vue'


useHead({
    title: generateHeadTitle('Asosiy')
})

const { getProducts, addToCart: addToCartStore, userCart } = useProductStore()
const products = ref<Product[] | unknown>([])
const userCartSidebarRef = ref<InstanceType<typeof UserCartSidebar> | null>(null)

function addToCart(el: Product) {
  addToCartStore(el)
}

onMounted(() => {
  getProducts().then((data) => products.value = data)
})
</script>
<style src="~/assets/stylus/pages/index.styl"></style>
<style src="~/assets/scss/pages/index.scss"></style>