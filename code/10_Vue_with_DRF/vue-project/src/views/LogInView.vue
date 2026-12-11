<!-- views/LogInView.vue -->

<template>
  <div>
    <h1>Login Page</h1>
    <form @submit.prevent="login">
      <label for="username">username: </label>
      <input type="text" id="username" v-model.trim="username"><br>

      <label for="password">password: </label>
      <input type="password" id="password" v-model.trim="password"><br>

      <input type="submit" value="login">
    </form>
  </div>
</template>

<script setup>
import { useAccountStore } from '@/stores/accounts';
import { ref } from 'vue'

const accountStore = useAccountStore()

const username = ref(null)
const password = ref(null)

const login = function () {
  const payload = {
    username: username.value,
    password: password.value,
  }
  accountStore.login(payload)
}
</script>

<style>

</style>
