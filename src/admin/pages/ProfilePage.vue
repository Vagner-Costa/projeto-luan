<template>
  <section class="admin-page">
    <article class="admin-card wide">
      <small>{{ t("profile") }}</small>
      <h2>{{ t("editProfile") }}</h2>
      <form class="two-column-form" @submit.prevent="saveProfile">
        <label>{{ t("name") }}<input v-model="profile.name" autocomplete="name" /></label>
        <label>{{ t("whatsapp") }}<input v-model="profile.whatsapp" autocomplete="tel" /></label>
        <div class="full">
          <AdminCountrySelector
            v-model="profile.countryCode"
            :countries="countries"
            :language="language"
            :label="t('countryLabel')"
            :search-placeholder="t('searchCountry')"
          />
        </div>
        <p v-if="profileMessage" :class="['admin-form-message', profileMessageType]">{{ profileMessage }}</p>
        <button class="full" type="submit">{{ t("saveProfile") }}</button>
      </form>
    </article>

    <article class="admin-card wide">
      <small>{{ t("security") }}</small>
      <h2>{{ t("changePassword") }}</h2>
      <form class="two-column-form" @submit.prevent="savePassword">
        <label>{{ t("currentPassword") }}<input v-model="password.current" type="password" autocomplete="current-password" /></label>
        <label>{{ t("newPassword") }}<input v-model="password.next" type="password" autocomplete="new-password" /></label>
        <label class="full">{{ t("confirmNewPassword") }}<input v-model="password.confirm" type="password" autocomplete="new-password" /></label>
        <p v-if="passwordMessage" :class="['admin-form-message', passwordMessageType]">{{ passwordMessage }}</p>
        <button class="full" type="submit">{{ t("changePassword") }}</button>
      </form>
    </article>
  </section>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { changeAdminPassword, readAdminUser, updateAdminProfile } from "../services/adminAuthService.js";
import { getAdminCountries, resolveAdminCountry } from "../services/adminLocaleService.js";
import { adminT } from "../services/adminI18nService.js";
import AdminCountrySelector from "../components/AdminCountrySelector.vue";

const props = defineProps({
  session: { type: Object, required: true },
  language: { type: String, default: "en" }
});
const emit = defineEmits(["session-updated"]);

const countries = getAdminCountries();
const profile = reactive({ name: "", whatsapp: "", countryCode: "BR" });
const password = reactive({ current: "", next: "", confirm: "" });
const profileMessage = ref("");
const profileMessageType = ref("success");
const passwordMessage = ref("");
const passwordMessageType = ref("success");

function t(key) {
  return adminT(props.language, key);
}

onMounted(() => {
  const user = readAdminUser(props.session.userId);
  profile.name = user?.name || props.session.name || "";
  profile.whatsapp = user?.whatsapp || "";
  profile.countryCode = user?.countryCode || props.session.countryCode || "BR";
});

function saveProfile() {
  try {
    const country = resolveAdminCountry(profile.countryCode);
    const user = updateAdminProfile(props.session.userId, {
      ...profile,
      language: country?.language,
      currency: country?.currency
    });
    emit("session-updated", {
      ...props.session,
      name: user.name,
      countryCode: user.countryCode,
      language: user.language,
      currency: user.currency
    });
    profileMessage.value = "Cadastro atualizado.";
    profileMessageType.value = "success";
  } catch (error) {
    profileMessage.value = error.message;
    profileMessageType.value = "error";
  }
}

function savePassword() {
  try {
    changeAdminPassword(props.session.userId, password.current, password.next, password.confirm);
    password.current = "";
    password.next = "";
    password.confirm = "";
    passwordMessage.value = "Senha alterada.";
    passwordMessageType.value = "success";
  } catch (error) {
    passwordMessage.value = error.message;
    passwordMessageType.value = "error";
  }
}
</script>
