<template>
  <div class="navbar-container">
    <div class="navbar-navigation-container">
      <div class="navbar-navigation-logo" @click="$router.push('/')">
        <img src="/logo.png" alt="Logo" />
        <h1>SHOD-ART</h1>
      </div>

      <!-- Основные ссылки (скрываются на мобильных) -->
      <div class="navbar-navigation-links">
        <NuxtLink 
          :to="el.to" 
          class="navbar-navigation-link" 
          v-for="el in navLinks"
          :key="el.to"
        >
          {{ el.name }}
        </NuxtLink>
      </div>
      
              <PrimeBadge :value="userCart.length" class="z-10">
                <AppButton
                  prefix-icon="shopping-cart"
                  @click="userCartSidebarRef.open()"
                />
              </PrimeBadge>
        
      <!-- Кнопка мобильного меню -->
      <button class="navbar-navigation-mobile-toggle" @click="toggleMobileMenu">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 12H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M3 6H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M3 18H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
    </div>

    <!-- Мобильное меню -->
    <div class="navbar-mobile-menu" :class="{ 'is-open': isMobileMenuOpen }">
      <div class="navbar-mobile-menu-header">
        <div class="navbar-navigation-logo">
          <img src="/logo.png" alt="Logo" />
          <h1>SHOD-ART</h1>
        </div>
        <button class="navbar-mobile-menu-close text-black" @click="toggleMobileMenu">
          <AppIcon icon="times"/>
        </button>
      </div>
      
      <NuxtLink 
        :to="el.to" 
        class="navbar-mobile-menu-link" 
        v-for="el in navLinks"
        :key="el.to"
        @click="toggleMobileMenu"
      >
        {{ el.name }}
      </NuxtLink>
    </div>
  </div>

  <UserCartSidebar ref="userCartSidebarRef"/>
</template>

<script setup lang="ts">
import PrimeBadge from 'primevue/overlaybadge'
import { ref } from 'vue';

const {userCart} = useProductStore()
const userCartSidebarRef = ref()

const navLinks = ref([
  {
    to: "/products",
    name: "Bizning mahsulotlar"
  },
  {
    to: "#about",
    name: "Biz haqimizda"
  },
  {
    to: "#exclusive",
    name: "Top mahsulotlarimiz"
  }
]);

const isMobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : '';
};
</script>
<style src="~/assets/scss/components/navbar.scss" />
