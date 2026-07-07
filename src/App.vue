<template>
  <div v-html="cleanTemplate"></div>
</template>

<script setup>
import { nextTick, onMounted } from "vue";
import template from "./legacy-template.html?raw";
import { initClientApp } from "./legacy-client-app.js";

const cleanTemplate = template.trimStart();

onMounted(async () => {
  await nextTick();
  initClientApp();
});
</script>
