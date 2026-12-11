<template>
  <div>
    <h1>Article Page</h1>
    <RouterLink :to="{ name: 'CreateView' }">
      [CREATE]
    </RouterLink>
    <hr>
    <ArticleList />
  </div>
</template>

<script setup>
import ArticleList from '@/components/ArticleList.vue';
import { useArticleStore } from '@/stores/articles';
import { onMounted } from 'vue';
import { RouterLink } from 'vue-router';

const store = useArticleStore()

onMounted(() => {
  store.getArticles()
})
</script>

<style>

</style>
