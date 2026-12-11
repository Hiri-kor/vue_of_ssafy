<!-- App.vue -->

<template>
  <header>
    <nav>
      <RouterLink :to="{ name:'ArticleView' }">Articles</RouterLink> |
      <RouterLink :to="{ name:'SignUpView' }">SignUpPage</RouterLink> |
      <RouterLink :to="{ name:'LogInView' }">LoginPage</RouterLink>
      <form @submit.prevent="logout">
        <input type="submit" value="logout">
      </form>
    </nav>
  </header>
  <RouterView />
</template>

<script setup>
import { RouterView, RouterLink } from 'vue-router'
import { useAccountStore } from './stores/accounts';

const accountStore = useAccountStore()
const logout = function () {
  accountStore.logout()
}
</script>

<style scoped>
</style>
