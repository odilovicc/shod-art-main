<template>
    <div class="reviews-wrapper">
        <img class="reviews-texture" src="/images/wood-pattern.png" />
        <h1 class="reviews-title">Bizdan mamnun mijozlar</h1>

        <PrimeCarousel :value="reviews" :show-indicators="false" :show-navigators="true" :circular="true">
            <template #item="{ data }">
                <div class="review-container">
                    <img class="review-image" :src="data.img" />
                    <div class="review-text">
                        <span class="review-master">Usta: Otabek Shavqiyev</span>
                        <h1 class="review-username">{{data.username}}</h1>
                        <p class="review-description">
                            "{{ data.description }}"
                        </p>
                    </div>
                </div>
            </template>
        </PrimeCarousel>
    </div>
</template>
<script setup lang="ts">
import PrimeCarousel from 'primevue/carousel'

const reviews = ref([
    {
        img: "/images/reviews/1.jpg",
        username: "Shodmonov Baxtiyor",
        description: "Men o‘zimning uyim uchun mebel buyurtma qilganman va natijadan juda mamnunman! Ishchilar aniq mening istagimga moslab, yuqori sifatli va zamonaviy dizayn yaratishdi.Materiallar sifatli, qo‘lda ishlov berish mukammal edi.Narxlari ham o‘rtacha bozorga qaraganda aniq o‘rinli.Xizmat ko‘rsatish ajoyib – har bir bosqichda maslahat berishdi va vaqtida yetkazib berdilar.Kattakon rahmat! Albatta, yana hamkorlik qilamiz va tanishlarimga ham tavsiya qilaman."
    },
    {
        img: "/images/reviews/8.jpeg",
        username: "Shodmonov Baxtiyor",
        description: "Men o‘zimning uyim uchun mebel buyurtma qilganman va natijadan juda mamnunman! Ishchilar aniq mening istagimga moslab, yuqori sifatli va zamonaviy dizayn yaratishdi.Materiallar sifatli, qo‘lda ishlov berish mukammal edi.Narxlari ham o‘rtacha bozorga qaraganda aniq o‘rinli.Xizmat ko‘rsatish ajoyib – har bir bosqichda maslahat berishdi va vaqtida yetkazib berdilar.Kattakon rahmat! Albatta, yana hamkorlik qilamiz va tanishlarimga ham tavsiya qilaman."
    },
    {
        img: "/images/reviews/3.jpg",
        username: "Shodmonov Baxtiyor",
        description: "Men o‘zimning uyim uchun mebel buyurtma qilganman va natijadan juda mamnunman! Ishchilar aniq mening istagimga moslab, yuqori sifatli va zamonaviy dizayn yaratishdi.Materiallar sifatli, qo‘lda ishlov berish mukammal edi.Narxlari ham o‘rtacha bozorga qaraganda aniq o‘rinli.Xizmat ko‘rsatish ajoyib – har bir bosqichda maslahat berishdi va vaqtida yetkazib berdilar.Kattakon rahmat! Albatta, yana hamkorlik qilamiz va tanishlarimga ham tavsiya qilaman."
    },
    {
        img: "/images/reviews/5.jpg",
        username: "Shodmonov Baxtiyor",
        description: "Men o‘zimning uyim uchun mebel buyurtma qilganman va natijadan juda mamnunman! Ishchilar aniq mening istagimga moslab, yuqori sifatli va zamonaviy dizayn yaratishdi.Materiallar sifatli, qo‘lda ishlov berish mukammal edi.Narxlari ham o‘rtacha bozorga qaraganda aniq o‘rinli.Xizmat ko‘rsatish ajoyib – har bir bosqichda maslahat berishdi va vaqtida yetkazib berdilar.Kattakon rahmat! Albatta, yana hamkorlik qilamiz va tanishlarimga ham tavsiya qilaman."
    },
])
</script>
<style src="~/assets/scss/components/reviews.scss"></style>