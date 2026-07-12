<template>
  <section class="admin-auth-screen" @click.self="handleOutsideClick">
    <article class="admin-card auth-card admin-auth-single" :class="`auth-mode-${mode}`">
      <button
        class="admin-auth-close"
        type="button"
        aria-label="Fechar"
        @click="handleClose"
      ></button>
      <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />

      <template v-if="mode === 'register' || !country">
        <AdminCountrySelector
          v-model="countryCode"
          :countries="countries"
          :language="language"
          :label="t('countryLabel')"
          :search-placeholder="t('searchCountry')"
          @change="emitCountry"
        />
      </template>
      <div class="auth-heading">
        <p v-if="mode === 'register'" class="register-cta-text">{{ t("registerCta") }}</p>
        <p v-if="mode === 'recover'" class="recover-instruction-text">{{ recoverInstructionText() }}</p>
      </div>

      <form v-if="mode === 'login'" @submit.prevent="submitLogin">
        <label>{{ t("whatsapp") }}<input v-model="loginForm.login" autocomplete="username" placeholder="+55 12 99999-9999" /></label>
        <label>{{ t("password") }}<input v-model="loginForm.password" autocomplete="current-password" type="password" placeholder="********" /></label>
        <p v-if="message" :class="['admin-form-message', messageType]">{{ message }}</p>
        <div class="admin-login-actions">
          <button class="auth-primary-btn" type="submit" :disabled="!country">{{ t("enter") }}</button>
          <button class="admin-link-button" type="button" @click="mode = 'register'; clearMessage()">{{ t("registerCta") }}</button>
          <button class="admin-link-button" type="button" @click="mode = 'recover'; clearMessage()">{{ t("recoverPassword") }}</button>
        </div>
      </form>

      <form v-else-if="mode === 'register'" @submit.prevent="submitRegister">
        <label>{{ t("name") }}<input v-model="registerForm.name" autocomplete="name" /></label>
        <label>{{ t("whatsapp") }}<input v-model="registerForm.whatsapp" autocomplete="tel" placeholder="+55 12 99999-9999" /></label>
        <label>{{ t("password") }}<input v-model="registerForm.password" autocomplete="new-password" type="password" placeholder="********" /></label>
        <label>{{ t("confirmPassword") }}<input v-model="registerForm.confirmPassword" autocomplete="new-password" type="password" placeholder="********" /></label>
        <p v-if="message" :class="['admin-form-message', messageType]">{{ message }}</p>
        <div class="auth-form-actions">
          <button class="auth-secondary-btn" type="button" @click="returnToLogin">{{ t("cancel") }}</button>
          <button class="auth-primary-btn" type="submit" :disabled="!country">{{ t("registerCta") }}</button>
        </div>
        <div v-if="localAlert" class="admin-local-alert" role="alert" aria-live="assertive">
          <div class="admin-local-alert-box">
            <strong>{{ localAlert }}</strong>
          </div>
        </div>
        <i class="auth-gold-divider" aria-hidden="true"></i>
      </form>

      <form v-else @submit.prevent="sendRecovery">
        <label>{{ t("whatsapp") }}<input v-model="recoverPhone" autocomplete="tel" placeholder="+55 12 99999-9999" /></label>
        <p v-if="message" :class="['admin-form-message', messageType]">{{ message }}</p>
        <button class="auth-primary-btn" type="submit">{{ t("send") }}</button>
      </form>
    </article>
  </section>
</template>

<script setup>
import { reactive, ref, watch } from "vue";
import { createAdminSession, loginAdminUserAsync, registerAdminUserAsync } from "../services/adminAuthService.js";
import AdminCountrySelector from "../components/AdminCountrySelector.vue";
import { adminT } from "../services/adminI18nService.js";
import EsferaLogo from "../../shared/components/EsferaLogo.vue";

const props = defineProps({
  country: { type: Object, default: null },
  countries: { type: Array, required: true },
  language: { type: String, default: "en" },
  selectedCountryCode: { type: String, default: "" }
});
const emit = defineEmits(["authenticated", "country-change"]);

const authModeStorageKey = "esfera-admin-auth-mode";
const savedMode = readSessionValue(authModeStorageKey);
const mode = ref(["login", "register", "recover"].includes(savedMode) ? savedMode : "login");
const countryCode = ref(props.selectedCountryCode);
const message = ref("");
const messageType = ref("error");
const localAlert = ref("");
let localAlertTimer = 0;
const recoverPhone = ref("");
const loginForm = reactive({
  login: "",
  password: ""
});
const registerForm = reactive({
  name: "",
  whatsapp: "",
  password: "",
  confirmPassword: ""
});

watch(() => props.selectedCountryCode, value => {
  countryCode.value = value;
});

watch(mode, value => {
  writeSessionValue(authModeStorageKey, value);
});

function t(key) {
  return adminT(props.language, key);
}

function localLanguage() {
  return String(props.language || "en").toLowerCase().split("-")[0];
}

