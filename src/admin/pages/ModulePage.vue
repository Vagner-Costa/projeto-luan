<template>
  <section class="admin-page admin-blank-module-page">
    <article class="admin-card admin-blank-module-frame">
      <button class="admin-tables-close admin-menu-close" type="button" :aria-label="t('cancel')" @click="$emit('close')"></button>
      <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
      <div class="admin-module-blank-space" aria-hidden="true"></div>
    </article>
  </section>
</template>

<script setup>
import EsferaLogo from "../../shared/components/EsferaLogo.vue";
import { adminT } from "../services/adminI18nService.js";

defineEmits(["close"]);

const props = defineProps({
  module: { type: Object, required: true },
  restaurant: { type: Object, required: true },
  language: { type: String, default: "en" },
  closedCommandRecords: { type: Array, default: () => [] }
});

function t(key) {
  return adminT(props.language, key);
}
</script>
