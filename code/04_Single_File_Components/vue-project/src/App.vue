<template>
  <h1>App.vue</h1>
  <TemplateRefInput />
  <MyComponent />
  <MyComponent />
  <!-- <MyComponent />
  <MyComponent />
  <MyComponent />
  <MyComponent />
  <MyComponent /> -->
</template>

<script setup>
import MyComponent from '@/components/MyComponent.vue';
import TemplateRefInput from './components/TemplateRefInput.vue';


</script>

<style scoped>
/* CSS scoped: 부모의 scoped 스타일이 자식 컴포넌트의 최상위 요소(div)에도 적용됨 */
/* 개발자 도구 Elements 탭에서 data-v-xxxx 속성 확인 */
div {
  color: red;
}
</style>
