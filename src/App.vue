<template>
  <div>
    <WebHeader></WebHeader>
    <RouterView></RouterView>
    <WebFooter></WebFooter>
  </div>
  
</template>

<script setup>
import WebHeader from './components/header/WebHeader.vue';
import WebFooter from './components/footer/WebFooter.vue';
import { RouterView } from 'vue-router';
</script>

