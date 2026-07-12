<template>
  <section class="rewards-page staff-immersive-page">
    <article class="admin-card staff-frame rewards-frame">
      <button class="admin-tables-close staff-page-close" type="button" :aria-label="t('cancel')" @click="$emit('close')"></button>
      <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />

      <button class="auth-primary-btn staff-add-btn" type="button" @click="openRewardModal">{{ t("addReward") }}</button>

      <section class="reward-config-stage">
        <div v-if="reward" class="reward-config-wrap">
        <article
          class="reward-config-card"
          :class="{ blocked: !reward.active }"
          role="button"
          tabindex="0"
          @click="openRewardModal"
          @keydown.enter.prevent="openRewardModal"
          @keydown.space.prevent="openRewardModal"
        >
          <span class="reward-config-main">
            <span class="reward-trophy-line" aria-hidden="true">
              <svg viewBox="0 0 96 96" focusable="false">
                <path d="M31 18h34v20c0 12.4-7.4 22-17 22s-17-9.6-17-22V18Z"></path>
                <path d="M31 27H18v7.5C18 44.2 24.4 51.8 34 53"></path>
                <path d="M65 27h13v7.5C78 44.2 71.6 51.8 62 53"></path>
                <path d="M48 60v10"></path>
                <path d="M39 70h18l5 9H34l5-9Z"></path>
                <path d="M31 82h34"></path>
                <path d="M40 29h16"></path>
                <path d="M40 38h16"></path>
                <path d="M48 25v20"></path>
                <path d="M23 18c-3 1.4-5.2 3.9-6.6 7"></path>
                <path d="M73 18c3 1.4 5.2 3.9 6.6 7"></path>
              </svg>
            </span>
          </span>
          <strong>{{ reward.prize }}</strong>
          <small>{{ t("stampValue") }}: {{ formatCurrency(reward.stampValue) }}</small>
          <em>{{ reward.active ? t("active") : t("blocked") }}</em>
        </article>
        <div class="reward-card-actions staff-status-actions">
          <button class="staff-icon-btn delete" type="button" :aria-label="t('deleteReward')" @click.stop="askDelete">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12"></path>
              <path d="M18 6L6 18"></path>
            </svg>
          </button>
          <button
            class="staff-icon-btn lock"
            :class="{ locked: !reward.active }"
            type="button"
            :aria-label="reward.active ? t('deactivateReward') : t('activateReward')"
            @click.stop="askToggle"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="6.5" y="10.5" width="11" height="9" rx="2.2"></rect>
              <path d="M8.5 10.5V8.4a3.5 3.5 0 0 1 7 0v2.1"></path>
              <path d="M12 14.1v2.4"></path>
            </svg>
          </button>
        </div>
        </div>
        <p v-else class="staff-empty">{{ t("noRewardConfigured") }}</p>
      </section>
    </article>

    <div v-if="modalOpen" class="admin-modal-layer" @click.self="closeModal">
      <article class="admin-card table-detail-modal staff-form-modal reward-form-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeModal"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ reward ? t("editReward") : t("addReward") }}</h2>

        <dl v-if="reward" class="staff-detail-summary">
          <div class="staff-status-row">
            <dt>{{ t("status") }}</dt>
            <dd>
              <span>{{ reward.active ? t("active") : t("blocked") }}</span>
            </dd>
          </div>
        </dl>

        <form class="staff-register-form reward-register-form" @submit.prevent="submitReward">
          <label>{{ t("rewardPrize") }}<input v-model="form.prize" autocomplete="off" /></label>
          <label>{{ t("stampValue") }}<input v-model.number="form.stampValue" inputmode="decimal" type="number" min="0" step="0.01" /></label>
          <p v-if="message" :class="['admin-form-message', messageType]">{{ message }}</p>
          <div class="compact-confirm-actions">
            <button type="button" @click="closeModal">{{ t("cancel") }}</button>
            <button class="admin-ok-button" type="submit">{{ t("save") }}</button>
          </div>
        </form>
      </article>
    </div>

    <div v-if="confirmOpen" class="admin-modal-layer compact-confirm-layer" @click.self="confirmOpen = false">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ confirmTitle }}</h2>
        <p>{{ confirmText }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="confirmOpen = false">{{ t("cancel") }}</button>
          <button class="admin-ok-button" type="button" @click="runConfirmAction">{{ t("ok") }}</button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import EsferaLogo from "../../shared/components/EsferaLogo.vue";
import { adminT } from "../services/adminI18nService.js";
import { deleteRewardConfig, fetchRewardConfig, readRewardConfig, saveRewardConfig } from "../services/adminRewardService.js";

const props = defineProps({
  restaurant: { type: Object, required: true },
  language: { type: String, default: "en" }
});

defineEmits(["close"]);

const rewardVersion = ref(0);
const modalOpen = ref(false);
const confirmOpen = ref(false);
const confirmMode = ref("");
const message = ref("");
const messageType = ref("success");
const form = reactive({ prize: "", stampValue: 0 });
let rewardSyncTimer = null;

const reward = computed(() => {
  rewardVersion.value;
  return readRewardConfig();
});
const confirmTitle = computed(() => confirmMode.value === "delete" ? t("deleteReward") : (reward.value?.active ? t("deactivateReward") : t("activateReward")));
const confirmText = computed(() => {
  if (confirmMode.value === "delete") return t("confirmDeleteReward");
  return reward.value?.active ? t("confirmDeactivateReward") : t("confirmActivateReward");
});

function t(key) {
  return adminT(props.language, key);
}

function openRewardModal() {
  const current = reward.value;
  form.prize = current?.prize || "";
  form.stampValue = Number(current?.stampValue || 0);
  message.value = "";
  modalOpen.value = true;
}

function closeModal() {
  modalOpen.value = false;
  message.value = "";
}

async function syncReward() {
  await fetchRewardConfig();
  rewardVersion.value += 1;
}

async function submitReward() {
  if (!String(form.prize || "").trim()) {
    message.value = t("rewardPrizeRequired");
    messageType.value = "error";
    return;
  }
  await saveRewardConfig({
    ...(reward.value || {}),
    prize: form.prize,
    stampValue: form.stampValue,
    active: reward.value?.active !== false
  });
  rewardVersion.value += 1;
  message.value = t("rewardSaved");
  messageType.value = "success";
  window.setTimeout(closeModal, 220);
}

function askDelete() {
  confirmMode.value = "delete";
  confirmOpen.value = true;
}

function askToggle() {
  confirmMode.value = "toggle";
  confirmOpen.value = true;
}

async function runConfirmAction() {
  if (confirmMode.value === "delete") {
    await deleteRewardConfig();
    closeModal();
  } else if (reward.value) {
    await saveRewardConfig({ ...reward.value, active: !reward.value.active });
  }
  rewardVersion.value += 1;
  confirmOpen.value = false;
}

function formatCurrency(value) {
  return new Intl.NumberFormat(props.language === "pt" ? "pt-BR" : props.language, {
    style: "currency",
    currency: props.restaurant.currency || "BRL"
  }).format(Number(value || 0));
}

onMounted(() => {
  void syncReward();
  rewardSyncTimer = window.setInterval(() => {
    if (document.hidden) return;
    void syncReward();
  }, 6000);
});

onBeforeUnmount(() => {
  if (rewardSyncTimer) window.clearInterval(rewardSyncTimer);
});
</script>