function recoverInstructionText() {
  const messages = {
    pt: "Para recuperar a senha, digite o mesmo telefone do cadastro.",
    en: "To recover the password, enter the same phone used for registration.",
    es: "Para recuperar la contraseña, ingresa el mismo teléfono del registro.",
    de: "Geben Sie zur Wiederherstellung das bei der Registrierung verwendete Telefon ein.",
    fr: "Pour récupérer le mot de passe, saisissez le même téléphone que celui de l'inscription.",
    it: "Per recuperare la password, inserisci lo stesso telefono usato per la registrazione.",
    nl: "Voer hetzelfde telefoonnummer in dat bij de registratie is gebruikt.",
    ru: "Для восстановления пароля введите тот же телефон, который использовался при регистрации.",
    zh: "要找回密码，请输入注册时使用的同一电话号码。",
    ja: "パスワードを復元するには、登録時と同じ電話番号を入力してください。",
    ko: "비밀번호를 복구하려면 등록에 사용한 동일한 전화번호를 입력하세요.",
    ar: "لاستعادة كلمة المرور، أدخل نفس الهاتف المستخدم في التسجيل.",
    pl: "Aby odzyskać hasło, wpisz ten sam telefon użyty przy rejestracji.",
    sv: "Ange samma telefonnummer som användes vid registreringen för att återställa lösenordet.",
    tr: "Şifreyi kurtarmak için kayıtta kullanılan aynı telefonu girin."
  };
  return messages[localLanguage()] || messages.en;
}

function passwordMismatchText() {
  const messages = {
    pt: "As senhas não conferem.",
    en: "Passwords do not match.",
    es: "Las contraseñas no coinciden.",
    de: "Die Passwörter stimmen nicht überein.",
    fr: "Les mots de passe ne correspondent pas.",
    it: "Le password non coincidono.",
    nl: "Wachtwoorden komen niet overeen.",
    ru: "Пароли не совпадают.",
    zh: "两次密码不一致。",
    ja: "パスワードが一致しません。",
    ko: "비밀번호가 일치하지 않습니다.",
    ar: "كلمتا المرور غير متطابقتين.",
    pl: "Hasła nie są zgodne.",
    sv: "Lösenorden matchar inte.",
    tr: "Şifreler eşleşmiyor."
  };
  return messages[localLanguage()] || messages.en;
}

function emitCountry() {
  emit("country-change", countryCode.value);
}

function clearMessage() {
  message.value = "";
  localAlert.value = "";
  if (localAlertTimer) {
    window.clearTimeout(localAlertTimer);
    localAlertTimer = 0;
  }
}

function showLocalAlert(text) {
  message.value = "";
  localAlert.value = text;
  if (localAlertTimer) window.clearTimeout(localAlertTimer);
  localAlertTimer = window.setTimeout(() => {
    localAlert.value = "";
    localAlertTimer = 0;
  }, 2600);
  document.activeElement?.blur?.();
}

function returnToLogin() {
  mode.value = "login";
  clearMessage();
}

function handleClose() {
  if (mode.value === "login") {
    window.location.assign(new URL("/", window.location.origin).href);
    return;
  }
  returnToLogin();
}

async function submitLogin() {
  try {
    const session = await loginAdminUserAsync({
      ...loginForm,
      countryCode: props.country?.code
    });
    message.value = "Login realizado.";
    messageType.value = "success";
    removeSessionValue(authModeStorageKey);
    emit("authenticated", session);
  } catch (error) {
    message.value = error.message;
    messageType.value = "error";
  }
}

async function submitRegister() {
  try {
    if (registerForm.password !== registerForm.confirmPassword) {
      showLocalAlert(passwordMismatchText());
      return;
    }
    if (!props.country) throw new Error("Escolha o pais antes de cadastrar.");
    const user = await registerAdminUserAsync({
      ...registerForm,
      countryCode: props.country.code,
      language: props.country.language,
      currency: props.country.currency
    });
    const session = createAdminSession(user, { countryCode: props.country.code });
    message.value = "Cadastro criado.";
    messageType.value = "success";
    removeSessionValue(authModeStorageKey);
    emit("authenticated", session);
  } catch (error) {
    if (String(error.message || "").includes("senhas") || String(error.message || "").includes("Passwords")) {
      showLocalAlert(passwordMismatchText());
      return;
    }
    message.value = error.message;
    messageType.value = "error";
  }
}

function sendRecovery() {
  message.value = t("recoverMessage");
  messageType.value = "success";
}

function handleOutsideClick() {
  if (mode.value === "register" || mode.value === "recover") {
    mode.value = "login";
    clearMessage();
    return;
  }
  window.location.assign(new URL("/", window.location.origin).href);
}

function readSessionValue(key) {
  try {
    return window?.sessionStorage?.getItem(key) || "";
  } catch {
    return "";
  }
}

function writeSessionValue(key, value) {
  try {
    window?.sessionStorage?.setItem(key, value);
  } catch {}
}

function removeSessionValue(key) {
  try {
    window?.sessionStorage?.removeItem(key);
  } catch {}
}
</script>



