import { baseCountries, worldCountryFallback, localizedCountryOverrides, countrySpeechLocales, countryNativeNameOverrides, countrySearchAliases } from "./data/countries.js";
import { translations, generatedInterfaceTranslations, rewardInterfaceTranslations, translatorInterfaceTranslations } from "./data/translations/index.js";
import { categoryOrder, fallbackImages, menuItems, englishMenuCopy, frenchMenuCopy, italianMenuCopy, generatedMenuCopies, staticMenuCopies } from "./data/menuItems.js";
import { createCountryCodeSet, isCountrySelectable } from "./services/countryService.js";
import { buildRewardQrPayload, renderRewardQrCanvas } from "./services/qrCodeService.js";
import { getStoredJson, getStoredNumber, setStoredJson, setStoredString } from "./services/storageService.js";
import { translateFromDictionary } from "./services/translationService.js";
import { fetchRedeemedRewardTickets, redeemRewardTicket, sendBillRequest, sendClientOrder, sendWaiterCall, syncClientCustomer } from "./services/clientApiService.js";
import {
  BASE_CURRENCY,
  convertAmount,
  createCurrencySnapshot,
  getCustomerPriceDisplayFromBase,
  renderCustomerPrice
} from "./shared/services/currencyDisplayService.js";
import { runSpherePortal } from "./shared/utils/spherePortal.js";
import { warmRouteOnIdle } from "./shared/services/routeWarmupService.js";

export function initClientApp() {
  if (window.__clienteAppStarted) return;
  window.__clienteAppStarted = true;
  warmRouteOnIdle("/admin.html");
  let countries = { ...baseCountries };


    const independentCountryCodes = createCountryCodeSet("AD,AE,AF,AG,AL,AM,AO,AR,AT,AU,AZ,BA,BB,BD,BE,BF,BG,BH,BI,BJ,BN,BO,BR,BS,BT,BW,BY,BZ,CA,CD,CF,CG,CH,CI,CL,CM,CN,CO,CR,CU,CV,CY,CZ,DE,DJ,DK,DM,DO,DZ,EC,EE,EG,ER,ES,ET,FI,FJ,FM,FR,GA,GB,GD,GE,GH,GM,GN,GQ,GR,GT,GW,GY,HN,HR,HT,HU,ID,IE,IL,IN,IQ,IR,IS,IT,JM,JO,JP,KE,KG,KH,KI,KM,KN,KP,KR,KW,KZ,LA,LB,LC,LI,LK,LR,LS,LT,LU,LV,LY,MA,MC,MD,ME,MG,MH,MK,ML,MM,MN,MR,MT,MU,MV,MW,MX,MY,MZ,NA,NE,NG,NI,NL,NO,NP,NR,NZ,OM,PA,PE,PG,PH,PK,PL,PS,PT,PW,PY,QA,RO,RS,RU,RW,SA,SB,SC,SD,SE,SG,SI,SK,SL,SM,SN,SO,SR,SS,ST,SV,SY,SZ,TD,TG,TH,TJ,TL,TM,TN,TO,TR,TT,TV,TW,TZ,UA,UG,US,UY,UZ,VA,VC,VE,VN,VU,WS,XK,YE,ZA,ZM,ZW");

    function isSelectableCountry(code) {
      return isCountrySelectable(independentCountryCodes, code);
    }








    Object.entries(rewardInterfaceTranslations).forEach(([lang, copy]) => {
      generatedInterfaceTranslations[lang] = { ...(generatedInterfaceTranslations[lang] || {}), ...copy };
    });

    Object.entries(translatorInterfaceTranslations).forEach(([lang, copy]) => {
      generatedInterfaceTranslations[lang] = { ...(generatedInterfaceTranslations[lang] || {}), ...copy };
    });
    const orderPreparingBillBlockedCopy = {
      pt: "Seu pedido ainda está em preparo. Chame o garçom para fechar a conta.",
      en: "Your order is still being prepared. Please call the waiter to close the bill.",
      es: "Tu pedido aún está en preparación. Llama al camarero para cerrar la cuenta.",
      it: "Il tuo ordine è ancora in preparazione. Chiama il cameriere per chiudere il conto.",
      fr: "Votre commande est encore en préparation. Appelez le serveur pour clôturer l'addition.",
      de: "Ihre Bestellung wird noch vorbereitet. Bitte rufen Sie den Kellner, um die Rechnung zu schließen.",
      ru: "Ваш заказ еще готовится. Позовите официанта, чтобы закрыть счет.",
      nl: "Je bestelling wordt nog bereid. Roep de ober om de rekening af te sluiten.",
      zh: "您的订单仍在准备中。请呼叫服务员结账。",
      ja: "ご注文はまだ準備中です。会計のためにスタッフをお呼びください。",
      ko: "주문이 아직 준비 중입니다. 계산을 위해 직원을 호출해 주세요.",
      ar: "لا يزال طلبك قيد التحضير. يرجى استدعاء النادل لإغلاق الحساب.",
      pl: "Twoje zamówienie jest nadal przygotowywane. Poproś kelnera o zamknięcie rachunku.",
      sv: "Din beställning förbereds fortfarande. Kalla på servitören för att stänga notan.",
      tr: "Siparişiniz hâlâ hazırlanıyor. Hesabı kapatmak için garsonu çağırın."
    };
    Object.entries(orderPreparingBillBlockedCopy).forEach(([lang, text]) => {
      generatedInterfaceTranslations[lang] = {
        ...(generatedInterfaceTranslations[lang] || {}),
        orderPreparingBillBlocked: text
      };
    });
    const clientRegisterCopy = {
      pt: { fullName: "Nome completo", phoneLogin: "Telefone/Login", confirmPassword: "Confirmar senha", passwordMismatch: "As senhas não conferem.", updateRegistration: "Atualizar cadastro", clientLoginTitle: "Entrar como cliente", clientLoginSubtitle: "Entre com seu telefone e senha para acessar seus benefícios.", clientSignupTitle: "Cadastre-se", clientSignupDesc: "Cadastre-se e tenha direito a benefícios.", signupButton: "Cadastrar", clientEnterButton: "Entrar", clientLoginInvalid: "Telefone ou senha inválidos.", clientRecoverSubtitle: "Digite o telefone do cadastro para recuperar sua senha.", clientProfileUpdated: "Cadastro atualizado." },
      en: { fullName: "Full name", phoneLogin: "Phone/Login", confirmPassword: "Confirm password", passwordMismatch: "Passwords do not match.", updateRegistration: "Update registration", clientLoginTitle: "Client login", clientLoginSubtitle: "Enter your phone and password to access your benefits.", clientSignupTitle: "Register", clientSignupDesc: "Register and get access to benefits.", signupButton: "Register", clientEnterButton: "Log in", clientLoginInvalid: "Invalid phone or password.", clientRecoverSubtitle: "Enter your registered phone to recover your password.", clientProfileUpdated: "Registration updated." },
      es: { fullName: "Nombre completo", phoneLogin: "Teléfono/Login", confirmPassword: "Confirmar contraseña", passwordMismatch: "Las contraseñas no coinciden.", updateRegistration: "Actualizar cadastro", clientLoginTitle: "Entrar como cliente", clientLoginSubtitle: "Ingresa tu teléfono y contraseña para acceder a tus beneficios.", clientSignupTitle: "Regístrate", clientSignupDesc: "Regístrate y accede a beneficios.", signupButton: "Registrar", clientEnterButton: "Entrar", clientLoginInvalid: "Teléfono o contraseña inválidos.", clientRecoverSubtitle: "Ingresa el teléfono registrado para recuperar tu contraseña.", clientProfileUpdated: "Cadastro actualizado." },
      it: { fullName: "Nome completo", phoneLogin: "Telefono/Login", confirmPassword: "Conferma password", passwordMismatch: "Le password non coincidono.", updateRegistration: "Aggiorna registrazione", clientLoginTitle: "Accesso cliente", clientLoginSubtitle: "Inserisci telefono e password per accedere ai benefici.", clientSignupTitle: "Registrati", clientSignupDesc: "Registrati e ottieni i benefici.", signupButton: "Registrati", clientEnterButton: "Accedi", clientLoginInvalid: "Telefono o password non validi.", clientRecoverSubtitle: "Inserisci il telefono registrato per recuperare la password.", clientProfileUpdated: "Registrazione aggiornata." },
      fr: { fullName: "Nom complet", phoneLogin: "Téléphone/Login", confirmPassword: "Confirmer le mot de passe", passwordMismatch: "Les mots de passe ne correspondent pas.", updateRegistration: "Mettre à jour l'inscription", clientLoginTitle: "Connexion client", clientLoginSubtitle: "Saisissez votre téléphone et mot de passe pour accéder aux avantages.", clientSignupTitle: "S'inscrire", clientSignupDesc: "Inscrivez-vous et profitez des avantages.", signupButton: "S'inscrire", clientEnterButton: "Connexion", clientLoginInvalid: "Téléphone ou mot de passe invalide.", clientRecoverSubtitle: "Saisissez le téléphone inscrit pour récupérer votre mot de passe.", clientProfileUpdated: "Inscription mise à jour." },
      de: { fullName: "Vollständiger Name", phoneLogin: "Telefon/Login", confirmPassword: "Passwort bestätigen", passwordMismatch: "Die Passwörter stimmen nicht überein.", updateRegistration: "Registrierung aktualisieren", clientLoginTitle: "Kundenlogin", clientLoginSubtitle: "Geben Sie Telefon und Passwort ein, um Vorteile zu nutzen.", clientSignupTitle: "Registrieren", clientSignupDesc: "Registrieren Sie sich und erhalten Sie Vorteile.", signupButton: "Registrieren", clientEnterButton: "Anmelden", clientLoginInvalid: "Telefon oder Passwort ungültig.", clientRecoverSubtitle: "Geben Sie das registrierte Telefon ein, um Ihr Passwort wiederherzustellen.", clientProfileUpdated: "Registrierung aktualisiert." },
      ru: { fullName: "Полное имя", phoneLogin: "Телефон/логин", confirmPassword: "Подтвердите пароль", passwordMismatch: "Пароли не совпадают.", updateRegistration: "Обновить регистрацию", clientLoginTitle: "Вход клиента", clientLoginSubtitle: "Введите телефон и пароль, чтобы получить доступ к преимуществам.", clientSignupTitle: "Зарегистрироваться", clientSignupDesc: "Зарегистрируйтесь и получите преимущества.", signupButton: "Регистрация", clientEnterButton: "Войти", clientLoginInvalid: "Неверный телефон или пароль.", clientRecoverSubtitle: "Введите зарегистрированный телефон для восстановления пароля.", clientProfileUpdated: "Регистрация обновлена." },
      nl: { fullName: "Volledige naam", phoneLogin: "Telefoon/Login", confirmPassword: "Bevestig wachtwoord", passwordMismatch: "Wachtwoorden komen niet overeen.", updateRegistration: "Registratie bijwerken", clientLoginTitle: "Klantlogin", clientLoginSubtitle: "Voer telefoon en wachtwoord in voor je voordelen.", clientSignupTitle: "Registreren", clientSignupDesc: "Registreer en ontvang voordelen.", signupButton: "Registreren", clientEnterButton: "Inloggen", clientLoginInvalid: "Ongeldige telefoon of wachtwoord.", clientRecoverSubtitle: "Voer je geregistreerde telefoon in om je wachtwoord te herstellen.", clientProfileUpdated: "Registratie bijgewerkt." },
      zh: { fullName: "全名", phoneLogin: "电话/登录", confirmPassword: "确认密码", passwordMismatch: "两次密码不一致。", updateRegistration: "更新注册信息", clientLoginTitle: "客户登录", clientLoginSubtitle: "输入电话和密码以访问权益。", clientSignupTitle: "注册", clientSignupDesc: "注册即可获得权益。", signupButton: "注册", clientEnterButton: "登录", clientLoginInvalid: "电话或密码无效。", clientRecoverSubtitle: "输入注册电话以找回密码。", clientProfileUpdated: "注册信息已更新。" },
      ja: { fullName: "氏名", phoneLogin: "電話/ログイン", confirmPassword: "パスワード確認", passwordMismatch: "パスワードが一致しません。", updateRegistration: "登録情報を更新", clientLoginTitle: "顧客ログイン", clientLoginSubtitle: "特典にアクセスするには電話番号とパスワードを入力してください。", clientSignupTitle: "登録", clientSignupDesc: "登録して特典を受け取ります。", signupButton: "登録", clientEnterButton: "ログイン", clientLoginInvalid: "電話番号またはパスワードが無効です。", clientRecoverSubtitle: "パスワード回復のため登録電話番号を入力してください。", clientProfileUpdated: "登録情報を更新しました。" },
      ko: { fullName: "이름", phoneLogin: "전화/로그인", confirmPassword: "비밀번호 확인", passwordMismatch: "비밀번호가 일치하지 않습니다.", updateRegistration: "등록 정보 수정", clientLoginTitle: "고객 로그인", clientLoginSubtitle: "혜택을 이용하려면 전화번호와 비밀번호를 입력하세요.", clientSignupTitle: "가입하기", clientSignupDesc: "가입하고 혜택을 받으세요.", signupButton: "가입", clientEnterButton: "로그인", clientLoginInvalid: "전화번호 또는 비밀번호가 올바르지 않습니다.", clientRecoverSubtitle: "비밀번호 복구를 위해 등록된 전화번호를 입력하세요.", clientProfileUpdated: "등록 정보가 수정되었습니다." },
      ar: { fullName: "الاسم الكامل", phoneLogin: "الهاتف/تسجيل الدخول", confirmPassword: "تأكيد كلمة المرور", passwordMismatch: "كلمتا المرور غير متطابقتين.", updateRegistration: "تحديث التسجيل", clientLoginTitle: "دخول العميل", clientLoginSubtitle: "أدخل الهاتف وكلمة المرور للوصول إلى المزايا.", clientSignupTitle: "سجّل", clientSignupDesc: "سجّل لتحصل على المزايا.", signupButton: "تسجيل", clientEnterButton: "دخول", clientLoginInvalid: "الهاتف أو كلمة المرور غير صحيحة.", clientRecoverSubtitle: "أدخل هاتف التسجيل لاستعادة كلمة المرور.", clientProfileUpdated: "تم تحديث التسجيل." },
      pl: { fullName: "Imię i nazwisko", phoneLogin: "Telefon/Login", confirmPassword: "Potwierdź hasło", passwordMismatch: "Hasła nie są zgodne.", updateRegistration: "Aktualizuj rejestrację", clientLoginTitle: "Logowanie klienta", clientLoginSubtitle: "Wpisz telefon i hasło, aby uzyskać dostęp do korzyści.", clientSignupTitle: "Zarejestruj się", clientSignupDesc: "Zarejestruj się i korzystaj z benefitów.", signupButton: "Zarejestruj", clientEnterButton: "Zaloguj", clientLoginInvalid: "Nieprawidłowy telefon lub hasło.", clientRecoverSubtitle: "Wpisz zarejestrowany telefon, aby odzyskać hasło.", clientProfileUpdated: "Rejestracja zaktualizowana." },
      sv: { fullName: "Fullständigt namn", phoneLogin: "Telefon/Login", confirmPassword: "Bekräfta lösenord", passwordMismatch: "Lösenorden matchar inte.", updateRegistration: "Uppdatera registrering", clientLoginTitle: "Kundinloggning", clientLoginSubtitle: "Ange telefon och lösenord för att komma åt förmåner.", clientSignupTitle: "Registrera dig", clientSignupDesc: "Registrera dig och få förmåner.", signupButton: "Registrera", clientEnterButton: "Logga in", clientLoginInvalid: "Ogiltigt telefonnummer eller lösenord.", clientRecoverSubtitle: "Ange registrerad telefon för att återställa lösenordet.", clientProfileUpdated: "Registrering uppdaterad." },
      tr: { fullName: "Ad soyad", phoneLogin: "Telefon/Giriş", confirmPassword: "Şifreyi onayla", passwordMismatch: "Şifreler eşleşmiyor.", updateRegistration: "Kaydı güncelle", clientLoginTitle: "Müşteri girişi", clientLoginSubtitle: "Avantajlara erişmek için telefon ve şifrenizi girin.", clientSignupTitle: "Kaydol", clientSignupDesc: "Kaydolun ve avantajlardan yararlanın.", signupButton: "Kaydol", clientEnterButton: "Giriş yap", clientLoginInvalid: "Telefon veya şifre geçersiz.", clientRecoverSubtitle: "Şifrenizi kurtarmak için kayıtlı telefonu girin.", clientProfileUpdated: "Kayıt güncellendi." }
    };
    Object.entries(clientRegisterCopy).forEach(([lang, copy]) => {
      generatedInterfaceTranslations[lang] = { ...(generatedInterfaceTranslations[lang] || {}), ...copy };
    });
    Object.entries(generatedInterfaceTranslations).forEach(([lang, copy]) => {
      translations[lang] = { ...translations.en, ...(translations[lang] || {}), ...copy, __uiReady: true };
    });

    translations.pt.countrySearchPlaceholder = "Pesquisar país...";
    translations.es.countrySearchPlaceholder = "Buscar país...";
    translations.de.countrySearchPlaceholder = "Land suchen...";


    countries = { ...countries, ...worldCountryFallback };

    Object.entries(localizedCountryOverrides).forEach(([code, override]) => {
      if (countries[code]) countries[code] = { ...countries[code], ...override };
    });



    let restaurantCountryCode = "BR";
    const LOYALTY_VALUE_PER_STAMP_USD = 20;
    const WAITER_SERVICE_RATE = 0.10;
    const ADMIN_TABLES_STORAGE_KEY = "esfera.admin.tables";
    const CLIENT_TABLE_SESSION_KEY = "saborarteTableSession";
    const CLIENT_CART_STORAGE_KEY = "saborarteCart";
    const CLIENT_REWARDED_CLOSURES_KEY = "saborarteRewardedTableClosures";
    const TABLE_TRANSFER_SESSION_KEY = "esfera_admin_table_transfers";
    function safeImage(item, index = 0) {
      return (item.images && item.images[index]) || (item.images && item.images[0]) || fallbackImages[item.category] || fallbackImages.mains;
    }













    const staticMenuLangs = new Set(Object.keys(staticMenuCopies));

    menuItems.forEach(item => {
      Object.entries(staticMenuCopies).forEach(([lang, copies]) => {
        const copy = copies[item.id];
        if (!copy) return;
        item.texts[lang] = copy.text;
        item.ingredients[lang] = copy.ingredients;
      });
    });
    const baseMenuItems = menuItems.map(item => structuredClone(item));

    let selectedCountry = "BR";
    let exchangeRates = {};
    let order = [];
    let confirmedOrder = [];
    let serverTableBill = { totalUSD: 0, items: [] };
    let lastKnownBillTotalUSD = 0;
    let summaryMode = "cart";
    let countryFilterQuery = "";
    let currentTableSession = resolveActiveTableSession(validateTableQrSession() || getStoredJson(CLIENT_TABLE_SESSION_KEY, null));
    const closedTableSessionTokens = new Set();
    let adminMenuCategories = [];
    order = readPersistedOrder();
    let orderSending = false;
    let tableSessionHeartbeatTimer = null;
    let tableSessionVisibilityListenerBound = false;
    let forceEnglishLanguage = sessionStorage.getItem("saborarteForceEnglishLanguage") === "1";
    const speechTranslationCache = new Map();
    const languageAssetPromises = new Map();
    const LANGUAGE_CACHE_VERSION = "2026-07-10-i18n-v10";

    const countrySelect = document.getElementById("countrySelect");
    const countrySelectLabel = document.getElementById("countrySelectLabel");
    const countrySearch = document.getElementById("countrySearch");
    const languageResetBtn = document.getElementById("languageResetBtn");
    const countryList = document.getElementById("countryList");
    const categoryBar = document.getElementById("categoryBar");
    const menu = document.getElementById("menu");
    const languageLoadingOverlay = document.getElementById("languageLoadingOverlay");
    const languageLoadingTitle = document.getElementById("languageLoadingTitle");
    const backToTop = document.getElementById("backToTop");
    const finishOrderBtn = document.getElementById("finishOrderBtn");
    const bottomRewardsBtn = document.getElementById("bottomRewardsBtn");
    const bottomTranslatorBtn = document.getElementById("bottomTranslatorBtn");
    const translatorPopover = document.getElementById("translatorPopover");
    const translatorStaffBtn = document.getElementById("translatorStaffBtn");
    const translatorCustomerBtn = document.getElementById("translatorCustomerBtn");
    const translatorStatus = document.getElementById("translatorStatus");
    const orderCount = document.getElementById("orderCount");
    const billChip = document.getElementById("billChip");
    const billChipTotal = document.getElementById("billChipTotal");
    const tableLine = document.getElementById("tableLine");
    const tableLabelText = document.getElementById("tableLabelText");
    const tableNumberText = document.getElementById("tableNumberText");
    const orderSummaryOverlay = document.getElementById("orderSummaryOverlay");
    const orderSummaryList = document.getElementById("orderSummaryList");
    const orderSummaryTotal = document.getElementById("orderSummaryTotal");
    const confirmOrderBtn = document.getElementById("confirmOrderBtn");
    const summaryOkBtn = document.getElementById("summaryOkBtn");
    const closeSummaryBtn = document.getElementById("closeSummaryBtn");
    const clearOrderBtn = document.getElementById("clearOrderBtn");
    const summaryWaiterBtn = document.getElementById("summaryWaiterBtn");
    const summaryPayBtn = document.getElementById("summaryPayBtn");
    const appModalOverlay = document.getElementById("appModalOverlay");
    const appModalTitle = document.getElementById("appModalTitle");
    const appModalText = document.getElementById("appModalText");
    const appModalActions = document.getElementById("appModalActions");
    const appModalClose = document.getElementById("appModalClose");
    const youtubeModalOverlay = document.getElementById("youtubeModalOverlay");
    const youtubeModalFrame = document.getElementById("youtubeModalFrame");
    const youtubeModalTitle = document.getElementById("youtubeModalTitle");
    const youtubeModalRecipeName = document.getElementById("youtubeModalRecipeName");
    const rewardOverlay = document.getElementById("rewardOverlay");
    const rewardTitle = document.getElementById("rewardTitle");
    const rewardText = document.getElementById("rewardText");
    const rewardCloseBtn = document.getElementById("rewardCloseBtn");
    const rewardRedeemBtn = document.getElementById("rewardRedeemBtn");
    const rewardXBtn = document.getElementById("rewardXBtn");
    const rewardCodeBox = document.getElementById("rewardCodeBox");
    const youtubeModalClose = document.getElementById("youtubeModalClose");
    const loginBtn = document.getElementById("loginBtn");
    const loginOverlay = document.getElementById("loginOverlay");
    const loginClose = document.getElementById("loginClose");
    const loginTitle = document.getElementById("loginTitle");
    const loginSubtitle = document.getElementById("loginSubtitle");
    const loginContent = document.getElementById("loginContent");
    const siteIntroOverlay = document.getElementById("siteIntroOverlay");
    const siteIntroVideo = document.getElementById("siteIntroVideo");
    const introStartBtn = document.getElementById("introStartBtn");
    const introSkipBtn = document.getElementById("introSkipBtn");
    const introCountrySelect = document.getElementById("introCountrySelect");
    const introCountrySelectLabel = document.getElementById("introCountrySelectLabel");
    const introCountrySearch = document.getElementById("introCountrySearch");
    const introLanguageResetBtn = document.getElementById("introLanguageResetBtn");
    const introCountryList = document.getElementById("introCountryList");
    const introContactBtn = document.getElementById("introContactBtn");



    function hasOpenPopup() {
      return [orderSummaryOverlay, appModalOverlay, rewardOverlay, loginOverlay, youtubeModalOverlay]
        .some(overlay => overlay && overlay.classList.contains("open"));
    }

    function isInsideOpenPopup(target) {
      return Boolean(target?.closest?.(
        ".order-summary-overlay.open, .app-modal-overlay.open, .reward-overlay.open, .login-overlay.open, .youtube-modal-overlay.open"
      ));
    }

    function updatePopupState() {
      const popupOpen = hasOpenPopup();
      document.body.classList.toggle("popup-open", popupOpen);
      document.documentElement.classList.toggle("popup-open", popupOpen);
      if (backToTop) {
        backToTop.classList.toggle("show", !popupOpen && window.scrollY > 450);
      }
    }

    function blockBackgroundPopupScroll(event) {
      if (!hasOpenPopup() || isInsideOpenPopup(event.target)) return;
      event.preventDefault();
    }

    [orderSummaryOverlay, appModalOverlay, rewardOverlay, loginOverlay, youtubeModalOverlay]
      .filter(Boolean)
      .forEach(overlay => {
        new MutationObserver(updatePopupState).observe(overlay, { attributes: true, attributeFilter: ["class"] });
      });

    window.addEventListener("touchmove", blockBackgroundPopupScroll, { passive: false });
    window.addEventListener("wheel", blockBackgroundPopupScroll, { passive: false });

    function closeSiteIntro() {
      if (!siteIntroOverlay) return;
      if (siteIntroOverlay.dataset.closing === "1") return;
      siteIntroOverlay.dataset.closing = "1";
      window.__saborarteIntroActive = false;
      sessionStorage.setItem("saborarteIntroSeen", "1");
      siteIntroVideo?.pause?.();
      siteIntroOverlay.classList.remove("is-playing");
      document.body.classList.remove("intro-active");
      window.dispatchEvent(new CustomEvent("saborarte:intro-closed"));
      siteIntroOverlay.remove();
    }

    function setupSiteIntro() {
      if (!siteIntroOverlay) return;
      const forceIntro = new URLSearchParams(window.location.search).get("intro") === "1";
      const mustRunIntroBeforeSignup = !new URLSearchParams(window.location.search).get("rewardCode") && !getCustomer();
      if (mustRunIntroBeforeSignup) {
        sessionStorage.removeItem("saborarteIntroSeen");
      }
      const alreadySeen = sessionStorage.getItem("saborarteIntroSeen") === "1";
      if (alreadySeen && !forceIntro && !mustRunIntroBeforeSignup) {
        window.__saborarteIntroActive = false;
        siteIntroOverlay.remove();
        return;
      }
      window.__saborarteIntroActive = true;
      document.body.classList.add("intro-active");
      let introVideoRequested = false;
      let introVideoStarting = false;
      if (siteIntroVideo) {
        siteIntroVideo.muted = false;
        siteIntroVideo.defaultMuted = false;
        siteIntroVideo.volume = 1;
        siteIntroVideo.removeAttribute("muted");
        siteIntroVideo.playsInline = true;
        siteIntroVideo.setAttribute("playsinline", "");
        siteIntroVideo.setAttribute("webkit-playsinline", "");
      }
      introSkipBtn?.addEventListener("click", closeSiteIntro);
      introContactBtn?.addEventListener("click", () => {
        const message = encodeURIComponent("Olá, gostaria de saber mais sobre a solução da Esfera cardápio inteligente!");
        window.open(`https://wa.me/5512974041474?text=${message}`, "_blank", "noopener,noreferrer");
      });
      siteIntroVideo?.addEventListener("ended", closeSiteIntro);
      siteIntroVideo?.addEventListener("error", () => {
        if (introVideoRequested) closeSiteIntro();
      });
      const startIntroVideo = async event => {
        event?.preventDefault?.();
        if (!siteIntroVideo || introVideoStarting || siteIntroOverlay.classList.contains("is-playing")) return;
        introVideoStarting = true;
        introVideoRequested = true;
        siteIntroOverlay.classList.add("is-playing");
        try {
          siteIntroVideo.muted = false;
          siteIntroVideo.defaultMuted = false;
          siteIntroVideo.volume = 1;
          siteIntroVideo.removeAttribute("muted");
          siteIntroVideo.setAttribute("playsinline", "");
          siteIntroVideo.setAttribute("webkit-playsinline", "");
          const introVideoSrc = siteIntroVideo.dataset.src || "/intro/site-home-transition.mp4";
          const currentVideoSrc = siteIntroVideo.getAttribute("src") || "";
          if (!currentVideoSrc || !currentVideoSrc.includes(introVideoSrc)) {
            siteIntroVideo.setAttribute("src", introVideoSrc);
          }
          siteIntroVideo.load();
          if (siteIntroVideo.readyState > 0) {
            try {
              siteIntroVideo.currentTime = 0;
            } catch {}
          }
          try {
            await siteIntroVideo.play();
          } catch (firstPlayError) {
            await new Promise((resolve, reject) => {
              const timeout = window.setTimeout(resolve, 900);
              siteIntroVideo.addEventListener("loadeddata", () => {
                window.clearTimeout(timeout);
                resolve();
              }, { once: true });
              siteIntroVideo.addEventListener("canplay", () => {
                window.clearTimeout(timeout);
                resolve();
              }, { once: true });
              siteIntroVideo.addEventListener("error", () => {
                window.clearTimeout(timeout);
                reject(firstPlayError);
              }, { once: true });
            });
            await siteIntroVideo.play();
          }
        } catch {
          introVideoRequested = false;
          introVideoStarting = false;
          siteIntroOverlay.classList.remove("is-playing");
        }
      };
      introStartBtn?.addEventListener("touchend", startIntroVideo, { passive: false });
      introStartBtn?.addEventListener("click", startIntroVideo);
      window.addEventListener("esfera:orientation-restored", () => {
        if (!window.__saborarteIntroActive || !siteIntroOverlay?.isConnected) return;
        document.body.classList.add("intro-active");
        siteIntroOverlay.classList.add("is-restoring-orientation");
        siteIntroOverlay.scrollTop = 0;
        window.requestAnimationFrame(() => {
          siteIntroOverlay.style.transform = "translateZ(0)";
          siteIntroOverlay.getBoundingClientRect();
          window.requestAnimationFrame(() => {
            siteIntroOverlay.style.transform = "";
            window.setTimeout(() => {
              siteIntroOverlay.classList.remove("is-restoring-orientation");
            }, 220);
          });
        });
      });
    }

    const approvedExperienceLangs = new Set(["pt", "en", "es", "it", "fr", "de", "ru", "nl", "zh", "ja", "ko", "ar", "pl", "sv", "tr"]);
    const manualExperienceLangs = new Set(approvedExperienceLangs);
    approvedExperienceLangs.forEach(lang => {
      if (!translations[lang]) translations[lang] = { ...translations.en };
    });

    const fallbackResolvedLocale = Object.freeze({
      countryCode: "US",
      language: "en",
      currency: "USD",
      locale: "en-US",
      speechLocale: "en-US"
    });
    const countryLocaleMap = {};

    function resolveSupportedLanguage(code) {
      const country = countries[code] || null;
      const speechLang = countrySpeechLocales[code]?.split("-")[0]?.toLowerCase();
      const countryLang = country?.lang?.toLowerCase();
      if (speechLang && approvedExperienceLangs.has(speechLang)) return speechLang;
      if (countryLang && approvedExperienceLangs.has(countryLang)) return countryLang;
      return "en";
    }

    function getDefaultSpeechLocale(language) {
      return {
        ar: "ar-SA", de: "de-DE", en: "en-US", es: "es-ES", fr: "fr-FR", it: "it-IT", ja: "ja-JP",
        ko: "ko-KR", nl: "nl-NL", pl: "pl-PL", pt: "pt-BR", ru: "ru-RU", sv: "sv-SE",
        tr: "tr-TR", zh: "zh-CN"
      }[language] || "en-US";
    }

    function buildCountryLocaleEntry(code) {
      const normalizedCode = String(code || "").toUpperCase();
      const country = countries[normalizedCode];
      if (!country) return { ...fallbackResolvedLocale };
      const language = resolveSupportedLanguage(normalizedCode);
      const currency = country.currency || fallbackResolvedLocale.currency;
      const locale = country.locale || `${language}-${normalizedCode}`;
      const naturalSpeechLocale = countrySpeechLocales[normalizedCode];
      const speechLocale = naturalSpeechLocale?.toLowerCase().startsWith(`${language}-`)
        ? naturalSpeechLocale
        : getDefaultSpeechLocale(language);
      return {
        countryCode: normalizedCode,
        language,
        currency,
        locale,
        speechLocale
      };
    }

    function rebuildCountryLocaleMap() {
      Object.keys(countryLocaleMap).forEach(code => delete countryLocaleMap[code]);
      Object.keys(countries)
        .filter(isSelectableCountry)
        .forEach(code => {
          countryLocaleMap[code] = buildCountryLocaleEntry(code);
        });
    }

    function resolveLocale(countryCode = selectedCountry) {
      const normalizedCode = String(countryCode || "").toUpperCase();
      return countryLocaleMap[normalizedCode] || buildCountryLocaleEntry(normalizedCode);
    }

    rebuildCountryLocaleMap();

    function getCountryNaturalLang(code = selectedCountry) {
      return resolveLocale(code).language;
    }

    function shouldShowCountryInSelector(code) {
      const naturalLocale = countrySpeechLocales[code];
      const naturalLang = naturalLocale?.split("-")[0]?.toLowerCase();
      return Boolean(naturalLang && approvedExperienceLangs.has(naturalLang));
    }

    function getAppLang() {
      if (forceEnglishLanguage) return "en";
      return resolveLocale(selectedCountry).language;
    }

    function getSpeechLocale() {
      const lang = getAppLang();
      if (lang === "en") return "en-US";
      const resolved = resolveLocale(selectedCountry);
      if (resolved.speechLocale?.toLowerCase().startsWith(`${lang}-`)) return resolved.speechLocale;
      return getDefaultSpeechLocale(lang);
    }

    function hasExactSpeechVoice(locale) {
      if (!hasSpeechSynthesisSupport()) return false;
      const voices = window.speechSynthesis.getVoices?.() || [];
      return voices.some(voice => voice.lang?.toLowerCase() === locale.toLowerCase());
    }

    function getSpeechOutputLocale() {
      const locale = getSpeechLocale();
      if (selectedCountry === "PT" && hasSpeechSynthesisSupport()) {
        const voices = window.speechSynthesis.getVoices?.() || [];
        if (voices.length && !hasExactSpeechVoice(locale)) return "en-US";
      }
      return locale;
    }

    function getSpeechLang() {
      return getSpeechOutputLocale().split("-")[0].toLowerCase();
    }

    function getSpeechSourceLang() {
      const appLang = getAppLang();
      const speechLang = getSpeechLang();
      return translations[speechLang] ? speechLang : appLang;
    }

    function translateKey(key, fallback = "", lang = getAppLang()) {
      return translateFromDictionary(translations, key, fallback, lang);
    }

    function getTranslator(lang = getAppLang()) {
      return new Proxy({}, {
        get(_target, key) {
          if (typeof key !== "string") return undefined;
          return translateKey(key, key, lang);
        }
      });
    }

    function tText(key, fallback = "") {
      return translateKey(key, fallback);
    }

    function escapeHtml(value = "") {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function getDishText(item, lang = getAppLang()) {
      return item.texts[lang] || item.texts.en || item.texts.pt;
    }

    function getDishIngredients(item, lang = getAppLang()) {
      return item.ingredients[lang] || item.ingredients.en || item.ingredients.pt || {};
    }

    function getOrderItemDisplayName(orderItem, lang = getAppLang()) {
      const menuItem = menuItems.find(item => String(item.id) === String(orderItem?.itemId));
      const menuText = menuItem ? getDishText(menuItem, lang) : null;
      const orderTexts = orderItem?.texts && typeof orderItem.texts === "object" ? orderItem.texts : {};
      return menuText?.name
        || orderTexts[lang]?.name
        || orderTexts.en?.name
        || orderTexts.pt?.name
        || orderItem?.displayName
        || orderItem?.itemName
        || orderItem?.name
        || orderItem?.itemId
        || "";
    }

    function getLanguageCacheKey(lang) {
      return `saborarteLanguageCache:${LANGUAGE_CACHE_VERSION}:${lang}`;
    }

    function applyCachedLanguageAssets(lang, mode = "all") {
      if (manualExperienceLangs.has(lang)) return true;
      if (mode === "ui" && translations[lang]?.__uiReady) return true;
      if (mode === "menu" && translations[lang]?.__menuReady) return true;
      if (mode === "all" && translations[lang]?.__ready) return true;
      try {
        const cached = JSON.parse(localStorage.getItem(getLanguageCacheKey(lang)) || "null");
        if (!cached || cached.version !== LANGUAGE_CACHE_VERSION || cached.lang !== lang) return false;
        let appliedUi = false;
        let appliedMenu = false;
        if (mode === "ui" || mode === "all") {
          if (cached.translations) {
            translations[lang] = { ...translations.en, ...(cached.translations || {}), __uiReady: true };
            appliedUi = true;
          }
        }
        if (mode === "menu" || mode === "all") {
          const cachedItems = cached.menuItems || {};
          menuItems.forEach(item => {
            const cachedItem = cachedItems[item.id];
            if (!cachedItem) return;
            if (cachedItem.texts) item.texts[lang] = cachedItem.texts;
            if (cachedItem.ingredients) item.ingredients[lang] = cachedItem.ingredients;
          });
          appliedMenu = menuItems.every(item => item.texts[lang] && item.ingredients[lang]);
          if (!translations[lang]) translations[lang] = { ...translations.en };
          if (appliedMenu) translations[lang].__menuReady = true;
        }
        if (!translations[lang]) translations[lang] = { ...translations.en };
        translations[lang].__ready = Boolean(translations[lang].__uiReady && translations[lang].__menuReady);
        if (mode === "ui") return appliedUi;
        if (mode === "menu") return appliedMenu;
        return Boolean(translations[lang].__ready);
      } catch (e) {
        localStorage.removeItem(getLanguageCacheKey(lang));
        return false;
      }
    }

    function saveLanguageAssetsCache(lang) {
      if (manualExperienceLangs.has(lang)) return;
      try {
        const menuCache = {};
        menuItems.forEach(item => {
          menuCache[item.id] = {
            texts: item.texts[lang],
            ingredients: item.ingredients[lang]
          };
        });
        localStorage.setItem(getLanguageCacheKey(lang), JSON.stringify({
          version: LANGUAGE_CACHE_VERSION,
          lang,
          cachedAt: Date.now(),
          translations: translations[lang]?.__uiReady ? translations[lang] : null,
          menuItems: menuCache
        }));
      } catch (e) {}
    }

    async function translateForSpeech(text, sourceLang, targetLang) {
      if (!text || !targetLang || sourceLang === targetLang || !approvedExperienceLangs.has(targetLang)) return text;
      const cacheKey = `${sourceLang}:${targetLang}:${text}`;
      if (speechTranslationCache.has(cacheKey)) return speechTranslationCache.get(cacheKey);

      try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sourceLang || "auto")}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("translation");
        const data = await response.json();
        const translated = Array.isArray(data?.[0])
          ? data[0].map(part => part?.[0] || "").join("")
          : "";
        const result = translated.trim() || text;
        speechTranslationCache.set(cacheKey, result);
        return result;
      } catch (e) {
        speechTranslationCache.set(cacheKey, text);
        return text;
      }
    }

    async function ensureUiLanguageAssets(lang) {
      if (!approvedExperienceLangs.has(lang) || manualExperienceLangs.has(lang)) return;
      if (applyCachedLanguageAssets(lang, "ui")) return;
      if (translations[lang]?.__uiReady) return;
      const promiseKey = `${lang}:ui`;
      if (languageAssetPromises.has(promiseKey)) return languageAssetPromises.get(promiseKey);

      const promise = (async () => {
        const base = translations.en;
        const next = { ...translations[lang] };
        const entries = Object.entries(base).filter(([, value]) => typeof value === "string");
        for (const [key, value] of entries) {
          if (next[key] && next[key] !== value) continue;
          next[key] = await translateForSpeech(value, "en", lang);
        }
        next.__uiReady = true;
        next.__ready = Boolean(next.__menuReady);
        translations[lang] = next;
        saveLanguageAssetsCache(lang);
      })();

      languageAssetPromises.set(promiseKey, promise);
      await promise;
    }

    async function ensureMenuLanguageAssets(lang) {
      if (!approvedExperienceLangs.has(lang)) return;
      if (applyCachedLanguageAssets(lang, "menu")) return;
      const menuReady = menuItems.every(item => item.texts?.[lang] && item.ingredients?.[lang]);
      if (translations[lang]?.__menuReady && menuReady) return;
      const promiseKey = `${lang}:menu`;
      if (languageAssetPromises.has(promiseKey)) return languageAssetPromises.get(promiseKey);

      const promise = (async () => {
        await Promise.all(menuItems.map(async item => {
          if (!item.texts[lang]) {
            const sourceLang = item.texts.en ? "en" : "pt";
            const source = item.texts[sourceLang] || item.texts.pt || item.texts.en || {};
            const [name, description, pairing, intolerance] = await Promise.all([
              translateForSpeech(source.name, sourceLang, lang),
              translateForSpeech(source.description, sourceLang, lang),
              translateForSpeech(source.pairing, sourceLang, lang),
              translateForSpeech(source.intolerance, sourceLang, lang)
            ]);
            item.texts[lang] = { name, description, pairing, intolerance };
          }
          if (!item.ingredients[lang]) {
            const sourceLang = item.ingredients.en ? "en" : "pt";
            const sourceIngredients = item.ingredients[sourceLang] || item.ingredients.pt || item.ingredients.en || {};
            const translatedPairs = await Promise.all(Object.entries(sourceIngredients).map(async ([name, description]) => {
              const [translatedName, translatedDescription] = await Promise.all([
                translateForSpeech(name, sourceLang, lang),
                translateForSpeech(description, sourceLang, lang)
              ]);
              return [translatedName, translatedDescription];
            }));
            item.ingredients[lang] = Object.fromEntries(translatedPairs);
          }
        }));
        if (!translations[lang]) translations[lang] = { ...translations.en };
        translations[lang].__menuReady = true;
        translations[lang].__ready = Boolean(translations[lang].__uiReady);
        saveLanguageAssetsCache(lang);
      })();

      languageAssetPromises.set(promiseKey, promise);
      await promise;
    }

    function isLanguageReady(lang) {
      return manualExperienceLangs.has(lang) || translations[lang]?.__uiReady || applyCachedLanguageAssets(lang, "ui");
    }

    function isMenuLanguageReady(lang) {
      const allMenuItemsReady = menuItems.every(item => item.texts?.[lang] && item.ingredients?.[lang]);
      return (staticMenuLangs.has(lang) && allMenuItemsReady) || translations[lang]?.__menuReady || applyCachedLanguageAssets(lang, "menu");
    }

    function showLanguageLoading(lang) {
      if (!languageLoadingOverlay) return;
      document.documentElement.dataset.appLang = lang;
      if (languageLoadingTitle) {
        languageLoadingTitle.textContent = "";
      }
      languageLoadingOverlay.classList.add("open");
    }

    function hideLanguageLoading() {
      languageLoadingOverlay?.classList.remove("open");
    }

    function withTimeout(promise, ms = 1200) {
      let timeoutId;
      const timeout = new Promise(resolve => {
        timeoutId = window.setTimeout(() => resolve(null), ms);
      });
      return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timeoutId));
    }

    function normalizeSearch(text) {
      return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function countryFlag(code) {
      const normalizedCode = String(code || "").toUpperCase();
      if (!/^[A-Z]{2}$/.test(normalizedCode)) return "•";
      return [...normalizedCode]
        .map(letter => String.fromCodePoint(127397 + letter.charCodeAt(0)))
        .join("");
    }

    function countryFlagImage(code) {
      const normalizedCode = String(code || "").toLowerCase();
      return /^[a-z]{2}$/.test(normalizedCode)
        ? `https://flagcdn.com/w40/${normalizedCode}.png`
        : "";
    }

    function createCountryFlagImage(code, className = "country-flag-img") {
      const img = document.createElement("img");
      img.className = className;
      img.src = countryFlagImage(code);
      img.alt = String(code || "").toUpperCase();
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = () => {
        img.replaceWith(document.createTextNode(countryFlag(code)));
      };
      return img;
    }





    const displayNameCache = {};

    function getCountryDisplayName(code, lang = getAppLang()) {
      const normalizedCode = String(code || "").toUpperCase();
      const normalizedLang = String(lang || "en").toLowerCase();
      const cacheKey = `${normalizedLang}:${normalizedCode}`;
      if (displayNameCache[cacheKey]) return displayNameCache[cacheKey];
      try {
        const displayNames = new Intl.DisplayNames([normalizedLang], { type: "region" });
        const name = displayNames.of(normalizedCode);
        if (name && name !== normalizedCode) {
          displayNameCache[cacheKey] = name;
          return name;
        }
      } catch (e) {}
      return "";
    }

    function getCountryLocalizedNames(code, country = countries[code]) {
      const normalizedCode = String(code || "").toUpperCase();
      const names = { ...(country?.localizedNames || {}) };
      approvedExperienceLangs.forEach(lang => {
        if (!names[lang]) names[lang] = getCountryDisplayName(normalizedCode, lang);
      });
      if (!names.pt) names.pt = country?.label || getCountryDisplayName(normalizedCode, "pt");
      if (!names.en) names.en = country?.englishName || country?.localLabel || getCountryDisplayName(normalizedCode, "en");
      return names;
    }

    function enrichCountry(code, country) {
      const normalizedCode = String(code || "").toUpperCase();
      const englishName = country.englishName || country.localLabel || getCountryDisplayName(normalizedCode, "en") || country.label || normalizedCode;
      const localizedNames = getCountryLocalizedNames(normalizedCode, { ...country, englishName });
      const nativeName = country.nativeName || countryNativeNameOverrides[normalizedCode] || country.localLabel || englishName;
      const searchTerms = [
        normalizedCode,
        country.currency,
        nativeName,
        englishName,
        country.label,
        country.localLabel,
        country.searchLabel,
        ...Object.values(localizedNames),
        ...(country.searchTerms || []),
        ...(countrySearchAliases[normalizedCode] || [])
      ].filter(Boolean);

      return {
        ...country,
        code: normalizedCode,
        flag: country.flag || countryFlag(normalizedCode),
        nativeName,
        englishName,
        localizedNames,
        searchTerms,
        language: country.lang || country.language || "en",
        searchLabel: searchTerms.join(" ")
      };
    }

    function enrichCountries() {
      Object.entries(countries).forEach(([code, country]) => {
        countries[code] = enrichCountry(code, country);
      });
    }

    function getCountrySecondaryLabel(code, country, lang = getAppLang()) {
      const localized = country.localizedNames?.[lang] || country.localizedNames?.en || country.label || country.englishName;
      return normalizeSearch(localized) === normalizeSearch(country.englishName)
        ? country.englishName
        : `${localized} · ${country.englishName}`;
    }

    enrichCountries();
    rebuildCountryLocaleMap();

    function mapCountryLanguage(country) {
      const codes = Object.keys(country.languages || {});
      if (codes.includes("por")) return "pt";
      if (codes.includes("spa")) return "es";
      if (codes.includes("deu")) return "de";
      return "en";
    }

    async function loadWorldCountries() {
      try {
        const response = await fetch("https://restcountries.com/v3.1/all?fields=cca2,flag,name,currencies,languages,translations");
        if (!response.ok) throw new Error("countries");
        const data = await response.json();
        const nextCountries = {};
        data
          .filter(country => country.cca2 && country.name?.common && isSelectableCountry(country.cca2))
          .sort((a, b) => a.name.common.localeCompare(b.name.common))
          .forEach(country => {
            const code = country.cca2.toUpperCase();
            const currency = Object.keys(country.currencies || {})[0] || "USD";
            const lang = mapCountryLanguage(country);
            const nativeName = Object.values(country.name?.nativeName || {})[0]?.common || country.name.common;
            const localizedNames = {
              pt: country.translations?.por?.common,
              en: country.name.common,
              es: country.translations?.spa?.common,
              fr: country.translations?.fra?.common,
              de: country.translations?.deu?.common,
              it: country.translations?.ita?.common,
              ru: country.translations?.rus?.common,
              zh: country.translations?.zho?.common,
              ja: country.translations?.jpn?.common,
              ko: country.translations?.kor?.common,
              ar: country.translations?.ara?.common,
              pl: country.translations?.pol?.common,
              sv: country.translations?.swe?.common,
              tr: country.translations?.tur?.common
            };
            nextCountries[code] = {
              label: country.translations?.por?.common || country.name.common,
              flag: country.flag,
              nativeName,
              englishName: country.name.common,
              localLabel: country.name.common,
              localizedNames,
              lang,
              currency,
              locale: `${lang}-${code}`,
              searchTerms: [nativeName, country.name.common, ...Object.values(localizedNames), currency].filter(Boolean)
            };
          });
        countries = { ...countries, ...nextCountries };
        enrichCountries();
        rebuildCountryLocaleMap();
        if (!countries[selectedCountry] || !isSelectableCountry(selectedCountry)) selectedCountry = "BR";
      } catch (e) {}
    }

    async function loadRates() {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 1800);
        const response = await fetch("/api/exchange-rates", { signal: controller.signal, cache: "no-store" });
        clearTimeout(timeout);
        const data = await response.json();
        exchangeRates = data.rates || {};
      } catch {
        exchangeRates = {};
      }
    }

    async function loadRestaurantSettings() {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 1800);
        const response = await fetch("/api/restaurant", { signal: controller.signal, cache: "no-store" });
        clearTimeout(timeout);
        if (!response.ok) return;
        const data = await response.json();
        const code = String(data.countryCode || "").toUpperCase();
        if (countries[code] && isSelectableCountry(code)) {
          restaurantCountryCode = code;
        }
      } catch (e) {}
    }

    async function refreshRestaurantSettings() {
      const previousCountry = restaurantCountryCode;
      await loadRestaurantSettings();
      if (previousCountry !== restaurantCountryCode) {
        await renderWhenLanguageReady();
      }
    }

    async function detectCountryFromConnection() {
      const sessionCountry = sessionStorage.getItem("saborarteSelectedCountry");
      if (sessionCountry && countries[sessionCountry] && isSelectableCountry(sessionCountry)) {
        selectedCountry = sessionCountry;
        return;
      }

      const endpoints = [
        "https://ipapi.co/json/",
        "https://ipwho.is/"
      ];

      for (const endpoint of endpoints) {
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 1800);
          const response = await fetch(endpoint, { signal: controller.signal });
          clearTimeout(timeout);
          if (!response.ok) continue;
          const data = await response.json();
          const code = String(data.country_code || data.countryCode || "").toUpperCase();
          if (countries[code] && isSelectableCountry(code)) {
            selectedCountry = code;
            forceEnglishLanguage = false;
            sessionStorage.setItem("saborarteSelectedCountry", code);
            sessionStorage.setItem("saborarteForceEnglishLanguage", "0");
            return;
          }
        } catch (e) {}
      }
    }

    function getRestaurantLocale() {
      return resolveLocale(restaurantCountryCode);
    }

    function formatPrice(priceUSD) {
      const restaurantLocale = getRestaurantLocale();
      const customerLocale = resolveLocale(selectedCountry);
      const display = getCustomerPriceDisplayFromBase(
        priceUSD,
        restaurantLocale.currency,
        customerLocale.currency,
        {
          exchangeRates,
          restaurantLocale: restaurantLocale.locale,
          customerLocale: customerLocale.locale
        }
      );
      return renderCustomerPrice(display);
    }

    function formatPriceWithCurrencyCode(priceUSD) {
      return formatPrice(priceUSD);
    }

    function createOrderCurrencySnapshot(totalUSD) {
      const restaurantLocale = getRestaurantLocale();
      const customerLocale = resolveLocale(selectedCountry);
      return createCurrencySnapshot({
        amount: totalUSD,
        sourceCurrency: BASE_CURRENCY,
        restaurantCurrency: restaurantLocale.currency,
        customerCurrency: customerLocale.currency,
        exchangeRates,
        customerCountry: selectedCountry,
        restaurantCountry: restaurantCountryCode
      });
    }

    function renderCountryWidget({ select, label, search, reset, list }) {
      if (!select || !label || !search || !list) return;
      const lang = getAppLang();
      const t = getTranslator(lang);
      if (label) {
        const countryLabel = (t.countryLabel || "Country").trim();
        label.textContent = normalizeSearch(countryLabel) === "country" ? "Country" : `Country/${countryLabel}`;
      }
      const selectedCountryData = countries[selectedCountry] || countries.BR;
      search.innerHTML = "";
      const selectedPrimary = document.createElement("span");
      selectedPrimary.className = "country-selected-primary";
      selectedPrimary.append(
        createCountryFlagImage(selectedCountry),
        document.createTextNode(` ${selectedCountryData.nativeName || selectedCountryData.label}`)
      );
      const selectedSecondary = document.createElement("small");
      selectedSecondary.className = "country-selected-secondary";
      selectedSecondary.textContent = getCountrySecondaryLabel(selectedCountry, selectedCountryData, lang);
      search.append(selectedPrimary, selectedSecondary);
      if (reset) {
        reset.classList.toggle("active", forceEnglishLanguage);
        reset.setAttribute("aria-pressed", forceEnglishLanguage ? "true" : "false");
        reset.title = "English";
      }
      list.innerHTML = "";

      const filter = document.createElement("input");
      filter.className = "country-filter-input";
      filter.type = "search";
      filter.placeholder = t.countrySearchPlaceholder || "Search country...";
      filter.value = countryFilterQuery;
      filter.autocomplete = "off";
      filter.oninput = () => {
        countryFilterQuery = filter.value;
        renderCountries();
        select.classList.add("open");
        const nextFilter = list.querySelector(".country-filter-input");
        if (nextFilter) {
          nextFilter.focus();
          nextFilter.setSelectionRange(nextFilter.value.length, nextFilter.value.length);
        }
      };
      list.appendChild(filter);

      const options = document.createElement("div");
      options.className = "country-options";
      list.appendChild(options);

      const query = normalizeSearch(countryFilterQuery);

      Object.entries(countries)
        .filter(([code]) => isSelectableCountry(code))
        .filter(([code, country]) => !query || normalizeSearch([
          code,
          country.nativeName,
          country.englishName,
          country.label,
          country.searchLabel,
          ...(country.searchTerms || []),
          ...Object.values(country.localizedNames || {})
        ].filter(Boolean).join(" ")).includes(query))
        .sort((a, b) => {
          const aName = a[1].localizedNames?.[lang] || a[1].label || a[1].englishName;
          const bName = b[1].localizedNames?.[lang] || b[1].label || b[1].englishName;
          return aName.localeCompare(bName, lang);
        })
        .forEach(([code, country]) => {
        const button = document.createElement("button");
        button.type = "button";
        const labelWrap = document.createElement("span");
        labelWrap.className = "country-option-label";
        const primary = document.createElement("strong");
        primary.append(
          createCountryFlagImage(code),
          document.createTextNode(` ${country.nativeName || country.label}`)
        );
        const secondary = document.createElement("span");
        secondary.textContent = getCountrySecondaryLabel(code, country, lang);
        labelWrap.append(primary, secondary);
        const currency = document.createElement("small");
        currency.textContent = country.currency;
        button.append(labelWrap, currency);
        button.className = code === selectedCountry ? "active" : "";

        button.onclick = async () => {
          selectedCountry = code;
          forceEnglishLanguage = false;
          sessionStorage.setItem("saborarteForceEnglishLanguage", "0");
          sessionStorage.setItem("saborarteSelectedCountry", code);
          countryFilterQuery = "";
          countrySelect?.classList.remove("open");
          introCountrySelect?.classList.remove("open");
          await renderWhenLanguageReady();
        };

        options.appendChild(button);
      });
    }

    function renderCountries() {
      const lang = getAppLang();
      if (!countries[selectedCountry] || !isSelectableCountry(selectedCountry)) {
        selectedCountry = "BR";
      }
      document.documentElement.dataset.appLang = lang;
      document.documentElement.lang = getSpeechLocale();
      renderCountryWidget({
        select: countrySelect,
        label: countrySelectLabel,
        search: countrySearch,
        reset: languageResetBtn,
        list: countryList
      });
      renderCountryWidget({
        select: introCountrySelect,
        label: introCountrySelectLabel,
        search: introCountrySearch,
        reset: introLanguageResetBtn,
        list: introCountryList
      });
    }


    function categoryIcon(category, label = "") {
      const normalizedLabel = `${category} ${label}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      if (normalizedLabel.includes("kids") || normalizedLabel.includes("crianca") || normalizedLabel.includes("infantil")) {
        return `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8.3 10.8a3.7 3.7 0 0 1 7.4 0" />
            <path d="M6.8 11.2h10.4" />
            <path d="M8.7 11.3c0 2.7 1.5 4.8 3.3 4.8s3.3-2.1 3.3-4.8" />
            <circle cx="12" cy="9.8" r="1.35" />
            <path d="M7.1 11.4c-1.9.2-3.3 1.4-3.3 3.1 0 1.8 1.6 3.2 3.6 3.2 1.5 0 2.7-.7 3.2-1.8" />
            <path d="M16.9 11.4c1.9.2 3.3 1.4 3.3 3.1 0 1.8-1.6 3.2-3.6 3.2-1.5 0-2.7-.7-3.2-1.8" />
            <path d="M9.6 18.6h4.8" />
          </svg>
        `;
      }
      return {
        starters: `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="3" />
            <path d="M4 20h16" />
          </svg>
        `,
        mains: `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 3v18" />
            <path d="M4 3v5a3 3 0 0 0 6 0V3" />
            <path d="M16 3v18" />
            <path d="M16 3c3 2 4 5 4 9h-4" />
          </svg>
        `,
        desserts: `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 11h14l-2 9H7l-2-9Z" />
            <path d="M7 11a5 5 0 0 1 10 0" />
            <path d="M12 3v3" />
            <path d="M9 5h6" />
          </svg>
        `,
        drinks: `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 3h12l-1.5 8a4.5 4.5 0 0 1-9 0L6 3Z" />
            <path d="M12 15v6" />
            <path d="M9 21h6" />
            <path d="M8 7h8" />
          </svg>
        `
      }[category] || `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
        </svg>
      `;
    }

    function renderCategoryBar() {
      const lang = getAppLang();
      categoryBar.innerHTML = "";

      const hasAdminCategories = adminMenuCategories.length > 0;
      const hiddenCategories = new Set(adminMenuCategories.filter(item => item.active === false).map(item => item.id));
      const activeAdminCategoryIds = hasAdminCategories
        ? adminMenuCategories.filter(item => item.active !== false).map(item => item.id)
        : categoryOrder;
      const groupedCategoryIds = menuItems
        .map(item => item.category)
        .filter(category => !hiddenCategories.has(category));
      const visibleCategories = [...new Set([...activeAdminCategoryIds, ...groupedCategoryIds])];

      visibleCategories.forEach(category => {
        const adminCategory = adminMenuCategories.find(item => item.id === category);
        const button = document.createElement("button");
        button.type = "button";
        if (adminCategory?.color) button.style.setProperty("--category-color", adminCategory.color);
        const categoryLabel = categoryOrder.includes(category)
          ? translateKey(category, adminCategory?.name || category, lang)
          : (adminCategory?.name || translateKey(category, category, lang));
        button.innerHTML = `<span class="cat-icon">${categoryIcon(category, categoryLabel)}</span><span>${categoryLabel}</span>`;

        button.onclick = () => {
          const section = document.getElementById(`section-${category}`);
          if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        };

        categoryBar.appendChild(button);
      });
    }

    function translateStaticTexts() {
      const lang = getAppLang();

      document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = translateKey(key, element.textContent, lang);
      });

      updateTableNumberDisplay();
      backToTop.setAttribute("aria-label", translateKey("backToTop", "Back to top", lang));
      rewardXBtn?.setAttribute("aria-label", translateKey("rewardClose", "Close", lang));
      youtubeModalClose?.setAttribute("aria-label", translateKey("closeVideo", translateKey("rewardClose", "Close", lang), lang));
    }

    function getCurrentTableNumber() {
      currentTableSession = resolveActiveTableSession(currentTableSession);
      return Number(currentTableSession?.activeTableNumber || currentTableSession?.tableNumber) || 12;
    }

    function getCurrentTableDisplayText() {
      currentTableSession = resolveActiveTableSession(currentTableSession);
      const tableNumber = Number(currentTableSession?.activeTableNumber || currentTableSession?.tableNumber || 0);
      return tableNumber > 0 ? String(tableNumber) : translateKey("noTable", "Sem mesa");
    }

    function hasActiveTableSession() {
      currentTableSession = resolveActiveTableSession(currentTableSession);
      return Boolean(currentTableSession?.token && Number(currentTableSession?.activeTableNumber || currentTableSession?.tableNumber || 0) > 0);
    }

    let noTableWarningSuppressedUntil = 0;

    function suppressNoTableWarning(ms = 650) {
      noTableWarningSuppressedUntil = Date.now() + ms;
    }

    function hasAllowedNoTableOverlayOpen() {
      return Boolean(
        loginOverlay?.classList.contains("open") ||
        rewardOverlay?.classList.contains("open")
      );
    }

    function shouldSuppressNoTableWarning() {
      return hasAllowedNoTableOverlayOpen() || Date.now() < noTableWarningSuppressedUntil;
    }

    function showScanQrRequiredModal() {
      if (shouldSuppressNoTableWarning()) return;
      if (rewardOverlay?.classList.contains("open")) return;
      if (loginOverlay?.classList.contains("open")) return;
      if (appModalOverlay?.classList.contains("open")) return;
      const lang = getAppLang();
      showAppModal({
        title: translateKey("noTable", "Sem mesa", lang),
        text: translateKey("scanQrRequired", "Escaneie o QR Code da mesa para abrir uma mesa novamente.", lang),
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function showTableUnavailableModal() {
      const lang = getAppLang();
      showAppModal({
        title: translateKey("tableUnavailableTitle", "tableUnavailableTitle", lang),
        text: translateKey("tableUnavailableText", "tableUnavailableText", lang),
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function guardActiveTableSession() {
      if (hasActiveTableSession()) return true;
      showScanQrRequiredModal();
      return false;
    }

    function updateTableNumberDisplay() {
      currentTableSession = resolveActiveTableSession(currentTableSession);
      const hasTable = Number(currentTableSession?.activeTableNumber || currentTableSession?.tableNumber || 0) > 0;
      tableLine?.classList.toggle("has-table", hasTable);
      tableLine?.classList.toggle("no-table", !hasTable);
      if (tableLabelText) tableLabelText.hidden = !hasTable;
      if (tableNumberText) tableNumberText.textContent = hasTable ? getCurrentTableDisplayText() : translateKey("noTable", "Sem mesa");
    }

    function resolveActiveTableSession(session) {
      if (!session) return null;
      const fallbackSession = session.fallbackSession || null;
      const transfer = getTableTransfer(session);
      const nextSession = transfer ? {
        ...session,
        activeTableId: transfer.toTableId || session.tableId,
        activeTableNumber: Number(transfer.toTableNumber) || Number(session.tableNumber) || 12,
        transferredFromTableId: transfer.fromTableId || session.tableId,
        transferredFromTableNumber: Number(transfer.fromTableNumber) || Number(session.tableNumber) || 12,
        transferredAt: transfer.transferredAt || session.transferredAt || ""
      } : {
        ...session,
        activeTableId: session.tableId,
        activeTableNumber: Number(session.tableNumber) || 12
      };
      const storedSession = { ...nextSession };
      delete storedSession.fallbackSession;
      setStoredJson(CLIENT_TABLE_SESSION_KEY, storedSession);
      return fallbackSession ? { ...storedSession, fallbackSession } : storedSession;
    }

    function getTableTransfer(session) {
      if (!session?.token) return null;
      const transfers = getStoredJson(TABLE_TRANSFER_SESSION_KEY, {});
      if (!transfers || typeof transfers !== "object") return null;
      return transfers[session.token] || null;
    }

    function clearLocalTableTransfer(token) {
      if (!token) return;
      const transfers = getStoredJson(TABLE_TRANSFER_SESSION_KEY, {});
      if (!transfers || typeof transfers !== "object" || !transfers[token]) return;
      delete transfers[token];
      setStoredJson(TABLE_TRANSFER_SESSION_KEY, transfers);
    }

    function createClientTableSessionToken(qrToken) {
      const suffix = Math.random().toString(36).slice(2, 10);
      return `${qrToken || "mesa"}:${Date.now().toString(36)}:${suffix}`;
    }

    function resolveQrClientSessionToken(previousSession, qrToken, tableId, tableNumber) {
      if (previousSession?.token && Number(previousSession?.activeTableNumber || previousSession?.tableNumber || 0) > 0) {
        return previousSession.token;
      }
      const sameQr = previousSession?.qrToken === qrToken
        && String(previousSession?.tableId || "") === String(tableId || "")
        && Number(previousSession?.tableNumber || 0) === Number(tableNumber || 0);
      return sameQr && previousSession?.token
        ? previousSession.token
        : createClientTableSessionToken(qrToken);
    }

    function clearTableQrParamsFromUrl() {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.get("tableQr") !== "1") return;
        ["tableQr", "restaurantId", "tableId", "tableNumber", "tableToken"].forEach(key => {
          url.searchParams.delete(key);
        });
        const cleanUrl = `${url.pathname}${url.search}${url.hash}`;
        window.history.replaceState({}, "", cleanUrl || window.location.pathname);
      } catch {}
    }

    function getClientCartKey(session = currentTableSession) {
      return `${CLIENT_CART_STORAGE_KEY}:${session?.token || "default"}`;
    }

    function readPersistedOrder(session = currentTableSession) {
      const savedOrder = getStoredJson(getClientCartKey(session), []);
      if (!Array.isArray(savedOrder)) return [];
      return savedOrder
        .map(item => {
          const menuItem = menuItems.find(entry => entry.id === item?.itemId);
          const qty = Math.max(1, Math.floor(Number(item?.qty || 1)));
          const priceUSD = Number(menuItem?.priceUSD ?? item?.priceUSD ?? 0);
          return {
            id: item?.id || Date.now() + Math.random(),
            itemId: item?.itemId || "",
            qty,
            note: item?.note || "",
            priceUSD
          };
        })
        .filter(item => item.itemId && item.priceUSD > 0);
    }

    function persistOrder(session = currentTableSession) {
      const key = getClientCartKey(session);
      try {
        if (order.length) {
          setStoredJson(key, order);
        } else {
          localStorage.removeItem(key);
        }
      } catch {}
    }

    function clearPersistedOrder(session = currentTableSession) {
      try {
        localStorage.removeItem(getClientCartKey(session));
      } catch {}
    }

    async function refreshTableTransferFromApi(session = currentTableSession) {
      if (!session?.token) return null;
      if (closedTableSessionTokens.has(session.token)) return null;
      try {
        const response = await fetch(`/api/table-transfers/${encodeURIComponent(session.token)}`, { cache: "no-store" });
        if (!response.ok) {
          clearLocalTableTransfer(session.token);
          currentTableSession = resolveActiveTableSession(session);
          updateTableNumberDisplay();
          return null;
        }
        const transfer = await response.json();
        const transfers = getStoredJson(TABLE_TRANSFER_SESSION_KEY, {});
        transfers[session.token] = transfer;
        setStoredJson(TABLE_TRANSFER_SESSION_KEY, transfers);
        currentTableSession = resolveActiveTableSession(session);
        updateTableNumberDisplay();
        return transfer;
      } catch {
        return null;
      }
    }

    async function refreshServerTableBill(session = currentTableSession) {
      if (!session?.token) return null;
      if (closedTableSessionTokens.has(session.token)) return null;
      try {
        await refreshTableTransferFromApi(session);
        const activeSession = resolveActiveTableSession(currentTableSession || session);
        if (closedTableSessionTokens.has(activeSession?.token)) return null;
        const response = await fetch("/api/admin/table-state", { cache: "no-store" });
        if (!response.ok) return null;
        const tables = await response.json();
        let table = Array.isArray(tables)
          ? tables.find(item => item?.active !== false && Number(item.number) === Number(activeSession.activeTableNumber || activeSession.tableNumber))
          : null;
        const tokenTable = Array.isArray(tables)
          ? tables.find(item => item?.active !== false && String(item.activeSessionToken || "") === String(activeSession.token || ""))
          : null;
        const selectedTableLooksClosed = table
          && (["free", "reserved", "cleaning"].includes(String(table.status || ""))
            || (table.activeSessionToken && table.activeSessionToken !== activeSession.token));
        if (tokenTable && (!table || selectedTableLooksClosed || Number(tokenTable.number) !== Number(table.number))) {
          const transfers = getStoredJson(TABLE_TRANSFER_SESSION_KEY, {});
          transfers[activeSession.token] = {
            fromTableId: activeSession.tableId || "",
            fromTableNumber: Number(activeSession.tableNumber || 0),
            toTableId: tokenTable.id || activeSession.activeTableId || "",
            toTableNumber: Number(tokenTable.number || 0),
            transferredAt: tokenTable.transferredAt || new Date().toISOString()
          };
          setStoredJson(TABLE_TRANSFER_SESSION_KEY, transfers);
          currentTableSession = resolveActiveTableSession(activeSession);
          updateTableNumberDisplay();
          table = tokenTable;
        }
        if (!table) return null;
        const tableSessionClosed = ["free", "reserved", "cleaning"].includes(String(table.status || ""))
          || (table.activeSessionToken && table.activeSessionToken !== activeSession.token);
        if (tableSessionClosed) {
          handleClosedTableSessionFromServer({
            token: activeSession.token,
            totalUSD: getConfirmedTotalUSD() || lastKnownBillTotalUSD
          });
          return table;
        }
        const billCurrency = table.billCurrency || detectServerBillCurrency(table.bill);
        const totalUSD = convertServerAmountToUSD(parseServerBillAmount(table.bill), billCurrency);
        serverTableBill = {
          totalUSD,
          items: Array.isArray(table.commandItems) ? table.commandItems.map(normalizeServerBillItem) : []
        };
        rememberBillTotalUSD(totalUSD);
        updateOrderBar();
        if (orderSummaryOverlay.classList.contains("open") && summaryMode === "bill") openOrderSummary("bill");
        return table;
      } catch {
        return null;
      }
    }

    async function openTableSessionOnApi(session) {
      if (!session?.token) return;
      try {
        const customer = getCustomer();
        const response = await fetch("/api/table-sessions/open", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            restaurantId: session.restaurantId,
            tableId: session.tableId,
            tableNumber: session.tableNumber,
            token: session.token,
            qrToken: session.qrToken || session.token,
            previousToken: session.previousToken || "",
            customerPhone: customer?.phone || "",
            customerName: customer?.name || ""
          })
        });
        if (response.status === 409) {
          if (session.fallbackSession?.token) {
            currentTableSession = resolveActiveTableSession(session.fallbackSession);
            setStoredJson(CLIENT_TABLE_SESSION_KEY, currentTableSession);
            refreshTableTransferFromApi(currentTableSession);
            refreshServerTableBill(currentTableSession);
          } else if (currentTableSession?.token === session.token) {
            currentTableSession = null;
            localStorage.removeItem(CLIENT_TABLE_SESSION_KEY);
            clearPersistedOrder(session);
            updateTableNumberDisplay();
          }
          showTableUnavailableModal();
          return;
        }
        if (response.ok) {
          const payload = await response.json();
          if (payload?.session?.token) {
            currentTableSession = resolveActiveTableSession({ ...session, ...payload.session });
            setStoredJson(CLIENT_TABLE_SESSION_KEY, currentTableSession);
            updateTableNumberDisplay();
            syncCustomerWithServer();
          }
        }
      } catch {}
    }

    async function closeTableSessionOnApi(session, options = {}) {
      if (!session?.token) return null;
      try {
        const response = await fetch("/api/table-sessions/close", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: session.token, paid: options.paid === true }),
          keepalive: true
        });
        return response.ok ? response.json() : null;
      } catch {
        return null;
      }
    }

    function sendTableHeartbeat(session = currentTableSession) {
      if (!session?.token) return;
      const activeSession = resolveActiveTableSession(session);
      const payload = JSON.stringify({
        restaurantId: activeSession.restaurantId,
        tableId: activeSession.tableId,
        tableNumber: activeSession.tableNumber,
        activeTableId: activeSession.activeTableId,
        activeTableNumber: activeSession.activeTableNumber,
        token: activeSession.token
      });
      try {
        fetch("/api/table-sessions/heartbeat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true
        })
          .then(response => {
            if (response.status === 410) {
              return response.json()
                .catch(() => ({}))
                .then(payload => {
                  handleClosedTableSessionFromServer({
                    ...payload,
                    token: activeSession.token,
                    totalUSD: payload?.totalUSD || payload?.closedTotalUSD || lastKnownBillTotalUSD
                  });
                  return null;
                });
            }
            if (closedTableSessionTokens.has(activeSession.token)) {
              return null;
            }
            return response.ok ? response.json() : null;
          })
          .then(serverSession => {
            if (!serverSession?.token) return;
            if (closedTableSessionTokens.has(serverSession.token)) return;
            currentTableSession = resolveActiveTableSession({ ...activeSession, ...serverSession });
            setStoredJson(CLIENT_TABLE_SESSION_KEY, currentTableSession);
            updateTableNumberDisplay();
            return refreshServerTableBill(currentTableSession);
          })
          .catch(() => {});
      } catch {}
    }

    function handleClosedTableSessionFromServer(payload = {}) {
      const session = currentTableSession;
      const sessionToken = payload?.token || session?.token || "";
      if (sessionToken) closedTableSessionTokens.add(sessionToken);
      const closedTotalUSD = Math.max(
        Number(payload?.totalUSD || payload?.closedTotalUSD || 0),
        getConfirmedTotalUSD(),
        lastKnownBillTotalUSD
      );
      const completedCards = applyPaidBillLoyaltyReward(closedTotalUSD, sessionToken ? `remote:${sessionToken}` : "");
      if (tableSessionHeartbeatTimer) window.clearInterval(tableSessionHeartbeatTimer);
      clearPersistedOrder(session);
      order = [];
      confirmedOrder = [];
      serverTableBill = { totalUSD: 0, items: [] };
      lastKnownBillTotalUSD = 0;
      currentTableSession = null;
      try {
        localStorage.removeItem(CLIENT_TABLE_SESSION_KEY);
      } catch {}
      updateOrderBar();
      updateTableNumberDisplay();
      if (orderSummaryOverlay.classList.contains("open")) {
        orderSummaryOverlay.classList.remove("open");
        orderSummaryOverlay.setAttribute("aria-hidden", "true");
      }
      if (completedCards.length) showRewardModal();
    }

    function startTableHeartbeat() {
      if (tableSessionHeartbeatTimer) window.clearInterval(tableSessionHeartbeatTimer);
      if (!currentTableSession?.token) return;
      sendTableHeartbeat(currentTableSession);
      tableSessionHeartbeatTimer = window.setInterval(() => {
        sendTableHeartbeat(currentTableSession);
      }, 30000);
      if (!tableSessionVisibilityListenerBound) {
        tableSessionVisibilityListenerBound = true;
        document.addEventListener("visibilitychange", () => {
          if (!document.hidden) sendTableHeartbeat(currentTableSession);
        });
      }
    }

    function playTableSessionWarningSound() {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const audioContext = new AudioContext();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = 720;
        gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.18, audioContext.currentTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.38);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.42);
        oscillator.onended = () => audioContext.close?.();
      } catch {}
    }

    function validateTableQrSession() {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tableQr") !== "1") return null;
      try {
        sessionStorage.removeItem("saborarteIntroSeen");
      } catch {}
      const clearInvalidSession = () => {
        try {
          localStorage.removeItem(CLIENT_TABLE_SESSION_KEY);
        } catch {}
      };

      const restaurantId = params.get("restaurantId") || "";
      const tableId = params.get("tableId") || "";
      const tableNumber = Number(params.get("tableNumber") || 0);
      const qrToken = params.get("tableToken") || "";
      const previousSession = getStoredJson(CLIENT_TABLE_SESSION_KEY, null);
      const fallbackSession = previousSession?.token ? previousSession : null;

      if (!restaurantId || !tableId || !Number.isInteger(tableNumber) || tableNumber <= 0 || !qrToken) {
        clearInvalidSession();
        return null;
      }

      const token = resolveQrClientSessionToken(previousSession, qrToken, tableId, tableNumber);
      const previousTokenForServer = previousSession?.token && previousSession.token !== token ? previousSession.token : "";
      if (previousSession?.token && previousSession.token !== token) clearLocalTableTransfer(previousSession.token);
      clearLocalTableTransfer(token);

      const tables = getStoredJson(ADMIN_TABLES_STORAGE_KEY, []);
      if (!Array.isArray(tables)) {
        const openedAt = new Date().toISOString();
        const session = resolveActiveTableSession({ restaurantId, tableId, tableNumber, token, qrToken, openedAt, previousToken: previousTokenForServer, fallbackSession: previousTokenForServer ? fallbackSession : null });
        setStoredJson(CLIENT_TABLE_SESSION_KEY, session);
        openTableSessionOnApi(session);
        refreshTableTransferFromApi(session);
        clearTableQrParamsFromUrl();
        return session;
      }

      const tableIndex = tables.findIndex(table => {
        const qrCode = table?.qrCode || {};
        return table?.active !== false
          && String(table.id || "") === tableId
          && Number(table.number) === tableNumber
          && String(qrCode.restaurantId || "") === restaurantId
          && String(qrCode.tableId || "") === tableId
          && Number(qrCode.tableNumber) === tableNumber
          && String(qrCode.token || "") === qrToken;
      });

      if (tableIndex < 0) {
        const openedAt = new Date().toISOString();
        const session = resolveActiveTableSession({ restaurantId, tableId, tableNumber, token, qrToken, openedAt, previousToken: previousTokenForServer, fallbackSession: previousTokenForServer ? fallbackSession : null });
        setStoredJson(CLIENT_TABLE_SESSION_KEY, session);
        openTableSessionOnApi(session);
        refreshTableTransferFromApi(session);
        clearTableQrParamsFromUrl();
        return session;
      }

      const table = tables[tableIndex];
      const openedAt = new Date().toISOString();
      const baseSession = { restaurantId, tableId, tableNumber, token, qrToken, openedAt, previousToken: previousTokenForServer, fallbackSession: previousTokenForServer ? fallbackSession : null };
      const session = resolveActiveTableSession(baseSession);
      setStoredJson(CLIENT_TABLE_SESSION_KEY, session);
      openTableSessionOnApi(session);
      refreshTableTransferFromApi(session);
      clearTableQrParamsFromUrl();

      if (!session?.transferredAt && (table.status === "free" || table.status === "reserved")) {
        tables[tableIndex] = {
          ...table,
          status: "occupied",
          statusKey: "tableOccupied",
          hasAlert: false,
          hasOrderAlert: false,
          openedAt
        };
        setStoredJson(ADMIN_TABLES_STORAGE_KEY, tables);
      }

      return session;
    }

    function parseAdminIngredients(text) {
      const lines = String(text || "").split(/\n+/).map(line => line.trim()).filter(Boolean);
      const entries = lines.map((line, index) => {
        const parts = line.split(":");
        if (parts.length > 1) return [parts.shift().trim(), parts.join(":").trim()];
        return [`${translateKey("ingredients", "Ingredients")} ${index + 1}`, line];
      });
      return Object.fromEntries(entries);
    }

    function normalizeAdminMenuItem(item, index = 0) {
      const existingTexts = item.texts && typeof item.texts === "object" ? { ...item.texts } : {};
      const existingIngredients = item.ingredients && typeof item.ingredients === "object" ? { ...item.ingredients } : {};
      if (existingTexts.pt) {
        Object.keys(existingTexts).forEach(lang => {
          if (lang !== "pt" && JSON.stringify(existingTexts[lang]) === JSON.stringify(existingTexts.pt)) delete existingTexts[lang];
        });
      }
      if (existingIngredients.pt) {
        Object.keys(existingIngredients).forEach(lang => {
          if (lang !== "pt" && JSON.stringify(existingIngredients[lang]) === JSON.stringify(existingIngredients.pt)) delete existingIngredients[lang];
        });
      }
      const fallbackText = existingTexts.pt || existingTexts.en || {};
      const name = String(item.name || item.itemName || fallbackText.name || `Prato ${index + 1}`).trim();
      const description = String(item.description || fallbackText.description || "").trim();
      const pairing = String(item.pairing || fallbackText.pairing || "").trim();
      const intolerance = String(item.intolerance || item.allergy || fallbackText.intolerance || "").trim();
      const ingredients = Object.keys(existingIngredients).length
        ? existingIngredients
        : parseAdminIngredients(item.ingredientsText || item.ingredients || "");
      const images = Array.isArray(item.images) && item.images.length ? item.images.slice(0, 3) : [fallbackImages.starters];
      const video = item.video?.src || item.video?.youtubeId || item.video?.youtubeUrl ? item.video : null;
      const texts = Object.keys(existingTexts).length ? { ...existingTexts } : {};
      const ingredientsByLang = Object.keys(existingIngredients).length ? { ...existingIngredients } : {};
      if (!Object.keys(texts).length) texts.pt = { name, description, pairing, intolerance };
      if (!Object.keys(ingredientsByLang).length) ingredientsByLang.pt = ingredients;
      return {
        id: item.id || `admin-dish-${index + 1}`,
        category: item.category || "starters",
        images,
        video,
        priceUSD: Number(item.priceUSD || item.price || 0),
        quantity: Number.isFinite(Number(item.quantity)) ? Math.max(0, Math.floor(Number(item.quantity))) : null,
        available: item.available !== false && Number(item.quantity ?? 1) > 0,
        texts,
        ingredients: ingredientsByLang
      };
    }

    async function syncMenuFromApi() {
      try {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 1200);
        const response = await fetch("/api/menu", { cache: "no-store", signal: controller.signal });
        window.clearTimeout(timeout);
        if (!response.ok) return false;
        const payload = await response.json();
        adminMenuCategories = Array.isArray(payload.categories) ? payload.categories : [];
        const apiItems = Array.isArray(payload.items) ? payload.items : [];
        if (!apiItems.length && !adminMenuCategories.length) return false;
        const byId = new Map(baseMenuItems.map(item => [item.id, item]));
        apiItems.forEach((item, index) => {
          if (item.available === false || Number(item.quantity ?? 1) <= 0) {
            byId.delete(item.id);
          } else {
            const seed = byId.get(item.id) || {};
            byId.set(item.id, normalizeAdminMenuItem({
              ...seed,
              ...item,
              texts: {
                ...(seed.texts || {}),
                ...(item.texts || {})
              },
              ingredients: {
                ...(seed.ingredients || {}),
                ...(item.ingredients || {})
              }
            }, index));
          }
        });
        menuItems.splice(0, menuItems.length, ...Array.from(byId.values()));
        return true;
      } catch {
        return false;
      }
    }

    function renderMenu() {
      const lang = getAppLang();
      const grouped = {};

      menuItems.forEach(item => {
        if (!grouped[item.category]) grouped[item.category] = [];
        grouped[item.category].push(item);
      });

      menu.innerHTML = "";

      const hasAdminCategories = adminMenuCategories.length > 0;
      const hiddenCategories = new Set(adminMenuCategories.filter(item => item.active === false).map(item => item.id));
      const activeAdminCategoryIds = hasAdminCategories
        ? adminMenuCategories.filter(item => item.active !== false).map(item => item.id)
        : categoryOrder;
      const renderCategories = [...new Set([
        ...activeAdminCategoryIds,
        ...Object.keys(grouped).filter(category => !hiddenCategories.has(category))
      ])];

      renderCategories.forEach(category => {
        const items = grouped[category] || [];
        if (!items.length) return;
        const adminCategory = adminMenuCategories.find(item => item.id === category);

        const title = document.createElement("h2");
        title.className = "section-title";
        title.id = `section-${category}`;
        title.textContent = categoryOrder.includes(category)
          ? translateKey(category, adminCategory?.name || category, lang)
          : (adminCategory?.name || translateKey(category, category, lang));
        menu.appendChild(title);

        const wrap = document.createElement("div");
        wrap.className = "category-products-wrap";

        const row = document.createElement("div");
        row.className = "category-row";
        row.id = `row-${category}`;
        row.setAttribute("aria-label", title.textContent);
        wrap.appendChild(row);

        if (items.length > 1) {
          wrap.insertAdjacentHTML("beforeend", `
            <button class="category-product-nav prev" type="button" onclick="moveCategoryRow('row-${category}', -1)" aria-label="${tText("previous", "Anterior")}"><span aria-hidden="true"></span></button>
            <button class="category-product-nav next" type="button" onclick="moveCategoryRow('row-${category}', 1)" aria-label="${tText("next", "Próximo")}"><span aria-hidden="true"></span></button>
          `);
        }

        menu.appendChild(wrap);

        items.forEach(item => {
          const text = getDishText(item, lang);
          const ingredients = getDishIngredients(item, lang);

          const card = document.createElement("article");
          card.className = prefersReducedMotion() ? "card" : "card premium-card-enter";
          card.style.setProperty("--enter-delay", `${Math.min(items.indexOf(item) * 55, 220)}ms`);
          card.dataset.itemId = item.id;

          const carouselImages = item.images || [item.image || safeImage(item)];
          const fallbackImage = safeImage(item);
          const carouselMedia = [
            ...carouselImages.map(image => ({ type: "image", src: image })),
            ...(item.video ? [{
              type: item.video.type || "video",
              src: item.video.src || "",
              youtubeId: item.video.youtubeId || "",
              youtubeUrl: item.video.youtubeUrl || "",
              poster: item.video.poster || fallbackImage
            }] : [])
          ];
          const carouselId = `carousel-${item.id}`;

          card.innerHTML = `
            <div class="card-carousel" id="${carouselId}" data-index="0">
              <div class="carousel-track">
                ${carouselMedia.map((media, index) => {
                  if (media.type === "youtube") {
                    const youtubeUrl = media.youtubeUrl || `https://www.youtube.com/watch?v=${media.youtubeId}`;
                    const thumb = media.poster || (media.youtubeId ? `https://img.youtube.com/vi/${media.youtubeId}/hqdefault.jpg` : fallbackImage);
                    return `
                      <div class="carousel-slide video-slide youtube-fallback" role="button" tabindex="0" onclick="openYoutubeModal('${media.youtubeId || ''}', '${encodeURIComponent(youtubeUrl)}', '${encodeURIComponent(text.name)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault(); openYoutubeModal('${media.youtubeId || ''}', '${encodeURIComponent(youtubeUrl)}', '${encodeURIComponent(text.name)}')}">
                        <img class="video-poster-img" src="${thumb}" alt="${text.name}" onerror="this.onerror=null; this.src='${fallbackImage}';">
                        <span class="video-pill">${translateKey("videoLabel", "Video", lang)}</span>
                        <button class="youtube-open-btn" type="button" onclick="event.stopPropagation(); openYoutubeModal('${media.youtubeId || ''}', '${encodeURIComponent(youtubeUrl)}', '${encodeURIComponent(text.name)}')">
                          ▶ ${translateKey("watchOnYoutube", translateKey("watchVideo", "Open video", lang), lang)}
                        </button>
                      </div>
                    `;
                  }

                  if (media.type === "video") {
                    return `
                      <div class="carousel-slide video-slide">
                        <span class="video-pill">${translateKey("videoLabel", "Video", lang)}</span>
                        <video controls preload="none" playsinline poster="${media.poster}"
                               onplay="this.closest('.carousel-slide').classList.add('playing')"
                               onpause="this.closest('.carousel-slide').classList.remove('playing')"
                               onerror="this.style.display='none'; this.parentElement.classList.add('video-missing'); this.parentElement.style.backgroundImage='linear-gradient(rgba(0,0,0,.20), rgba(0,0,0,.62)), url(${media.poster})'; this.parentElement.style.backgroundSize='cover'; this.parentElement.style.backgroundPosition='center';">
                          <source src="${media.src}" type="video/mp4">
                        </video>
                        <div class="video-local-hint">MP4</div>
                      </div>
                    `;
                  }

                  return `
                    <div class="carousel-slide">
                      <img src="${media.src}" alt="${text.name}" onerror="this.onerror=null; this.src='${fallbackImage}';">
                    </div>
                  `;
                }).join("")}
              </div>
              ${carouselMedia.length > 1 ? `
                <button class="carousel-btn prev" type="button" onclick="moveCarousel('${carouselId}', -1)" aria-label="${tText("previous", "Anterior")}"></button>
                <button class="carousel-btn next" type="button" onclick="moveCarousel('${carouselId}', 1)" aria-label="${tText("next", "Próximo")}"></button>
                <div class="carousel-dots">
                  ${carouselMedia.map((media, index) => `<span class="carousel-dot ${index === 0 ? "active" : ""} ${media.type === "video" ? "video-dot" : ""}"></span>`).join("")}
                </div>
              ` : ""}
            </div>
            <div class="card-content">
              <div class="dish-copy">
                <div class="dish-head">
                  <h3>${text.name}</h3>
                  <div class="dish-actions-inline">
                    <button class="speak-dish-btn" id="speak-${item.id}" type="button" onclick="toggleDishAudio('${item.id}')" aria-label="${translateKey("listenDish", "Listen to description", lang)}" title="${translateKey("listenDish", "Listen to description", lang)}"><span class="sound-icon">▶</span><span class="sound-label">${translateKey("listenShort", "Listen", lang)}</span></button>
                  </div>
                </div>
                <p>${text.description}</p>
              </div>
              <div class="price">${formatPrice(item.priceUSD)}</div>

              <div class="info-action-row">
                <button class="info-action-btn" type="button" onclick="openDishInfo('${item.id}', 'ingredients')"><span class="info-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /><path d="M6 12a6 6 0 0 1 12 0" /><path d="M7 16h10" /><path d="M9 20h6" /></svg></span>${translateKey("ingredients", "Ingredients", lang)}</button>
                <button class="info-action-btn" type="button" onclick="openDishInfo('${item.id}', 'pairing')"><span class="info-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h5l-.7 7a3 3 0 0 1-6 0L4.6 3H7Z" /><path d="M17 3h3l-.5 6a2.5 2.5 0 0 1-5 0L14 3h3Z" /><path d="M8.3 13v6" /><path d="M6 19h5" /><path d="M17 12v7" /><path d="M15 19h4" /></svg></span>${translateKey("pairing", "Pairing", lang)}</button>
                <button class="info-action-btn" type="button" onclick="openDishInfo('${item.id}', 'intolerance')"><span class="info-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3.8 19a1.3 1.3 0 0 0 1.2 2h14a1.3 1.3 0 0 0 1.2-2L12 3Z" /><path d="M12 8v6" /><path d="M12 17.5h.01" /></svg></span>${translateKey("intolerance", "Allergy notice", lang)}</button>
              </div>

              <div class="order-box">
                <label class="order-label" for="note-${item.id}">${translateKey("orderNote", "Order note", lang)}</label>
                <textarea class="order-note" id="note-${item.id}" placeholder="${translateKey("orderPlaceholder", "Ex: no onion, sauce on the side...", lang)}"></textarea>

                <div class="order-row">
                  <div class="qty-control">
                    <button class="qty-btn" type="button" data-qty-item="${escapeHtml(item.id)}" data-qty-delta="-1">−</button>
                    <span class="qty-value" id="qty-${item.id}">1</span>
                    <button class="qty-btn" type="button" data-qty-item="${escapeHtml(item.id)}" data-qty-delta="1">+</button>
                  </div>
                  <button class="add-order-btn" type="button" onclick="addToOrder('${item.id}', this)">
                    ${translateKey("addOrder", "Add order", lang)}
                  </button>
                </div>
              </div>
            </div>
          `;

          row.appendChild(card);
        });
      });
      requestAnimationFrame(equalizeCategoryCardTextBlocks);
      bindQuantityButtons();
    }

    function equalizeCategoryCardTextBlocks() {
      document.querySelectorAll(".category-row").forEach(row => {
        const blocks = Array.from(row.querySelectorAll(".dish-copy"));
        if (!blocks.length) return;
        blocks.forEach(block => { block.style.minHeight = ""; });
        const maxHeight = Math.ceil(Math.max(...blocks.map(block => block.getBoundingClientRect().height)));
        if (!Number.isFinite(maxHeight) || maxHeight <= 0) return;
        blocks.forEach(block => { block.style.minHeight = `${maxHeight}px`; });
      });
    }

    let cardTextEqualizeTimer = null;
    function scheduleCategoryCardTextEqualize() {
      clearTimeout(cardTextEqualizeTimer);
      cardTextEqualizeTimer = setTimeout(equalizeCategoryCardTextBlocks, 120);
    }


    function getYoutubeEmbedUrl(youtubeId, encodedUrl) {
      if (youtubeId) return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;
      const url = decodeURIComponent(encodedUrl || "");
      const match = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?&]+)/);
      return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&playsinline=1&rel=0&modestbranding=1` : url;
    }

    function openYoutubeModal(youtubeId, encodedUrl, encodedTitle) {
      if (!guardActiveTableSession()) return;
      const title = decodeURIComponent(encodedTitle || "Vídeo");
      youtubeModalTitle.textContent = tText("videoLabel", "Vídeo");
      if (youtubeModalRecipeName) youtubeModalRecipeName.textContent = title;
      youtubeModalFrame.src = getYoutubeEmbedUrl(youtubeId, encodedUrl);
      youtubeModalOverlay.classList.add("open");
    }

    function closeYoutubeModal() {
      youtubeModalOverlay.classList.remove("open");
      youtubeModalFrame.src = "";
    }

    function moveCategoryRow(rowId, direction) {
      if (!guardActiveTableSession()) return;
      const row = document.getElementById(rowId);
      if (!row) return;
      const card = row.querySelector(".card");
      const gap = 14;
      const amount = card ? card.getBoundingClientRect().width + gap : row.clientWidth * .92;
      row.scrollBy({ left: direction * amount, behavior: "smooth" });
      setTimeout(() => {
        const cards = Array.from(row.querySelectorAll('.card[data-item-id]'));
        if (!cards.length) return;
        const rowRect = row.getBoundingClientRect();
        const targetX = rowRect.left + rowRect.width / 2;
        let best = cards[0];
        let bestDistance = Infinity;
        cards.forEach(cardEl => {
          const rect = cardEl.getBoundingClientRect();
          const distance = Math.abs((rect.left + rect.width / 2) - targetX);
          if (distance < bestDistance) { bestDistance = distance; best = cardEl; }
        });
        if (best?.dataset?.itemId) voiceCursorItemId = best.dataset.itemId;
      }, 380);
    }

    function moveCarousel(carouselId, direction, options = {}) {
      if (!hasActiveTableSession()) {
        if (!options.silent) showScanQrRequiredModal();
        return;
      }
      const carousel = document.getElementById(carouselId);
      if (!carousel) return;

      const track = carousel.querySelector(".carousel-track");
      const slides = carousel.querySelectorAll(".carousel-slide");
      const dots = carousel.querySelectorAll(".carousel-dot");
      if (!track || !slides.length) return;

      carousel.querySelectorAll("video").forEach(video => video.pause());

      const current = Number(carousel.dataset.index) || 0;
      const next = (current + direction + slides.length) % slides.length;

      carousel.dataset.index = next;
      track.style.transform = `translateX(-${next * 100}%)`;

      dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === next);
      });
      pulseElement(slides[next], "premium-slide-focus", 520);
    }

    let carouselAutoplayTimers = [];

    function clearCarouselAutoplay() {
      carouselAutoplayTimers.forEach(timer => clearTimeout(timer));
      carouselAutoplayTimers = [];
    }

    function setupCarouselAutoplay() {
      clearCarouselAutoplay();
      document.querySelectorAll(".card-carousel").forEach(carousel => {
        const slides = carousel.querySelectorAll(".carousel-slide");
        if (slides.length <= 1) return;

        carousel.dataset.autoplay = "true";
        carousel.dataset.autoplayTick = "0";

        const scheduleNext = () => {
          const timer = setTimeout(() => {
            if (!document.body.contains(carousel)) return;
            const activeVideo = carousel.querySelector("video");
            if (!activeVideo || activeVideo.paused || activeVideo.ended) {
              moveCarousel(carousel.id, 1, { silent: true });
              carousel.dataset.autoplayTick = String((Number(carousel.dataset.autoplayTick) || 0) + 1);
            }
            scheduleNext();
          }, 5000);
          carouselAutoplayTimers.push(timer);
        };

        scheduleNext();
      });
    }

    function pauseCarouselAutoplayWhileInteracting(carouselId) {
      const carousel = document.getElementById(carouselId);
      if (!carousel) return;
      carousel.dataset.autoplayTick = carousel.dataset.autoplayTick || "0";
    }


    let audioFollowSwipeTimer = null;
    let audioFollowViewportTimer = null;

    function getCenteredItemIdInRow(row) {
      const cards = Array.from(row.querySelectorAll('.card[data-item-id]'));
      if (!cards.length) return null;
      const rowRect = row.getBoundingClientRect();
      const targetX = rowRect.left + rowRect.width / 2;
      let bestCard = cards[0];
      let bestDistance = Infinity;
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.abs(cardCenter - targetX);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestCard = card;
        }
      });
      return bestCard?.dataset?.itemId || null;
    }

    function getMostVisibleItemIdInViewport() {
      const cards = Array.from(document.querySelectorAll('.category-row .card[data-item-id]'));
      if (!cards.length) return null;
      let bestCard = null;
      let bestScore = -Infinity;

      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const visibleWidth = Math.max(0, Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0));
        const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
        const visibleArea = visibleWidth * visibleHeight;
        if (visibleArea <= 0) return;

        const centerDistance = Math.abs((rect.top + rect.height / 2) - (window.innerHeight / 2));
        const score = visibleArea - centerDistance * 8;
        if (!bestCard || score > bestScore) {
          bestScore = score;
          bestCard = card;
        }
      });

      return bestCard?.dataset?.itemId || null;
    }

    function switchAudioToVisibleDish(itemId) {
      if (!itemId || itemId === currentSpeechItemId) return;
      voiceCursorItemId = itemId;
      voiceSequenceItemId = itemId;
      speechEndedByCommand = true;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      resetAudioButtons();
      setTimeout(() => toggleDishAudio(itemId), 160);
    }

    function setupAudioFollowSwipe() {
      document.querySelectorAll('.category-row').forEach(row => {
        if (row.dataset.audioFollowReady === "1") return;
        row.dataset.audioFollowReady = "1";
        row.addEventListener('scroll', () => {
          if (!currentSpeechItemId || !('speechSynthesis' in window) || !window.speechSynthesis.speaking) return;
          clearTimeout(audioFollowSwipeTimer);
          audioFollowSwipeTimer = setTimeout(() => {
            const visibleItemId = getCenteredItemIdInRow(row);
            switchAudioToVisibleDish(visibleItemId);
          }, 220);
        }, { passive: true });
      });
    }

    function setupAudioFollowViewport() {
      window.addEventListener("scroll", () => {
        if (!currentSpeechItemId || !('speechSynthesis' in window) || !window.speechSynthesis.speaking) return;
        clearTimeout(audioFollowViewportTimer);
        audioFollowViewportTimer = setTimeout(() => {
          const visibleItemId = getMostVisibleItemIdInViewport();
          switchAudioToVisibleDish(visibleItemId);
        }, 260);
      }, { passive: true });
    }

    let currentSpeechItemId = null;
    let speechEndedByCommand = false;
    let menuVoiceActive = false;
    let menuNarrationSequenceActive = false;
    let voiceCursorItemId = null;
    let voiceSequenceItemId = null;
    let audioCompatibilityMessageTimer = 0;

    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    function hasSpeechSynthesisSupport() {
      return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    }

    async function showAudioCompatibilityMessage(type = "audio") {
      const now = Date.now();
      if (now - audioCompatibilityMessageTimer < 1200) return;
      audioCompatibilityMessageTimer = now;

      const lang = getAppLang();
      await ensureUiLanguageAssets(lang);
      const titles = {
        audio: tText("audioUnavailableTitle", "Audio unavailable on this device")
      };
      const texts = {
        audio: tText("audioUnavailableText", "This device or browser does not support audio reading of the menu. You can still view products and place your order normally.")
      };

      showAppModal({
        title: titles[type] || titles.audio,
        text: texts[type] || texts.audio,
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function getSpeechVoice(locale) {
      if (!hasSpeechSynthesisSupport()) return null;
      const voices = window.speechSynthesis.getVoices?.() || [];
      const normalizedLocale = locale.toLowerCase();
      const isEnglishLocale = normalizedLocale.startsWith("en-");
      const canUseSameLanguageVoice = !isEnglishLocale && !(selectedCountry === "PT" && normalizedLocale === "pt-pt");
      return voices.find(voice => voice.lang?.toLowerCase() === normalizedLocale)
        || voices.find(voice => canUseSameLanguageVoice && voice.lang?.toLowerCase().startsWith(`${normalizedLocale.slice(0, 2)}-`))
        || voices.find(voice => isEnglishLocale && voice.lang?.toLowerCase().startsWith("en-"))
        || voices.find(voice => voice.lang?.toLowerCase() === "en-us")
        || voices.find(voice => voice.lang?.toLowerCase().startsWith("en-"))
        || null;
    }

    function prepareSpeechSynthesis() {
      if (!hasSpeechSynthesisSupport()) return;
      try {
        window.speechSynthesis.getVoices?.();
        window.speechSynthesis.resume?.();
      } catch (e) {}
    }

    function unlockSpeechSynthesisForIOS() {
      if (!isIOSDevice || !hasSpeechSynthesisSupport()) return;
      prepareSpeechSynthesis();
    }

    function speakUtterance(utterance) {
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return false;
      }

      const locale = getSpeechOutputLocale();
      utterance.lang = locale;
      const voice = getSpeechVoice(locale);
      if (voice) utterance.voice = voice;

      try {
        window.speechSynthesis.resume?.();
        window.speechSynthesis.speak(utterance);
        setTimeout(() => {
          try {
            if (window.speechSynthesis.speaking) window.speechSynthesis.resume?.();
          } catch (e) {}
        }, 250);
        return true;
      } catch (e) {
        showAudioCompatibilityMessage("audio");
        return false;
      }
    }

    ["pointerdown", "touchstart", "click"].forEach(eventName => {
      window.addEventListener(eventName, unlockSpeechSynthesisForIOS, { once: true, passive: true });
    });
    if (hasSpeechSynthesisSupport()) {
      window.speechSynthesis.onvoiceschanged = prepareSpeechSynthesis;
      prepareSpeechSynthesis();
    }

    function resetAudioButtons() {
      const bottomBtn = document.getElementById('bottomListenBtn');
      if (bottomBtn) {
        bottomBtn.classList.remove('playing');
        bottomBtn.classList.remove('listening');
        const lang = getAppLang();
        const label = bottomBtn.querySelector('[data-i18n="voiceMenu"]');
        if (label) label.textContent = translateKey("voiceMenu", "Listen to menu", lang);
      }
      document.querySelectorAll(".speak-dish-btn").forEach(button => {
        const lang = getAppLang();
        button.classList.remove("speaking");
        const icon = button.querySelector(".sound-icon");
        const label = button.querySelector(".sound-label");
        if (icon) icon.textContent = "▶";
        if (label) label.textContent = translateKey("listenShort", "Listen", lang);
      });
      currentSpeechItemId = null;
    }

    function updateVoiceCommandUi() {
      const lang = getAppLang();
      const bottomBtn = document.getElementById('bottomListenBtn');
      if (bottomBtn) {
        bottomBtn.classList.remove('listening');
        const bottomLabel = bottomBtn.querySelector('[data-i18n="voiceMenu"]');
        if (bottomLabel) bottomLabel.textContent = translateKey("voiceMenu", "Listen to menu", lang);
      }

      const btn = document.getElementById('voiceMenuBtn');
      if (btn) {
        btn.classList.remove('listening');
        const strong = btn.querySelector('strong');
        if (strong) strong.textContent = translateKey("voiceMenu", "Listen to menu", lang);
      }
    }

    function normalizeVoiceText(text) {
      return (text || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
    }

    function getOrderedMenuItems() {
      return categoryOrder.flatMap(category =>
        menuItems.filter(item => item.category === category)
      );
    }

    function getMenuItemById(itemId) {
      return menuItems.find(item => item.id === itemId) || null;
    }

    function getNextMenuItemId(itemId) {
      const orderedItems = getOrderedMenuItems();
      const index = orderedItems.findIndex(item => item.id === itemId);
      if (index < 0) return orderedItems[0]?.id || null;
      return orderedItems[index + 1]?.id || orderedItems[index]?.id || null;
    }

    function getFollowingMenuItemId(itemId) {
      const orderedItems = getOrderedMenuItems();
      const index = orderedItems.findIndex(item => item.id === itemId);
      if (index < 0) return orderedItems[0]?.id || null;
      return orderedItems[index + 1]?.id || null;
    }

    function getFirstMenuItemId() {
      return getOrderedMenuItems()[0]?.id || null;
    }

    function getCurrentVisibleMenuItemId() {
      const cards = Array.from(document.querySelectorAll('.category-row .card[data-item-id]'));
      if (!cards.length) return getFirstMenuItemId();
      const viewportCenter = window.innerHeight / 2;
      let bestCard = cards[0];
      let bestDistance = Infinity;
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const visibleY = rect.bottom > 0 && rect.top < window.innerHeight;
        const distance = Math.abs(cardCenter - viewportCenter) + (visibleY ? 0 : 10000);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestCard = card;
        }
      });
      return bestCard?.dataset?.itemId || getFirstMenuItemId();
    }

    function getVoiceBaseItemId() {
      return currentSpeechItemId || voiceSequenceItemId || voiceCursorItemId || getFirstMenuItemId();
    }

    function runVoiceCommand(heard) {
      const normalized = normalizeVoiceText(heard);
      const wantsListenMenu = normalized.includes('ouvir cardapio') || normalized.includes('escutar cardapio') || normalized.includes('listen to menu') || normalized.includes('ecouter le menu') || normalized.includes('menu anhoren');
      const wantsNext = normalized.includes('proximo prato') || normalized.includes('prox prato') || normalized.includes('seguinte prato') || normalized.includes('next dish') || normalized.includes('plat suivant') || normalized.includes('nachstes gericht');
      const wantsStop = normalized.includes('parar') || normalized.includes('para') || normalized.includes('interromper') || normalized.includes('stop') || normalized.includes('arreter') || normalized.includes('stopp');

      if (!wantsListenMenu && !wantsNext && !wantsStop) return false;

      if (wantsStop) {
        speechEndedByCommand = true;
        menuNarrationSequenceActive = false;
        voiceCursorItemId = currentSpeechItemId || voiceSequenceItemId || voiceCursorItemId;
        if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
        resetAudioButtons();
        updateVoiceCommandUi();
        return true;
      }

      if (wantsListenMenu) {
        speechEndedByCommand = true;
        menuNarrationSequenceActive = true;
        menuVoiceActive = true;
        if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
        const firstId = getFirstMenuItemId();
        resetAudioButtons();
        updateVoiceCommandUi();
        if (firstId) {
          voiceCursorItemId = firstId;
          voiceSequenceItemId = firstId;
          focusDishCard(firstId, null);
          setTimeout(() => toggleDishAudio(firstId), 420);
        }
        return true;
      }

      if (wantsNext) {
        speechEndedByCommand = true;
        menuNarrationSequenceActive = true;
        if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
        const baseId = getVoiceBaseItemId();
        const nextId = baseId ? getNextMenuItemId(baseId) : getFirstMenuItemId();
        resetAudioButtons();
        updateVoiceCommandUi();
        if (nextId) {
          voiceCursorItemId = nextId;
          voiceSequenceItemId = nextId;
          focusDishCard(nextId, baseId);
          setTimeout(() => toggleDishAudio(nextId), 420);
        }
        return true;
      }

      return false;
    }

    function getFirstItemByCategory(category) {
      return menuItems.find(item => item.category === category)?.id || null;
    }

    function getCategoryFromVoice(heard) {
      if (!heard) return null;
      if (heard.includes('entrada') || heard.includes('entradas') || heard.includes('starter') || heard.includes('vorspeise')) return 'starters';
      if (heard.includes('prato principal') || heard.includes('pratos principais') || heard.includes('principal') || heard.includes('main') || heard.includes('hauptgericht')) return 'mains';
      if (heard.includes('sobremesa') || heard.includes('sobremesas') || heard.includes('postre') || heard.includes('dessert') || heard.includes('desserts')) return 'desserts';
      if (heard.includes('bebida') || heard.includes('bebidas') || heard.includes('drink') || heard.includes('drinks') || heard.includes('getrank') || heard.includes('getraenk')) return 'drinks';
      return null;
    }

    async function speakMenuIntro() {
      const lang = getAppLang();
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return;
      }
      window.speechSynthesis.cancel();
      const speechLang = getSpeechLang();
      const sourceText = translateKey("menuAudioIntro", "Menu available.", lang);
      const introText = await translateForSpeech(sourceText, lang, speechLang);
      const utterance = new SpeechSynthesisUtterance(introText);
      utterance.rate = 0.9;
      speakUtterance(utterance);
    }

    function focusDishCard(itemId, fromItemId = null) {
      voiceCursorItemId = itemId;
      const item = getMenuItemById(itemId);
      const fromItem = getMenuItemById(fromItemId);
      const button = document.getElementById(`speak-${itemId}`);
      const card = button ? button.closest(".card") : document.querySelector(`.card[data-item-id="${itemId}"]`);
      if (!card) return;
      const row = card.closest('.category-row');
      const sameCategory = item && fromItem && item.category === fromItem.category;
      if (row) {
        row.scrollTo({
          left: Math.max(0, card.offsetLeft - row.offsetLeft - 4),
          behavior: 'smooth'
        });
      }
      if (!sameCategory) {
        const section = item ? document.getElementById(`section-${item.category}`) : null;
        (section || card).scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
        setTimeout(() => {
          if (row) {
            row.scrollTo({
              left: Math.max(0, card.offsetLeft - row.offsetLeft - 4),
              behavior: 'smooth'
            });
          }
        }, 260);
      }
    }

    function continueMenuNarrationFrom(itemId) {
      if (!menuNarrationSequenceActive || speechEndedByCommand) {
        resetAudioButtons();
        return;
      }

      const nextId = getFollowingMenuItemId(itemId);
      if (!nextId) {
        menuNarrationSequenceActive = false;
        menuVoiceActive = false;
        voiceSequenceItemId = itemId;
        voiceCursorItemId = itemId;
        resetAudioButtons();
        updateVoiceCommandUi();
        return;
      }

      voiceCursorItemId = nextId;
      voiceSequenceItemId = nextId;
      resetAudioButtons();
      updateVoiceCommandUi();
      focusDishCard(nextId, itemId);
      setTimeout(() => {
        if (!menuNarrationSequenceActive || speechEndedByCommand) return;
        toggleDishAudio(nextId);
      }, 520);
    }

    function stopMenuVoiceAssistant() {
      menuVoiceActive = false;
      menuNarrationSequenceActive = false;
      updateVoiceCommandUi();
    }

    async function playMenuFromFirstDish() {
      if (!guardActiveTableSession()) return;
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return;
      }
      menuNarrationSequenceActive = true;
      menuVoiceActive = true;
      if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
      resetAudioButtons();
      updateVoiceCommandUi();
      const firstId = getFirstMenuItemId();
      if (firstId) {
        voiceCursorItemId = firstId;
        voiceSequenceItemId = firstId;
        focusDishCard(firstId, null);
        setTimeout(() => toggleDishAudio(firstId), 260);
      }
    }

    async function toggleMenuVoiceAssistant() {
      if (menuVoiceActive) {
        stopMenuVoiceAssistant();
        if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
        resetAudioButtons();
        return;
      }
      await playMenuFromFirstDish();
    }

    async function toggleDishAudio(itemId) {
      if (!guardActiveTableSession()) return;
      const lang = getSpeechSourceLang();
      const item = menuItems.find(menuItem => menuItem.id === itemId);
      if (!item) return;
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return;
      }

      if (currentSpeechItemId === itemId && window.speechSynthesis.speaking) {
        speechEndedByCommand = true;
        menuNarrationSequenceActive = false;
        window.speechSynthesis.cancel();
        resetAudioButtons();
        return;
      }

      speechEndedByCommand = false;
      menuNarrationSequenceActive = true;
      menuVoiceActive = true;
      window.speechSynthesis.cancel();
      resetAudioButtons();

      const text = getDishText(item, lang);
      const ingredients = getDishIngredients(item, lang);
      const ingredientText = Object.entries(ingredients)
        .map(([name, description]) => `${name}. ${description}`)
        .join('. ');

      const priceText = formatPrice(item.priceUSD).replace('·', ', ');
      const priceLabel = translateKey("price", "Price", lang);
      const content = `${text.name}. ${text.description}. ${priceLabel}: ${priceText}. ${translateKey("ingredients", "Ingredients", lang)}: ${ingredientText}. ${translateKey("pairing", "Pairing", lang)}: ${text.pairing}. ${translateKey("intolerance", "Allergy notice", lang)}: ${text.intolerance}.`;
      const speechLang = getSpeechLang();
      const spokenContent = await translateForSpeech(content, lang, speechLang);

      const utterance = new SpeechSynthesisUtterance(spokenContent);
      utterance.rate = 0.88;
      utterance.pitch = 1;
      utterance.onend = () => {
        if (speechEndedByCommand) {
          resetAudioButtons();
          return;
        }
        continueMenuNarrationFrom(itemId);
      };
      utterance.onerror = () => {
        menuNarrationSequenceActive = false;
        resetAudioButtons();
      };

      voiceCursorItemId = itemId;
      voiceSequenceItemId = itemId;
      const bottomBtn = document.getElementById('bottomListenBtn');
      if (bottomBtn) {
        bottomBtn.classList.add('playing');
        pulseElement(bottomBtn, "premium-audio-pulse", 760);
        const bottomLabel = bottomBtn.querySelector('[data-i18n="voiceMenu"]');
        if (bottomLabel) bottomLabel.textContent = translateKey("stopAudio", "Stop", lang);
      }
      const button = document.getElementById(`speak-${itemId}`);
      if (button) {
        button.classList.add("speaking");
        pulseElement(button, "premium-audio-pulse", 760);
        const icon = button.querySelector(".sound-icon");
        const label = button.querySelector(".sound-label");
        if (icon) icon.textContent = "■";
        if (label) label.textContent = translateKey("stopAudio", "Stop", lang);
      }

      currentSpeechItemId = itemId;
      speakUtterance(utterance);
    }


    function startFloatingVoiceAssistant() {
      playMenuFromFirstDish();
    }

    function stopFloatingVoiceAssistant() {
      const btn = document.getElementById('floatingVoiceBtn');
      if (btn) btn.classList.remove('listening');
      stopMenuVoiceAssistant();
    }

    function setupFloatingVoiceButton() {
      const btn = document.getElementById('floatingVoiceBtn');
      if (!btn) return;
      const saved = localStorage.getItem('floatingVoiceBtnPosition');
      if (saved) {
        try {
          const pos = JSON.parse(saved);
          if (Number.isFinite(pos.left) && Number.isFinite(pos.top)) {
            btn.style.left = `${pos.left}px`;
            btn.style.top = `${pos.top}px`;
            btn.style.right = 'auto';
            btn.style.bottom = 'auto';
          }
        } catch (e) {}
      }

      let isDown = false;
      let moved = false;
      let startX = 0;
      let startY = 0;
      let startLeft = 0;
      let startTop = 0;

      btn.addEventListener('pointerdown', event => {
        isDown = true;
        moved = false;
        startX = event.clientX;
        startY = event.clientY;
        const rect = btn.getBoundingClientRect();
        startLeft = rect.left;
        startTop = rect.top;
        btn.setPointerCapture?.(event.pointerId);
        startFloatingVoiceAssistant();
      });

      btn.addEventListener('pointermove', event => {
        if (!isDown) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
        const nextLeft = Math.min(Math.max(8, startLeft + dx), window.innerWidth - btn.offsetWidth - 8);
        const nextTop = Math.min(Math.max(8, startTop + dy), window.innerHeight - btn.offsetHeight - 8);
        btn.style.left = `${nextLeft}px`;
        btn.style.top = `${nextTop}px`;
        btn.style.right = 'auto';
        btn.style.bottom = 'auto';
      });

      function finishPointer(event) {
        if (!isDown) return;
        isDown = false;
        btn.releasePointerCapture?.(event.pointerId);
        const rect = btn.getBoundingClientRect();
        localStorage.setItem('floatingVoiceBtnPosition', JSON.stringify({ left: rect.left, top: rect.top }));
        stopFloatingVoiceAssistant();
      }

      btn.addEventListener('pointerup', finishPointer);
      btn.addEventListener('pointercancel', finishPointer);
      btn.addEventListener('lostpointercapture', () => {
        if (!isDown) return;
        isDown = false;
        stopFloatingVoiceAssistant();
      });
    }

    function buildIngredientsText(item, lang) {
      const ingredients = item?.ingredients?.[lang] || {};
      return Object.entries(ingredients)
        .map(([name, description]) => `${name}: ${description}`)
        .join('\n\n');
    }

    function openDishInfo(itemId, type) {
      if (!guardActiveTableSession()) return;
      const item = menuItems.find(menuItem => menuItem.id === itemId);
      if (!item) return;
      const lang = getAppLang();
      const text = getDishText(item, lang);
      const titles = {
        ingredients: translateKey("ingredients", "Ingredients", lang),
        pairing: translateKey("pairing", "Pairing", lang),
        intolerance: translateKey("intolerance", "Allergy notice", lang)
      };
      const contents = {
        ingredients: buildIngredientsText(item, lang),
        pairing: text.pairing,
        intolerance: text.intolerance
      };
      showAppModal({
        title: titles[type] || text.name,
        text: contents[type] || '',
        confirmText: translateKey("ok", "OK", lang),
        modalClass: ""
      });
    }

    function showIngredient(button, text) {
      const lang = getAppLang();
      showAppModal({ title: translateKey("ingredients", "Ingredients", lang), text: decodeURIComponent(text), confirmText: translateKey("ok", "OK", lang) });
    }


    function changeQty(itemId, amount) {
      if (!guardActiveTableSession()) return;
      const qtyElement = document.getElementById(`qty-${itemId}`);
      if (!qtyElement) return;
      const current = Number(qtyElement.textContent) || 1;
      const next = Math.max(1, current + amount);
      qtyElement.textContent = next;
    }

    function bindQuantityButtons(root = document) {
      root.querySelectorAll(".qty-btn[data-qty-item]:not([data-fast-qty-bound])").forEach(button => {
        button.dataset.fastQtyBound = "1";
        let lastImmediateTap = 0;
        const run = event => {
          if (event?.cancelable) event.preventDefault();
          lastImmediateTap = Date.now();
          changeQty(button.dataset.qtyItem, Number(button.dataset.qtyDelta || 0));
          button.blur();
        };
        if (window.PointerEvent) {
          button.addEventListener("pointerdown", run, { passive: false });
          button.addEventListener("click", event => {
            if (Date.now() - lastImmediateTap < 480) {
              event.preventDefault();
              return;
            }
            run(event);
          });
        } else {
          button.addEventListener("touchstart", run, { passive: false });
          button.addEventListener("click", event => {
            if (Date.now() - lastImmediateTap < 480) {
              event.preventDefault();
              return;
            }
            run(event);
          });
        }
      });
    }

    function prefersReducedMotion() {
      return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    }

    function pulseElement(element, className = "premium-tap-pulse", duration = 520) {
      if (!element || prefersReducedMotion()) return;
      element.classList.remove(className);
      void element.offsetWidth;
      element.classList.add(className);
      setTimeout(() => element.classList.remove(className), duration);
    }

    function pulseSelector(selector, className = "premium-tap-pulse", duration = 520) {
      pulseElement(document.querySelector(selector), className, duration);
    }

    function runBottomSphereAction(button, action, shouldAnimate = true) {
      if (!button || !shouldAnimate) {
        action?.();
        return;
      }
      runSpherePortal(button, {
        variant: "gold",
        duration: 1650,
        midpoint: 900,
        minSize: 62,
        onMidpoint: action
      });
    }

    function showAppModal({ title, text, html, confirmText, cancelText, onConfirm, onCancel, hideActions = false, modalClass = "" }) {
      const lang = getAppLang();
      appModalOverlay.className = "app-modal-overlay";
      if (modalClass) appModalOverlay.classList.add(modalClass);
      appModalTitle.textContent = title || "";
      if (html) appModalText.innerHTML = html;
      else appModalText.textContent = text || "";
      appModalActions.innerHTML = "";

      if (hideActions) {
        appModalActions.hidden = true;
        appModalOverlay.classList.add("open");
        return;
      }

      appModalActions.hidden = false;

      if (cancelText) {
        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.className = "app-modal-cancel";
        cancelButton.textContent = cancelText;
        cancelButton.onclick = () => {
          closeAppModal();
          if (typeof onCancel === "function") onCancel();
        };
        appModalActions.appendChild(cancelButton);
      }

      const confirmButton = document.createElement("button");
      confirmButton.type = "button";
      confirmButton.className = "app-modal-confirm";
      confirmButton.textContent = confirmText || translateKey("ok", "OK", lang);
      if (normalizeSearch(confirmButton.textContent) === "ok") {
        confirmButton.classList.add("esfera-ok-button");
      }
      confirmButton.onclick = () => {
        closeAppModal();
        if (typeof onConfirm === "function") onConfirm();
      };
      appModalActions.appendChild(confirmButton);

      appModalOverlay.classList.add("open");
    }

    function closeAppModal() {
      appModalOverlay.classList.remove("open");
      appModalOverlay.className = "app-modal-overlay";
    }

    function getStockLimit(item) {
      if (!item || item.quantity === null || item.quantity === undefined || item.quantity === "") return Infinity;
      const quantity = Math.floor(Number(item.quantity));
      return Number.isFinite(quantity) ? Math.max(0, quantity) : Infinity;
    }

    function getPendingOrderQty(itemId) {
      return order
        .filter(entry => String(entry.itemId) === String(itemId))
        .reduce((sum, entry) => sum + Math.max(1, Number(entry.qty || 1)), 0);
    }

    function showStockWarning(item, availableQty) {
      const lang = getAppLang();
      const dishName = item ? getDishText(item, lang)?.name : "";
      const textKey = availableQty <= 0 ? "stockUnavailableText" : "stockLimitText";
      const fallback = availableQty <= 0
        ? "This dish is currently unavailable."
        : "Only {qty} unit(s) of this dish are available.";
      showAppModal({
        title: translateKey("stockLimitTitle", "Available stock", lang),
        text: translateKey(textKey, fallback, lang)
          .replace("{qty}", availableQty)
          .replace("{item}", dishName),
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function validateSingleItemStock(item, requestedQty, currentQty = getPendingOrderQty(item?.id)) {
      const limit = getStockLimit(item);
      if (item?.available === false || limit <= 0) {
        showStockWarning(item, 0);
        return false;
      }
      if (Number.isFinite(limit) && currentQty + requestedQty > limit) {
        showStockWarning(item, limit);
        return false;
      }
      return true;
    }

    function validateOrderStockBeforeSend() {
      const totalsByItem = new Map();
      order.forEach(entry => {
        const key = String(entry.itemId || "");
        totalsByItem.set(key, (totalsByItem.get(key) || 0) + Math.max(1, Number(entry.qty || 1)));
      });
      for (const [itemId, qty] of totalsByItem.entries()) {
        const item = menuItems.find(menuItem => String(menuItem.id) === itemId);
        if (!item) continue;
        const limit = getStockLimit(item);
        if (item.available === false || limit <= 0 || (Number.isFinite(limit) && qty > limit)) {
          showStockWarning(item, Math.max(0, Number.isFinite(limit) ? limit : 0));
          return false;
        }
      }
      return true;
    }

    function addToOrder(itemId, sourceButton) {
      if (!guardActiveTableSession()) return;
      const item = menuItems.find(menuItem => menuItem.id === itemId);
      if (!item) return;

      const lang = getAppLang();
      const qty = Number(document.getElementById(`qty-${itemId}`)?.textContent) || 1;
      const note = document.getElementById(`note-${itemId}`)?.value.trim() || "";
      const text = getDishText(item, lang);
      if (!validateSingleItemStock(item, qty)) return;

      order.push({
        id: Date.now() + Math.random(),
        itemId,
        qty,
        note,
        priceUSD: item.priceUSD
      });
      persistOrder();

      document.getElementById(`note-${itemId}`).value = "";
      document.getElementById(`qty-${itemId}`).textContent = "1";
      updateOrderBar();
      pulseElement(sourceButton, "premium-add-success", 650);
      pulseElement(finishOrderBtn, "premium-cart-nudge", 900);
      showAppModal({
        title: translateKey("addedTitle", "Order added", lang),
        text: translateKey("addedMessage", "{qty}x {item} was added to your order.", lang)
          .replace("{qty}", qty)
          .replace("{item}", text.name),
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function getItemsTotalUSD(items) {
      return items.reduce((sum, item) => sum + (Number(item.priceUSD || 0) * Number(item.qty || 1)), 0);
    }

    function parseServerBillAmount(value) {
      const raw = String(value || "0");
      const numberText = raw.match(/[\d.,]+/)?.[0] || "0";
      const lastComma = numberText.lastIndexOf(",");
      const lastDot = numberText.lastIndexOf(".");
      const normalized = lastComma > lastDot
        ? numberText.replace(/\./g, "").replace(",", ".")
        : numberText.replace(/,/g, "");
      return Number(normalized) || 0;
    }

    function detectServerBillCurrency(value, fallbackCurrency = getRestaurantLocale().currency) {
      const raw = String(value || "").trim().toUpperCase();
      if (raw.startsWith("US$") || raw.startsWith("USD")) return BASE_CURRENCY;
      if (raw.startsWith("R$") || raw.startsWith("BRL")) return "BRL";
      if (raw.startsWith("€") || raw.startsWith("EUR")) return "EUR";
      return fallbackCurrency || BASE_CURRENCY;
    }

    function convertServerAmountToUSD(amount, sourceCurrency) {
      return convertAmount(amount, sourceCurrency || getRestaurantLocale().currency, BASE_CURRENCY, exchangeRates);
    }

    function normalizeServerBillItem(item, index = 0) {
      const qty = Math.max(1, Number(item?.qty || 1));
      const priceValue = item?.price || item?.total || item?.totalUSD || 0;
      const sourceCurrency = item?.priceCurrency || item?.currency || detectServerBillCurrency(priceValue);
      const totalUSD = convertServerAmountToUSD(parseServerBillAmount(priceValue), sourceCurrency);
      return {
        itemId: item?.itemId || item?.name || `server-item-${index}`,
        itemName: item?.name || item?.itemName || item?.itemId || `Item ${index + 1}`,
        qty,
        priceUSD: qty ? totalUSD / qty : totalUSD,
        note: item?.note || ""
      };
    }

    function getBillItems() {
      return serverTableBill.items.length ? serverTableBill.items : confirmedOrder;
    }

    function getOrderTotalUSD() {
      return getItemsTotalUSD(order);
    }

    function getConfirmedTotalUSD() {
      const totalUSD = Math.max(getItemsTotalUSD(confirmedOrder), Number(serverTableBill.totalUSD || 0));
      rememberBillTotalUSD(totalUSD);
      return totalUSD;
    }

    function rememberBillTotalUSD(totalUSD) {
      const numericTotal = Number(totalUSD || 0);
      if (numericTotal > 0) lastKnownBillTotalUSD = numericTotal;
      return numericTotal;
    }

    function updateBillChip() {
      const totalUSD = getConfirmedTotalUSD();
      billChipTotal.textContent = formatPriceWithCurrencyCode(totalUSD);
    }

    function updateBottomActionLabels() {
      const lang = getAppLang();
      const labels = [
        ["bottomListenBtn", "voiceMenu", "Listen to menu"],
        ["bottomRewardsBtn", "myRewards", "My rewards"],
        ["bottomTranslatorBtn", "translator", "Translator"],
        ["bottomWaiterBtn", "callWaiter", "Call waiter"],
        ["bottomPayBtn", "payBill", "Pay bill"],
        ["finishOrderBtn", "finishOrder", "Finish order"]
      ];
      labels.forEach(([id, key, fallback]) => {
        const button = document.getElementById(id);
        const label = button?.querySelector(`[data-i18n="${key}"]`);
        if (label) label.textContent = translateKey(key, fallback, lang);
      });
    }

    function updateOrderBar() {
      const lang = getAppLang();
      const totalQty = order.reduce((sum, item) => sum + item.qty, 0);
      const confirmedQty = confirmedOrder.reduce((sum, item) => sum + item.qty, 0);
      const billTotalUSD = getConfirmedTotalUSD();
      const liveCount = document.getElementById('orderCount');
      if (liveCount) liveCount.textContent = totalQty;
      const finishLabel = finishOrderBtn?.querySelector('[data-i18n="finishOrder"]');
      if (finishLabel) finishLabel.textContent = translateKey("finishOrder", "Finish order", lang);
      updateBottomActionLabels();
      finishOrderBtn?.classList.toggle('is-active', totalQty > 0);
      document.getElementById('bottomPayBtn')?.classList.toggle('is-active', confirmedQty > 0 || billTotalUSD > 0);
      bottomRewardsBtn?.classList.toggle('has-reward', hasPendingReward());
      updateBillChip();
    }

    function openOrderSummary(mode = "cart") {
      if (mode !== "loyalty" && !guardActiveTableSession()) return;
      summaryMode = mode;
      const lang = getAppLang();
      const list = mode === "bill" ? getBillItems() : order;
      const titleText = mode === "bill" ? translateKey("myBill", "My bill", lang) : translateKey("myOrder", "My order", lang);
      const emptyText = mode === "bill" ? translateKey("emptyBill", "There are no orders sent to the kitchen yet.", lang) : translateKey("emptyOrder", "Your order is still empty.", lang);
      const totalLabel = mode === "bill" ? translateKey("billTotal", "Bill total", lang) : translateKey("approximateTotal", "Estimated total", lang);

      orderSummaryOverlay.classList.toggle("bill-mode", mode === "bill");
      orderSummaryOverlay.classList.toggle("cart-mode", mode === "cart");
      summaryTitle.textContent = titleText;
      confirmOrderBtn.textContent = translateKey("sendOrderKitchen", "Send order to kitchen", lang);
      if (summaryOkBtn) {
        summaryOkBtn.textContent = mode === "bill"
          ? translateKey("requestBill", "Solicitar conta", lang)
          : translateKey("cancel", "Cancel", lang);
      }
      clearOrderBtn.textContent = `× ${translateKey("clearOrder", "Close order", lang)}`;

      if (!list.length) {
        orderSummaryList.innerHTML = `<p>${emptyText}</p>`;
        orderSummaryTotal.textContent = "";
        setSummaryButtonHidden(clearOrderBtn, !(mode === "cart" && order.length));
      } else {
        setSummaryButtonHidden(clearOrderBtn, mode !== "cart");
        orderSummaryList.innerHTML = list.map(orderItem => {
          const itemName = getOrderItemDisplayName(orderItem, lang);
          const itemTotalUSD = orderItem.priceUSD * orderItem.qty;

          return `
            <div class="summary-item">
              <strong>${orderItem.qty}x ${itemName}</strong>
              <small>${formatPrice(itemTotalUSD)}</small>
              ${orderItem.note ? `<p><strong>${translateKey("observation", "Note", lang)}:</strong> ${orderItem.note}</p>` : ""}
            </div>
          `;
        }).join("");

        const totalUSD = getItemsTotalUSD(list);
        if (mode === "bill") {
          const waiterTipUSD = totalUSD * WAITER_SERVICE_RATE;
          const finalTotalUSD = totalUSD + waiterTipUSD;
          orderSummaryTotal.innerHTML = `
            <div class="bill-total-breakdown">
              <span><b>${totalLabel}</b><strong>${formatPrice(totalUSD)}</strong></span>
              <span><b>${tText("waiterTipLabel", "Waiter 10%")}</b><strong>${formatPrice(waiterTipUSD)}</strong></span>
              <span class="bill-total-final"><b>${tText("totalWithService", "Total with service")}</b><strong>${formatPrice(finalTotalUSD)}</strong></span>
            </div>
          `;
        } else {
          orderSummaryTotal.textContent = `${totalLabel}: ${formatPrice(totalUSD)}`;
        }
      }

      setSummaryButtonHidden(confirmOrderBtn, !(mode === "cart" && order.length));
      if (summaryOkBtn) summaryOkBtn.style.display = "block";
      
      const billActions = document.querySelector(".summary-bill-actions");
      const canSettleBill = mode === "bill" && list.length;
      if (billActions) billActions.style.display = canSettleBill ? "flex" : "none";
      if (summaryPayBtn) summaryPayBtn.style.display = canSettleBill ? "block" : "none";

      orderSummaryOverlay.classList.add("open");
    }

    function closeOrderSummary() {
      orderSummaryOverlay.classList.remove("open");
      orderSummaryOverlay.classList.remove("bill-mode");
      orderSummaryOverlay.classList.remove("cart-mode");
    }

    function setSummaryButtonHidden(button, hidden) {
      if (!button) return;
      button.hidden = hidden;
      if (hidden) {
        button.style.setProperty("display", "none", "important");
      } else {
        button.style.removeProperty("display");
      }
    }

    function clearOrder() {
      if (!order.length) return;
      order = [];
      clearPersistedOrder();
      updateOrderBar();
      closeOrderSummary();
    }

    async function confirmOrder() {
      const lang = getAppLang();
      if (!guardActiveTableSession()) return;
      if (orderSending) return;
      if (!order.length) {
        showAppModal({
          title: translateKey("myOrder", "My order", lang),
          text: translateKey("emptyOrder", "Your order is still empty.", lang),
          confirmText: translateKey("ok", "OK", lang)
        });
        return;
      }
      if (!validateOrderStockBeforeSend()) return;
      pulseElement(confirmOrderBtn, "premium-confirm-send", 700);
      const sentItems = order.map(item => ({ ...item, sentAt: new Date().toISOString() }));
      const totalUSD = getItemsTotalUSD(sentItems);
      orderSending = true;
      if (confirmOrderBtn) confirmOrderBtn.disabled = true;
      try {
        const response = await sendClientOrder({
          tableNumber: getCurrentTableNumber(),
          language: lang,
          customer: getCustomer(),
          items: sentItems,
          totalUSD,
          currencySnapshot: createOrderCurrencySnapshot(totalUSD)
        });
        if (!response || response.ok === false) {
          const stockError = response?.availableQty !== undefined
            ? Number(response.availableQty)
            : 0;
          const stockItem = response?.itemId
            ? menuItems.find(item => String(item.id) === String(response.itemId))
            : null;
          showStockWarning(stockItem, stockError);
          return;
        }
        await refreshServerTableBill(currentTableSession);
        await renderWhenLanguageReady();
        confirmedOrder.push(...sentItems);
        order = [];
        clearPersistedOrder();
        updateOrderBar();
        pulseSelector(".bill-chip", "premium-bill-confirm", 900);
        closeOrderSummary();
        showAppModal({
          title: translateKey("confirm", "Confirm", lang),
          text: translateKey("confirmOrder", "Order sent to the kitchen.", lang),
          confirmText: translateKey("ok", "OK", lang)
        });
      } finally {
        orderSending = false;
        if (confirmOrderBtn) confirmOrderBtn.disabled = false;
      }
    }



    function getCustomer() {
      return getStoredJson("saborarteCustomer", null);
    }

    function saveCustomer(customer) {
      setStoredJson("saborarteCustomer", customer);
    }

    function normalizePhone(value = "") {
      return String(value || "").replace(/\D/g, "");
    }

    function getCustomerRegistry() {
      return getStoredJson("saborarteCustomers", {});
    }

    function saveCustomerRegistry(registry) {
      setStoredJson("saborarteCustomers", registry || {});
    }

    function getRegisteredCustomer(phone) {
      const normalized = normalizePhone(phone);
      if (!normalized) return null;
      return getCustomerRegistry()[normalized] || null;
    }

    function upsertRegisteredCustomer(customer, previousPhone = "") {
      if (!customer?.phone) return;
      const registry = getCustomerRegistry();
      const normalized = normalizePhone(customer.phone);
      const previous = normalizePhone(previousPhone);
      if (previous && previous !== normalized) delete registry[previous];
      registry[normalized] = { ...customer, phone: customer.phone };
      saveCustomerRegistry(registry);
    }

    function syncCustomerWithServer(customer = getCustomer()) {
      if (!customer?.phone) return;
      syncClientCustomer({
        name: customer.name || "",
        phone: customer.phone,
        whatsapp: customer.phone,
        password: customer.password || "",
        stamps: customer.stamps || 0,
        loyaltyCards: customer.loyaltyCards || [],
        createdAt: customer.createdAt,
        lastLoginAt: customer.lastLoginAt,
        restaurantId: currentTableSession?.restaurantId || "restaurant-demo",
        tableSessionToken: currentTableSession?.token || "",
        tableNumber: currentTableSession?.activeTableNumber || currentTableSession?.tableNumber || "",
        activeTableNumber: currentTableSession?.activeTableNumber || currentTableSession?.tableNumber || ""
      }).then(serverCustomer => {
        if (!serverCustomer || serverCustomer.active !== false) return;
        const current = getCustomer();
        if (!current?.phone || current.phone !== customer.phone) return;
        current.active = false;
        saveCustomer(current);
      }).catch(() => {});
    }

    function getRedeemedRewardTickets() {
      return getStoredJson("saborarteRedeemedRewardTickets", []);
    }

    function registerRedeemedRewardTicket(ticket) {
      const normalized = String(ticket || "").toUpperCase();
      if (!normalized) return;
      const tickets = getRedeemedRewardTickets();
      if (!tickets.includes(normalized)) {
        tickets.push(normalized);
        setStoredJson("saborarteRedeemedRewardTickets", tickets);
      }
    }

    function syncRedeemedRewardTickets(customer) {
      if (!customer?.loyaltyCards?.length) return;
      const tickets = getRedeemedRewardTickets();
      if (!tickets.length) return;
      customer.loyaltyCards.forEach(card => {
        if (card.status === "completed" && tickets.includes(String(card.rewardCode || "").toUpperCase())) {
          card.status = "redeemed";
          card.redeemedAt = card.redeemedAt || new Date().toISOString();
        }
      });
    }

    async function syncServerRedeemedRewardTickets(options = {}) {
      const customer = getCustomer();
      if (!customer?.loyaltyCards?.length) return false;
      const payload = await fetchRedeemedRewardTickets();
      const tickets = Array.isArray(payload?.tickets) ? payload.tickets : [];
      if (!tickets.length) return false;
      const before = JSON.stringify(customer.loyaltyCards.map(card => [card.rewardCode, card.status, card.redeemedAt]));
      tickets.forEach(registerRedeemedRewardTicket);
      syncRedeemedRewardTickets(customer);
      normalizeLoyaltyCards(customer, false);
      saveCustomer(customer);
      const after = JSON.stringify(customer.loyaltyCards.map(card => [card.rewardCode, card.status, card.redeemedAt]));
      const changed = before !== after;
      if (changed) {
        updateLoginChip();
        updateOrderBar();
        if (options.rerenderLoyalty && loginOverlay?.classList.contains("open") && loginOverlay?.dataset.step === "loyalty") {
          renderLogin("loyalty");
        }
      }
      return changed;
    }

    function generateRewardSequence() {
      const current = Math.max(0, getStoredNumber("saborarteRewardSequence", 0));
      const next = current + 1;
      setStoredString("saborarteRewardSequence", next);
      return next;
    }

    function createLoyaltyCard(sequence, stamps = 0, status = "active") {
      const now = new Date().toISOString();
      return {
        sequence,
        stamps: Math.max(0, Math.min(10, Math.floor(Number(stamps) || 0))),
        status,
        rewardCode: status === "completed" ? generateRewardCode() : "",
        createdAt: now,
        completedAt: status === "completed" ? now : "",
        redeemedAt: ""
      };
    }

    function normalizeLoyaltyCards(customer, persist = true) {
      if (!customer) return [];
      if (Array.isArray(customer.loyaltyCards) && customer.loyaltyCards.length) {
        customer.loyaltyCards = customer.loyaltyCards.map((card, index) => {
          const status = card.status || (Number(card.stamps) >= 10 ? "completed" : "active");
          return {
            sequence: Number(card.sequence) || index + 1,
            stamps: Math.max(0, Math.min(10, Math.floor(Number(card.stamps) || 0))),
            status,
            rewardCode: card.rewardCode || (status === "completed" ? generateRewardCode() : ""),
            createdAt: card.createdAt || new Date().toISOString(),
            completedAt: card.completedAt || (status === "completed" ? new Date().toISOString() : ""),
            redeemedAt: card.redeemedAt || ""
          };
        });
      } else {
        const legacyPending = Boolean(customer.rewardPending && customer.rewardCode);
        const legacyStamps = legacyPending ? 10 : Math.max(0, Math.floor(Number(customer.stamps) || 0));
        customer.loyaltyCards = [{
          sequence: 1,
          stamps: Math.min(10, legacyStamps),
          status: legacyPending ? "completed" : "active",
          rewardCode: legacyPending ? customer.rewardCode : "",
          createdAt: customer.createdAt || new Date().toISOString(),
          completedAt: legacyPending ? (customer.rewardCreatedAt || new Date().toISOString()) : "",
          redeemedAt: ""
        }];
      }
      syncRedeemedRewardTickets(customer);
      if (!customer.loyaltyCards.some(card => card.status === "active")) {
        const nextSequence = Math.max(0, ...customer.loyaltyCards.map(card => Number(card.sequence) || 0)) + 1;
        customer.loyaltyCards.push(createLoyaltyCard(nextSequence, 0, "active"));
      }
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      const pending = getCompletedLoyaltyCards(customer)[0];
      customer.rewardPending = Boolean(pending);
      customer.rewardCode = pending?.rewardCode || "";
      customer.rewardCreatedAt = pending?.completedAt || "";
      if (persist) saveCustomer(customer);
      return customer.loyaltyCards;
    }

    function getLoyaltyCards(customer = getCustomer()) {
      return normalizeLoyaltyCards(customer, true);
    }

    function getActiveLoyaltyCard(customer = getCustomer()) {
      const cards = customer?.loyaltyCards || [];
      return cards.find(card => card.status === "active") || cards[cards.length - 1] || null;
    }

    function getCompletedLoyaltyCards(customer = getCustomer()) {
      return (customer?.loyaltyCards || []).filter(card => card.status === "completed");
    }

    function getLoyaltyStamps() {
      const customer = getCustomer();
      getLoyaltyCards(customer);
      return Math.max(0, Number(getActiveLoyaltyCard(customer)?.stamps || 0));
    }

    function getVisibleLoyaltyStamps() {
      return Math.min(10, getLoyaltyStamps());
    }

    function setLoyaltyStamps(stamps) {
      const customer = getCustomer();
      if (!customer) return;
      getLoyaltyCards(customer);
      const active = getActiveLoyaltyCard(customer);
      if (active) active.stamps = Math.max(0, Math.min(10, Math.floor(Number(stamps) || 0)));
      customer.stamps = active?.stamps || 0;
      saveCustomer(customer);
    }

    function hasPendingReward() {
      const customer = getCustomer();
      getLoyaltyCards(customer);
      return getCompletedLoyaltyCards(customer).length > 0;
    }

    function generateRewardCode() {
      const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let code = "";
      for (let i = 0; i < 8; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)];
      const sequence = String(generateRewardSequence()).padStart(6, "0");
      return `SA-${sequence}-${code.slice(0,4)}-${code.slice(4)}`;
    }

    function ensurePendingRewardCode() {
      const customer = getCustomer();
      if (!customer) return "";
      getLoyaltyCards(customer);
      let card = getCompletedLoyaltyCards(customer)[0];
      if (!card) {
        card = getActiveLoyaltyCard(customer);
        if (!card) {
          card = createLoyaltyCard(1, 0, "active");
          customer.loyaltyCards.push(card);
        }
        card.stamps = 10;
        card.status = "completed";
        card.completedAt = card.completedAt || new Date().toISOString();
      }
      if (!card.rewardCode) card.rewardCode = generateRewardCode();
      customer.rewardPending = true;
      customer.rewardCode = card.rewardCode;
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      customer.rewardCreatedAt = card.completedAt;
      saveCustomer(customer);
      syncCustomerWithServer(customer);
      return card.rewardCode;
    }

    function clearPendingReward() {
      const customer = getCustomer();
      if (!customer) return;
      getLoyaltyCards(customer);
      const card = getCompletedLoyaltyCards(customer)[0];
      if (card) {
        card.status = "redeemed";
        card.redeemedAt = new Date().toISOString();
      }
      const nextCompleted = getCompletedLoyaltyCards(customer)[0];
      customer.rewardPending = Boolean(nextCompleted);
      customer.rewardCode = nextCompleted?.rewardCode || "";
      customer.rewardCreatedAt = nextCompleted?.completedAt || "";
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      saveCustomer(customer);
      syncCustomerWithServer(customer);
    }

    function applyLoyaltyStamps(earnedStamps) {
      const customer = getCustomer();
      let remaining = Math.max(0, Math.floor(Number(earnedStamps) || 0));
      if (!customer || customer.active === false || remaining <= 0) return { completedCards: [], activeStamps: getVisibleLoyaltyStamps() };
      getLoyaltyCards(customer);
      const completedCards = [];
      while (remaining > 0) {
        let active = getActiveLoyaltyCard(customer);
        if (!active || active.status !== "active") {
          const nextSequence = Math.max(0, ...customer.loyaltyCards.map(card => Number(card.sequence) || 0)) + 1;
          active = createLoyaltyCard(nextSequence, 0, "active");
          customer.loyaltyCards.push(active);
        }
        const space = 10 - active.stamps;
        const add = Math.min(space, remaining);
        active.stamps += add;
        remaining -= add;
        if (active.stamps >= 10) {
          active.stamps = 10;
          active.status = "completed";
          active.rewardCode = active.rewardCode || generateRewardCode();
          active.completedAt = active.completedAt || new Date().toISOString();
          completedCards.push(active);
          const nextSequence = Math.max(0, ...customer.loyaltyCards.map(card => Number(card.sequence) || 0)) + 1;
          customer.loyaltyCards.push(createLoyaltyCard(nextSequence, 0, "active"));
        }
      }
      const pending = getCompletedLoyaltyCards(customer)[0];
      customer.rewardPending = Boolean(pending);
      customer.rewardCode = pending?.rewardCode || "";
      customer.rewardCreatedAt = pending?.completedAt || "";
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      saveCustomer(customer);
      syncCustomerWithServer(customer);
      return { completedCards, activeStamps: customer.stamps };
    }

    function applyPaidBillLoyaltyReward(totalUSD, closureKey = "") {
      const customer = getCustomer();
      const normalizedKey = String(closureKey || "").trim();
      const rewardedClosures = getStoredJson(CLIENT_REWARDED_CLOSURES_KEY, []);
      if (normalizedKey && rewardedClosures.includes(normalizedKey)) return [];
      const earnedStamps = customer ? Math.floor(Number(totalUSD || 0) / LOYALTY_VALUE_PER_STAMP_USD) : 0;
      const completedCards = earnedStamps > 0 ? applyLoyaltyStamps(earnedStamps).completedCards : [];
      if (normalizedKey) {
        rewardedClosures.push(normalizedKey);
        setStoredJson(CLIENT_REWARDED_CLOSURES_KEY, rewardedClosures.slice(-80));
      }
      if (completedCards.length) updateLoginChip();
      return completedCards;
    }


    function updateLoginChip() {
      const lang = getAppLang();
      const t = getTranslator(lang);
      const customer = getCustomer();
      if (customer) {
        loginBtn.classList.add("connected");
        const label = customer.phone ? customer.phone.replace(/\D/g, "").slice(-4) : t.myAccount;
        loginBtn.innerHTML = `<span>👤</span>`;
        loginBtn.setAttribute("aria-label", `${t.userAccess}${label ? " " + label : ""}`);
      } else {
        loginBtn.classList.remove("connected");
        loginBtn.innerHTML = `<span>👤</span>`;
        loginBtn.setAttribute("aria-label", t.login);
      }
      bottomRewardsBtn?.classList.toggle('has-reward', hasPendingReward());
    }

    function logoutCustomer() {
      localStorage.removeItem("saborarteCustomer");
      updateLoginChip();
      renderLogin("welcome");
    }

    function openLogin(step = "welcome") {
      suppressNoTableWarning(900);
      loginOverlay.classList.add("open");
      renderLogin(step);
    }

    function closeLogin() {
      suppressNoTableWarning(900);
      loginOverlay.classList.remove("open");
    }

    function closeOrBackLogin() {
      const step = loginOverlay?.dataset?.step || "";
      if (["clientPhone", "clientRecoverPhone", "clientRecoverCode"].includes(step)) {
        renderLogin("clientLogin");
        return;
      }
      if (step === "clientUpdate") {
        renderLogin("welcome");
        return;
      }
      closeLogin();
    }

    function openAdminBackoffice() {
      suppressNoTableWarning(1500);
      window.location.assign(new URL("/admin.html", window.location.origin).href);
    }

    function renderLogin(step = "welcome") {
      const lang = getAppLang();
      const t = getTranslator(lang);
      const customer = getCustomer();
      const isFirstVisitStep = step === "firstVisit";
      loginOverlay.dataset.step = isFirstVisitStep ? "welcome" : step;
      loginOverlay.classList.toggle("is-customer-account", Boolean(customer && (step === "welcome" || isFirstVisitStep)));
      loginTitle.textContent = t.loginTitle;
      loginSubtitle.textContent = t.loginSubtitle;

      if (step === "welcome" || isFirstVisitStep) {
        if (customer) {
          loginTitle.textContent = t.myAccount;
          loginSubtitle.textContent = `${t.loggedStatus} • ${customer.phone || ''}`;
          loginContent.innerHTML = `
            <div class="login-options login-account-options">
              <button class="login-option account-option active" type="button" onclick="renderLogin('loyalty')">
                <span class="login-option-icon outline-star-icon">☆</span><div>${t.accessLoyalty}</div>
              </button>
              <button class="login-option account-option" type="button" onclick="openAdminBackoffice()">
                <span class="login-option-icon account-admin-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.7 4.1 10.2 2h3.6l.5 2.1 1.25.52 1.85-1.12 2.55 2.55-1.12 1.85.52 1.25 2.1.5v3.6l-2.1.5-.52 1.25 1.12 1.85-2.55 2.55-1.85-1.12-1.25.52-.5 2.1h-3.6l-.5-2.1-1.25-.52-1.85 1.12-2.55-2.55 1.12-1.85-.52-1.25-2.1-.5v-3.6l2.1-.5.52-1.25-1.12-1.85L6.6 3.5l1.85 1.12 1.25-.52Z" /><circle cx="12" cy="12" r="3.25" /></svg></span><div>${t.adminAccess}</div>
              </button>
              <button class="account-text-link-btn" type="button" onclick="renderLogin('clientUpdate')">${tText("updateRegistration", "Atualizar cadastro")}</button>
              <button class="account-logout-btn" type="button" onclick="logoutCustomer()">${t.logout}</button>
            </div>
          `;
          return;
        }
        loginTitle.textContent = t.loginTitle;
        loginSubtitle.textContent = t.loginSubtitle;
        loginContent.innerHTML = `
          <div class="login-welcome-eyebrow">${t.welcomeLabel}</div>
          <div class="loyalty-card login-welcome-card">
            <span class="loyalty-crown">♕</span>
            <strong>${t.loyaltyTitle}</strong>
            <small>${t.rewardText}</small>
            ${renderStamps(0)}
          </div>
          <div class="login-continue-label">${t.selectAccessType}</div>
          <div class="login-options">
            <button class="login-option" type="button" onclick="renderLogin('clientLogin')">
              <span class="login-option-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></svg></span><div>${tText("clientSignupTitle", "Cadastre-se")}</div><small>${tText("clientSignupDesc", "Cadastre-se e tenha direito a benefícios.")}</small><b>${tText("signupButton", "Cadastrar")}</b>
            </button>
            <button class="login-option" type="button" onclick="openAdminBackoffice()">
              <span class="login-option-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><path d="M12 14.5v2" /></svg></span><div>${t.adminAccess}</div><small>${tText("adminAccessDesc", "Acesso exclusivo para gestão do sistema.")}</small><b>${t.accessButton}</b>
            </button>
          </div>
        `;
        return;
      }

      if (step === "clientLogin") {
        loginTitle.textContent = tText("clientLoginTitle", "Entrar como cliente");
        loginSubtitle.textContent = "";
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.phoneLogin}</label>
            <input id="clientLoginPhoneInput" type="tel" placeholder="+55 12 99999-9999" autocomplete="username tel">
          </div>
          <div class="login-field">
            <label>${t.password}</label>
            <input id="clientLoginPasswordInput" type="password" placeholder="••••••" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="text">
          </div>
          <div class="client-login-actions">
            <button class="login-primary" type="button" onclick="finishClientAccountLogin()">${tText("clientEnterButton", "Entrar")}</button>
            <button class="forgot-password-btn" type="button" onclick="renderLogin('clientPhone')">${tText("clientSignupTitle", "Cadastre-se")}</button>
            <button class="forgot-password-btn" type="button" onclick="renderLogin('clientRecoverPhone')">${t.forgotPassword}</button>
          </div>
        `;
        return;
      }

      if (step === "clientPhone") {
        loginTitle.textContent = t.clientRegister;
        loginSubtitle.textContent = t.loyaltySubtitle;
        const customer = getCustomer();
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.fullName}</label>
            <input id="clientNameInput" type="text" value="${escapeHtml(customer?.name || "")}" autocomplete="name">
          </div>
          <div class="login-field">
            <label>${t.phoneLogin}</label>
            <input id="clientPhoneInput" type="tel" value="${escapeHtml(customer?.phone || "")}" placeholder="+55 12 99999-9999" autocomplete="username tel">
          </div>
          <div class="login-field">
            <label>${t.password}</label>
            <input id="clientPasswordInput" type="password" placeholder="••••••" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="text">
          </div>
          <div class="login-field">
            <label>${t.confirmPassword}</label>
            <input id="clientPasswordConfirmInput" type="password" placeholder="••••••" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="text">
          </div>
          <p id="clientSignupError" class="login-inline-error" role="alert" aria-live="polite" hidden></p>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('clientLogin')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="finishClientLogin()">${tText("clientSignupTitle", "Cadastre-se")}</button>
          </div>
          <i class="login-gold-divider" aria-hidden="true"></i>
        `;
        return;
      }

      if (step === "clientUpdate") {
        const customer = getCustomer() || {};
        loginTitle.textContent = tText("updateRegistration", "Atualizar cadastro");
        loginSubtitle.textContent = customer.name || customer.phone || "";
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.fullName}</label>
            <input id="clientUpdateNameInput" type="text" value="${escapeHtml(customer.name || "")}" autocomplete="name" disabled>
          </div>
          <div class="login-field">
            <label>${t.phoneLogin}</label>
            <input id="clientUpdatePhoneInput" type="tel" value="${escapeHtml(customer.phone || "")}" placeholder="+55 12 99999-9999" autocomplete="username tel">
          </div>
          <div class="login-field">
            <label>${t.newPassword}</label>
            <input id="clientUpdatePasswordInput" type="password" placeholder="••••••" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="text">
          </div>
          <div class="login-field">
            <label>${t.confirmPassword}</label>
            <input id="clientUpdatePasswordConfirmInput" type="password" placeholder="••••••" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="text">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('welcome')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="finishClientProfileUpdate()">${tText("updateRegistration", "Atualizar cadastro")}</button>
          </div>
        `;
        return;
      }

      if (step === "clientPassword") {
        renderLogin("clientPhone");
        return;
      }

      if (step === "loyalty") {
        loginTitle.textContent = t.loggedAsClient;
        loginSubtitle.textContent = t.rewardText;
        if (getCustomer()?.active === false) {
          loginContent.innerHTML = `
            <div class="loyalty-card login-welcome-card">
              <strong>${translateKey("blocked", "Blocked", getAppLang())}</strong>
              <small>${translateKey("benefitsBlocked", "Your benefits are blocked for this restaurant.", getAppLang())}</small>
            </div>
            <button class="login-primary" type="button" onclick="closeLogin()">${t.ok}</button>
          `;
          return;
        }
        syncServerRedeemedRewardTickets({ rerenderLoyalty: true });
        loginContent.innerHTML = `
          ${renderLoyaltyStatus(t)}
          <button class="login-primary" type="button" onclick="closeLogin()">${t.ok}</button>
        `;
        hydrateRewardQrCodes();
        setTimeout(hydrateRewardQrCodes, 80);
        return;
      }

      if (step === "admin") {
        loginTitle.textContent = t.adminAccess;
        loginSubtitle.textContent = t.demoWhatsappHint;
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.adminWhatsapp}</label>
            <input id="adminWhatsappInput" type="tel" placeholder="+55 12 99999-9999" autocomplete="tel">
          </div>
          <div class="login-field">
            <label>${t.adminPassword}</label>
            <input id="adminPasswordInput" type="password" placeholder="••••••" autocomplete="current-password">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('welcome')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="finishAdminLogin()">${t.adminLoginButton}</button>
          </div>
          <button class="forgot-password-btn" type="button" onclick="renderLogin('recoverPhone')">${t.forgotPassword}</button>
        `;
        return;
      }

      if (step === "recoverPhone") {
        loginTitle.textContent = t.recoverTitle;
        loginSubtitle.textContent = t.recoverSubtitle;
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.adminWhatsapp}</label>
            <input id="recoverPhoneInput" type="tel" placeholder="+55 12 99999-9999" autocomplete="tel">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('admin')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="sendRecoveryCode()">${t.sendCode}</button>
          </div>
        `;
        return;
      }

      if (step === "clientRecoverPhone") {
        loginTitle.textContent = t.recoverTitle;
        loginSubtitle.textContent = tText("clientRecoverSubtitle", "Digite o telefone do cadastro para recuperar sua senha.");
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.phoneLogin}</label>
            <input id="clientRecoverPhoneInput" type="tel" placeholder="+55 12 99999-9999" autocomplete="username tel">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('clientLogin')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="sendClientRecoveryCode()">${t.sendCode}</button>
          </div>
        `;
        return;
      }

      if (step === "clientRecoverCode") {
        loginTitle.textContent = t.codeSent;
        loginSubtitle.textContent = t.codeSentText;
        const phone = sessionStorage.getItem("recoverClientPhone") || "";
        loginContent.innerHTML = `
          <div class="recovery-code-box">${phone}</div>
          <div class="login-field">
            <label>${t.recoveryCode}</label>
            <input id="clientRecoverCodeInput" inputmode="numeric" placeholder="123456">
          </div>
          <div class="login-field">
            <label>${t.newPassword}</label>
            <input id="clientRecoverNewPasswordInput" type="password" placeholder="••••••" autocomplete="new-password">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('clientLogin')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="finishClientPasswordRecovery()">${t.confirmRecovery}</button>
          </div>
        `;
        return;
      }

      if (step === "recoverCode") {
        loginTitle.textContent = t.codeSent;
        loginSubtitle.textContent = t.codeSentText;
        const phone = sessionStorage.getItem("recoverAdminPhone") || "";
        loginContent.innerHTML = `
          <div class="recovery-code-box">${phone}</div>
          <div class="login-field">
            <label>${t.recoveryCode}</label>
            <input id="recoverCodeInput" inputmode="numeric" placeholder="123456">
          </div>
          <div class="login-field">
            <label>${t.newPassword}</label>
            <input id="recoverNewPasswordInput" type="password" placeholder="••••••">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('admin')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="finishPasswordRecovery()">${t.confirmRecovery}</button>
          </div>
        `;
        return;
      }

      if (step === "backoffice") {
        loginTitle.textContent = t.backOfficeTitle;
        loginSubtitle.textContent = t.backOfficeSoon;
        loginContent.innerHTML = `
          <div class="login-mini-list">
            <div>📋 ${tText("menuMediaFeature", "Menu, categories, dishes, photos and videos")}</div>
            <div>🧾 ${t.backOfficeOrdersFeature}</div>
            <div>📦 ${tText("stockFeature", "Stock, entries and exits")}</div>
            <div>💰 ${tText("revenueFeature", "Daily revenue and reports")}</div>
            <div>⭐ ${tText("loyaltyFeature", "Loyalty program and rewards")}</div>
          </div>
          <div class="login-mini-list">
            <div>${t.rewardQrInstruction}</div>
            <div>${tText("adminQrRedemptionNote", "Reward redemption happens only by scanning the customer's QR Code.")}</div>
          </div>
          <button class="login-secondary full-row" type="button" onclick="closeLogin()">${t.ok}</button>
        `;
      }
    }

    function showLoginLocalAlert(message) {
      const panel = loginOverlay?.querySelector(".login-panel");
      if (!panel) return;
      panel.querySelector(".login-local-alert")?.remove();
      const alert = document.createElement("div");
      alert.className = "login-local-alert";
      alert.setAttribute("role", "alertdialog");
      alert.setAttribute("aria-live", "assertive");
      alert.innerHTML = `
        <div class="login-local-alert-box">
          <strong>${escapeHtml(message)}</strong>
        </div>
      `;
      const close = () => alert.remove();
      alert.addEventListener("click", event => {
        if (event.target === alert) close();
      });
      panel.appendChild(alert);
      requestAnimationFrame(() => alert.classList.add("show"));
      window.setTimeout(close, 2600);
    }

    function renderStamps(activeCount) {
      const visible = Math.max(0, Math.min(10, Number(activeCount) || 0));
      const cloverIcon = '<svg class="stamp-clover" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="8.2" cy="8.1" rx="3.2" ry="4.4" transform="rotate(-42 8.2 8.1)"></ellipse><ellipse cx="15.8" cy="8.1" rx="3.2" ry="4.4" transform="rotate(42 15.8 8.1)"></ellipse><ellipse cx="8.5" cy="14.3" rx="3.2" ry="4.4" transform="rotate(42 8.5 14.3)"></ellipse><ellipse cx="15.5" cy="14.3" rx="3.2" ry="4.4" transform="rotate(-42 15.5 14.3)"></ellipse><path d="M12 15.5c.2 2.1-.8 3.9-2.8 5.4"></path></svg>';
      return `<div class="stamp-grid">${Array.from({ length: 10 }, (_, i) => `<div class="stamp ${i < visible ? 'active' : ''}">${i < visible ? cloverIcon : i + 1}</div>`).join("")}</div>`;
    }

    function renderLoyaltyStatus(t) {
      const customer = getCustomer();
      const cards = getLoyaltyCards(customer).filter(card => card.status !== "redeemed");
      const completedCount = cards.filter(card => card.status === "completed").length;
      const html = `
        <div class="loyalty-cards-stack">
          ${completedCount ? `<div class="loyalty-stack-title">${t.rewardCompletedCards}: ${completedCount}</div>` : ""}
          ${cards.map(card => {
            const isComplete = card.status === "completed";
            const isRedeemed = card.status === "redeemed";
            const stamps = isComplete || isRedeemed ? 10 : Math.max(0, Math.min(10, Number(card.stamps) || 0));
            return `
              <div class="loyalty-card ${isComplete ? "loyalty-card-complete" : ""}">
                <strong>${t.rewardCardNumber} ${card.sequence}</strong>
                <small>${stamps} / 10 ${t.stamps}</small>
                ${renderStamps(stamps)}
                ${isComplete ? `
                  <div class="pending-reward-box">
                    <strong>🏆 ${t.pendingRewardNotice}</strong>
                    <div class="reward-qr-box" data-reward-code="${card.rewardCode}" data-reward-sequence="${Number(card.sequence)}"></div>
                    <span class="reward-qr-hint">${t.rewardQrInstruction || t.rewardPendingText}</span>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;
      return html;
    }

    function getRewardQrPayload(card) {
      return buildRewardQrPayload(card);
    }

    async function hydrateRewardQrCodes() {
      const boxes = Array.from(document.querySelectorAll(".reward-qr-box[data-reward-code]"));
      if (!boxes.length) return;
      boxes.forEach(async box => {
        if (box.dataset.ready === "1") return;
        const customer = getCustomer();
        getLoyaltyCards(customer);
        const card = customer?.loyaltyCards?.find(item => String(item.rewardCode) === box.dataset.rewardCode);
        if (!card) return;
        box.dataset.ready = "1";
        const canvas = document.createElement("canvas");
        box.textContent = "";
        box.appendChild(canvas);
        try {
          await renderRewardQrCanvas(canvas, getRewardQrPayload(card), {
            width: 136,
            margin: 1,
            color: { dark: "#1a1207", light: "#f5d991" }
          });
        } catch {
          box.textContent = "QR";
        }
      });
    }

    function redeemRewardByQr(ticket) {
      const customer = getCustomer();
      const normalizedTicket = String(ticket || "").toUpperCase();
      if (!normalizedTicket) return false;
      registerRedeemedRewardTicket(normalizedTicket);
      redeemRewardTicket(normalizedTicket);
      if (!customer) return true;
      getLoyaltyCards(customer);
      const card = customer.loyaltyCards.find(item => item.status === "completed" && String(item.rewardCode).toUpperCase() === normalizedTicket);
      if (card) {
        card.status = "redeemed";
        card.redeemedAt = new Date().toISOString();
      }
      const pending = getCompletedLoyaltyCards(customer)[0];
      customer.rewardPending = Boolean(pending);
      customer.rewardCode = pending?.rewardCode || "";
      customer.rewardCreatedAt = pending?.completedAt || "";
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      saveCustomer(customer);
      updateLoginChip();
      if (loginOverlay.classList.contains("open")) renderLogin("loyalty");
      return true;
    }

    function showScannedRewardFromUrl() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("rewardCode");
      if (!code) return;
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete("rewardCode");
      cleanUrl.searchParams.delete("rewardCard");
      cleanUrl.searchParams.delete("rewardRedeem");
      window.history.replaceState({}, "", cleanUrl.toString());
    }

    function goClientPassword() {
      const input = document.getElementById("clientPhoneInput");
      const phone = input?.value.trim();
      if (!phone) return input?.focus();
      sessionStorage.setItem("pendingClientPhone", phone);
      renderLogin("clientPassword");
      document.getElementById("clientPasswordInput")?.focus();
    }

    function finishClientAccountLogin() {
      const lang = getAppLang();
      const phoneInput = document.getElementById("clientLoginPhoneInput");
      const passwordInput = document.getElementById("clientLoginPasswordInput");
      const phone = phoneInput?.value.trim() || "";
      const password = passwordInput?.value.trim() || "";
      if (!phone) return phoneInput?.focus();
      if (!password) return passwordInput?.focus();
      const registered = getRegisteredCustomer(phone);
      if (!registered || String(registered.password || "") !== password) {
        showAppModal({
          title: translateKey("clientLoginTitle", "Entrar como cliente", lang),
          text: translateKey("clientLoginInvalid", "Telefone ou senha inválidos.", lang),
          confirmText: translateKey("ok", "OK", lang)
        });
        return;
      }
      const nextCustomer = { ...registered, lastLoginAt: new Date().toISOString() };
      normalizeLoyaltyCards(nextCustomer, false);
      saveCustomer(nextCustomer);
      upsertRegisteredCustomer(nextCustomer);
      syncCustomerWithServer(nextCustomer);
      updateLoginChip();
      renderLogin("loyalty");
    }

    function finishClientLogin() {
      const lang = getAppLang();
      const nameInput = document.getElementById("clientNameInput");
      const phoneInput = document.getElementById("clientPhoneInput");
      const password = document.getElementById("clientPasswordInput")?.value.trim();
      const passwordConfirm = document.getElementById("clientPasswordConfirmInput")?.value.trim();
      const name = nameInput?.value.trim();
      const phone = phoneInput?.value.trim() || sessionStorage.getItem("pendingClientPhone") || "";
      if (!name) return nameInput?.focus();
      if (!phone) return phoneInput?.focus();
      if (!password) return document.getElementById("clientPasswordInput")?.focus();
      if (passwordConfirm !== undefined && password !== passwordConfirm) {
        showLoginLocalAlert(translateKey("passwordMismatch", "As senhas não conferem.", lang));
        document.activeElement?.blur?.();
        return;
      }
      const existing = getCustomer();
      const nextCustomer = {
        name,
        phone,
        password,
        stamps: existing?.stamps || 0,
        rewardPending: existing?.rewardPending || false,
        rewardCode: existing?.rewardCode || "",
        rewardCreatedAt: existing?.rewardCreatedAt || "",
        loyaltyCards: existing?.loyaltyCards || null,
        createdAt: existing?.createdAt || new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      };
      normalizeLoyaltyCards(nextCustomer, false);
      saveCustomer(nextCustomer);
      upsertRegisteredCustomer(nextCustomer, existing?.phone);
      syncCustomerWithServer(nextCustomer);
      updateLoginChip();
      renderLogin("loyalty");
    }

    function finishClientProfileUpdate() {
      const lang = getAppLang();
      const customer = getCustomer();
      if (!customer) return renderLogin("clientLogin");
      const phoneInput = document.getElementById("clientUpdatePhoneInput");
      const password = document.getElementById("clientUpdatePasswordInput")?.value.trim();
      const passwordConfirm = document.getElementById("clientUpdatePasswordConfirmInput")?.value.trim();
      const phone = phoneInput?.value.trim() || "";
      if (!phone) return phoneInput?.focus();
      if (password || passwordConfirm) {
        if (!password || password !== passwordConfirm) {
          showLoginLocalAlert(translateKey("passwordMismatch", "As senhas não conferem.", lang));
          document.activeElement?.blur?.();
          return;
        }
      }
      const previousPhone = customer.phone;
      const nextCustomer = {
        ...customer,
        phone,
        password: password || customer.password || "",
        updatedAt: new Date().toISOString()
      };
      saveCustomer(nextCustomer);
      upsertRegisteredCustomer(nextCustomer, previousPhone);
      syncCustomerWithServer(nextCustomer);
      updateLoginChip();
      showAppModal({
        title: translateKey("updateRegistration", "Atualizar cadastro", lang),
        text: translateKey("clientProfileUpdated", "Cadastro atualizado.", lang),
        confirmText: translateKey("ok", "OK", lang),
        onConfirm: () => renderLogin("welcome")
      });
    }

    function finishAdminLogin() {
      const lang = getAppLang();
      const whatsapp = document.getElementById("adminWhatsappInput")?.value.trim();
      const password = document.getElementById("adminPasswordInput")?.value.trim();
      if (!whatsapp) return document.getElementById("adminWhatsappInput")?.focus();
      const savedPassword = localStorage.getItem("saborarteAdminPassword") || "admin123";
      if (password !== savedPassword) {
        showAppModal({ title: translateKey("adminAccess", translateKey("adminLogin", "Administrator", lang), lang), text: translateKey("invalidAdmin", "Invalid administrator password.", lang), confirmText: translateKey("ok", "OK", lang) });
        return;
      }
      openAdminBackoffice();
    }

    function sendRecoveryCode() {
      const input = document.getElementById("recoverPhoneInput");
      const phone = input?.value.trim();
      if (!phone) return input?.focus();
      sessionStorage.setItem("recoverAdminPhone", phone);
      sessionStorage.setItem("recoverAdminCode", "123456");
      renderLogin("recoverCode");
    }

    function sendClientRecoveryCode() {
      const input = document.getElementById("clientRecoverPhoneInput");
      const phone = input?.value.trim();
      if (!phone) return input?.focus();
      sessionStorage.setItem("recoverClientPhone", phone);
      sessionStorage.setItem("recoverClientCode", "123456");
      renderLogin("clientRecoverCode");
    }

    function finishClientPasswordRecovery() {
      const lang = getAppLang();
      const code = document.getElementById("clientRecoverCodeInput")?.value.trim();
      const newPassword = document.getElementById("clientRecoverNewPasswordInput")?.value.trim();
      const phone = sessionStorage.getItem("recoverClientPhone") || "";
      if (code !== (sessionStorage.getItem("recoverClientCode") || "123456")) return document.getElementById("clientRecoverCodeInput")?.focus();
      if (!newPassword) return document.getElementById("clientRecoverNewPasswordInput")?.focus();
      const registered = getRegisteredCustomer(phone);
      if (!registered) {
        showAppModal({
          title: translateKey("recoverTitle", "Recuperar senha", lang),
          text: translateKey("clientLoginInvalid", "Telefone ou senha inválidos.", lang),
          confirmText: translateKey("ok", "OK", lang)
        });
        return;
      }
      const nextCustomer = { ...registered, password: newPassword, updatedAt: new Date().toISOString() };
      upsertRegisteredCustomer(nextCustomer);
      const current = getCustomer();
      if (normalizePhone(current?.phone) === normalizePhone(phone)) {
        saveCustomer(nextCustomer);
        syncCustomerWithServer(nextCustomer);
        updateLoginChip();
      }
      showAppModal({
        title: translateKey("passwordRecovered", "Password recovered", lang),
        text: translateKey("passwordRecoveredText", "Password updated successfully. Please log in again.", lang),
        confirmText: translateKey("ok", "OK", lang),
        onConfirm: () => renderLogin("clientLogin")
      });
    }

    function finishPasswordRecovery() {
      const lang = getAppLang();
      const code = document.getElementById("recoverCodeInput")?.value.trim();
      const newPassword = document.getElementById("recoverNewPasswordInput")?.value.trim();
      if (code !== (sessionStorage.getItem("recoverAdminCode") || "123456")) return document.getElementById("recoverCodeInput")?.focus();
      if (!newPassword) return document.getElementById("recoverNewPasswordInput")?.focus();
      localStorage.setItem("saborarteAdminPassword", newPassword);
      showAppModal({
        title: translateKey("passwordRecovered", "Password recovered", lang),
        text: translateKey("passwordRecoveredText", "Password updated successfully. Please log in again.", lang),
        confirmText: translateKey("ok", "OK", lang),
        onConfirm: () => renderLogin("admin")
      });
    }

    function launchConfetti() {
      if (!rewardOverlay) return;
      rewardOverlay.querySelectorAll(".confetti-piece").forEach(piece => piece.remove());
      const colors = ["#f3cc7c", "#c4933f", "#fff2b9", "#ffffff", "#d7a84e", "#ffd76a"];
      for (let i = 0; i < 74; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colors[i % colors.length];
        piece.style.animationDuration = `${2.4 + Math.random() * 2.4}s`;
        piece.style.animationDelay = `${Math.random() * .42}s`;
        piece.style.setProperty("--confetti-drift", `${-120 + Math.random() * 240}px`);
        piece.style.transform = `rotate(${Math.random() * 180}deg)`;
        rewardOverlay.appendChild(piece);
      }
      for (let i = 0; i < 34; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece confetti-burst";
        piece.style.left = "50%";
        piece.style.top = "48%";
        piece.style.background = colors[i % colors.length];
        piece.style.animationDelay = `${Math.random() * .16}s`;
        piece.style.setProperty("--burst-x", `${-170 + Math.random() * 340}px`);
        piece.style.setProperty("--burst-y", `${-210 + Math.random() * 170}px`);
        piece.style.setProperty("--burst-rotate", `${180 + Math.random() * 540}deg`);
        rewardOverlay.appendChild(piece);
      }
    }

    function showRewardModal() {
      const lang = getAppLang();
      const t = getTranslator(lang);
      ensurePendingRewardCode();
      rewardTitle.textContent = t.rewardTitleWin;
      rewardText.textContent = t.rewardWinText;
      rewardCodeBox.textContent = "";
      if (rewardCloseBtn) rewardCloseBtn.textContent = t.rewardClose;
      rewardRedeemBtn.textContent = t.myRewards || t.rewardRedeem;
      launchConfetti();
      suppressNoTableWarning(900);
      rewardOverlay.classList.add("open");
      updateLoginChip();
    }

    function closeRewardModal() {
      suppressNoTableWarning(900);
      rewardOverlay.classList.remove("open");
      rewardOverlay.querySelectorAll(".confetti-piece").forEach(piece => piece.remove());
      updateLoginChip();
      if (loginOverlay.classList.contains("open")) renderLogin("loyalty");
    }

    async function handlePayBill() {
      const lang = getAppLang();
      if (!guardActiveTableSession()) return;
      const table = await refreshServerTableBill(currentTableSession);
      if (table?.hasOrderAlert || table?.pendingOrderAlert) {
        showAppModal({
          title: translateKey("myBill", "My bill", lang),
          text: translateKey("orderPreparingBillBlocked", "Your order is still being prepared. Please call the waiter to close the bill.", lang),
          confirmText: translateKey("callWaiter", "Call waiter", lang),
          onConfirm: notifyWaiterAndShowModal
        });
        return;
      }
      const totalUSD = getConfirmedTotalUSD();
      if (!getBillItems().length || totalUSD <= 0) {
        showAppModal({
          title: translateKey("myBill", "My bill", lang),
          text: translateKey("emptyBill", "There are no orders sent to the kitchen yet.", lang),
          confirmText: translateKey("ok", "OK", lang)
        });
        return;
      }
      openOrderSummary("bill");
    }

    function requestBillWithWaiter() {
      closeOrderSummary();
      const lang = getAppLang();
      if (!guardActiveTableSession()) return;
      const totalUSD = getConfirmedTotalUSD();
      if (!getBillItems().length || totalUSD <= 0) {
        showAppModal({
          title: translateKey("myBill", "My bill", lang),
          text: translateKey("emptyBill", "There are no orders sent to the kitchen yet.", lang),
          confirmText: translateKey("ok", "OK", lang)
        });
        return;
      }
      sendBillRequest({
        tableNumber: getCurrentTableNumber(),
        totalUSD,
        currencySnapshot: createOrderCurrencySnapshot(totalUSD),
        language: lang
      });
      showAppModal({
        title: translateKey("requestBill", "Solicitar conta", lang),
        text: translateKey("billRequestedWaiter", "Sua conta foi solicitada ao garçom.", lang),
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function notifyWaiterAndShowModal() {
      const lang = getAppLang();
      if (!guardActiveTableSession()) return;
      const totalUSD = getConfirmedTotalUSD();
      sendWaiterCall({
        tableNumber: getCurrentTableNumber(),
        language: lang,
        totalUSD,
        currencySnapshot: createOrderCurrencySnapshot(totalUSD)
      });
      showAppModal({
        title: translateKey("callWaiter", "Call waiter", lang),
        text: translateKey("waiterCalled", "Waiter called.", lang),
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    async function continueToPayment() {
      closeOrderSummary();
      const lang = getAppLang();
      const t = getTranslator(lang);
      if (!guardActiveTableSession()) return;
      const totalUSD = getConfirmedTotalUSD();
      if (!getBillItems().length || totalUSD <= 0) {
        showAppModal({
          title: translateKey("myBill", "My bill", lang),
          text: translateKey("emptyBill", "There are no orders sent to the kitchen yet.", lang),
          confirmText: translateKey("ok", "OK", lang)
        });
        return;
      }
      const completedCards = applyPaidBillLoyaltyReward(totalUSD, currentTableSession?.token ? `client:${currentTableSession.token}` : "");

      if (totalUSD > 0) {
        confirmedOrder = [];
        serverTableBill = { totalUSD: 0, items: [] };
        await closeTableSessionOnApi(currentTableSession, { paid: true });
        clearPersistedOrder(currentTableSession);
        try {
          localStorage.removeItem(CLIENT_TABLE_SESSION_KEY);
        } catch {}
        currentTableSession = null;
        updateOrderBar();
        updateTableNumberDisplay();
      }

      if (completedCards.length) {
        showRewardModal();
        return;
      }

      showAppModal({
        title: t.payBill,
        text: earnedStamps > 0
          ? `${t.paymentRedirect} +${earnedStamps} ${t.stamps}. ${t.loyaltyTitle}: ${getVisibleLoyaltyStamps()}/10.`
          : t.paymentRedirect,
        confirmText: t.ok
      });
    }

    const translatorState = {
      recognition: null,
      active: false,
      text: "",
      side: null,
      error: false,
      holding: false,
      permission: "unknown",
      permissionPromise: null,
      lastToggleAt: 0
    };

    function getSpeechRecognitionConstructor() {
      return window.SpeechRecognition || window.webkitSpeechRecognition || null;
    }

    function setTranslatorStatus(key, fallback, extraText = "") {
      if (!translatorStatus) return;
      const lang = getAppLang();
      const text = translateKey(key, fallback, lang);
      translatorStatus.textContent = extraText ? `${text}: ${extraText}` : text;
    }

    function stopTranslatorRecognition() {
      translatorState.holding = false;
      if (!translatorState.recognition) return;
      try {
        translatorState.recognition.stop();
      } catch {}
    }

    async function ensureTranslatorMicrophonePermission() {
      if (translatorState.permission === "granted") return true;
      if (translatorState.permissionPromise) return translatorState.permissionPromise;
      if (!window.isSecureContext) {
        translatorState.permission = "denied";
        setTranslatorStatus(
          "translatorSecureContextError",
          "The browser blocked the microphone because this access is not secure. Open with HTTPS or localhost to enable permission."
        );
        return false;
      }
      if (!navigator.mediaDevices?.getUserMedia) {
        translatorState.permission = "denied";
        return false;
      }
      setTranslatorStatus("translatorPermissionPrompt", "Allow microphone access to use the translator.");
      translatorState.permissionPromise = navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          stream.getTracks().forEach(track => track.stop());
          translatorState.permission = "granted";
          return true;
        })
        .catch(() => {
          translatorState.permission = "denied";
          return false;
        })
        .finally(() => {
          translatorState.permissionPromise = null;
        });
      try {
        return await translatorState.permissionPromise;
      } catch {
        return false;
      }
    }

    function closeTranslatorPopover() {
      translatorPopover?.classList.remove("open");
      bottomTranslatorBtn?.classList.remove("is-active");
      stopTranslatorRecognition();
    }

    async function toggleTranslatorPopover() {
      if (!translatorPopover || !bottomTranslatorBtn) return;
      const now = Date.now();
      if (now - translatorState.lastToggleAt < 280) return;
      translatorState.lastToggleAt = now;
      const isOpen = translatorPopover.classList.toggle("open");
      bottomTranslatorBtn.classList.toggle("is-active", isOpen);
      if (isOpen) {
        setTranslatorStatus(
          !window.isSecureContext ? "translatorSecureContextError" : "translatorHoldHint",
          !window.isSecureContext
            ? "The browser blocked the microphone because this access is not secure. Open with HTTPS or localhost to enable permission."
            : "Press and hold to speak."
        );
      } else {
        stopTranslatorRecognition();
      }
    }

    async function startTranslatorRecognition(side) {
      if (!translatorPopover?.classList.contains("open")) return;
      if (translatorState.holding || translatorState.active) return;
      const Recognition = getSpeechRecognitionConstructor();
      if (!Recognition) {
        setTranslatorStatus("translatorUnsupported", "Voice recognition is not available in this browser. Try Chrome on Android.");
        return;
      }
      stopTranslatorRecognition();
      translatorState.holding = true;
      setTranslatorStatus("translatorListening", "Listening...");
      const microphoneAllowed = await ensureTranslatorMicrophonePermission();
      if (!translatorState.holding) return;
      if (!microphoneAllowed) {
        translatorState.active = false;
        translatorState.error = true;
        setTranslatorStatus(
          !window.isSecureContext ? "translatorSecureContextError" : "translatorMicError",
          !window.isSecureContext
            ? "The browser blocked the microphone because this access is not secure. Open with HTTPS or localhost to enable permission."
            : "The microphone could not be activated. Check permission and try again."
        );
        return;
      }
      const recognition = new Recognition();
      translatorState.recognition = recognition;
      translatorState.active = true;
      translatorState.text = "";
      translatorState.side = side;
      translatorState.error = false;
      recognition.lang = getSpeechLocale();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.onresult = event => {
        const transcript = Array.from(event.results)
          .map(result => result[0]?.transcript || "")
          .join(" ")
          .trim();
        translatorState.text = transcript;
        if (transcript) setTranslatorStatus("translatorSimulated", "Simulated translation", transcript);
      };
      recognition.onerror = () => {
        translatorState.active = false;
        translatorState.error = true;
        setTranslatorStatus("translatorMicError", "The microphone could not be activated. Check permission and try again.");
      };
      recognition.onend = () => {
        const spoken = translatorState.text.trim();
        translatorState.active = false;
        translatorState.recognition = null;
        if (translatorState.error) return;
        if (spoken) {
          setTranslatorStatus("translatorSimulated", "Simulated translation", spoken);
        } else {
          setTranslatorStatus("translatorNoSpeech", "I could not understand the audio. Please try again.");
        }
      };
      try {
        recognition.start();
        setTranslatorStatus("translatorListening", "Listening...");
      } catch {
        translatorState.active = false;
        translatorState.recognition = null;
        translatorState.error = true;
        setTranslatorStatus("translatorMicError", "The microphone could not be activated. Check permission and try again.");
      }
    }

    function bindTranslatorHoldButton(button, side) {
      if (!button) return;
      let pressed = false;
      const start = event => {
        event.preventDefault();
        if (pressed) return;
        pressed = true;
        button.classList.add("is-listening");
        startTranslatorRecognition(side);
      };
      const stop = event => {
        event.preventDefault();
        if (!pressed) return;
        pressed = false;
        button.classList.remove("is-listening");
        stopTranslatorRecognition();
      };
      if (window.PointerEvent) {
        button.addEventListener("pointerdown", start);
        button.addEventListener("pointerup", stop);
        button.addEventListener("pointercancel", stop);
        button.addEventListener("lostpointercapture", stop);
      } else {
        button.addEventListener("touchstart", start, { passive: false });
        button.addEventListener("touchend", stop, { passive: false });
        button.addEventListener("touchcancel", stop, { passive: false });
        button.addEventListener("mousedown", start);
        button.addEventListener("mouseup", stop);
        button.addEventListener("mouseleave", stop);
      }
    }

    let renderLanguageReadyToken = 0;
    let menuSyncSignature = "";

    function getMenuSyncSignature() {
      return JSON.stringify({
        categories: adminMenuCategories.map(category => ({
          id: category.id,
          active: category.active !== false,
          name: category.name,
          color: category.color
        })),
        items: menuItems.map(item => ({
          id: item.id,
          category: item.category,
          quantity: item.quantity ?? null,
          available: item.available !== false,
          priceUSD: item.priceUSD
        }))
      });
    }

    async function renderWhenLanguageReady() {
      const token = ++renderLanguageReadyToken;
      const lang = getAppLang();
      await withTimeout(syncMenuFromApi(), 900);
      await withTimeout(ensureUiLanguageAssets(lang), 500);
      if (token !== renderLanguageReadyToken || getAppLang() !== lang) return;
      menuSyncSignature = getMenuSyncSignature();
      hideLanguageLoading();
      render();
      document.documentElement.classList.remove("client-app-booting");
      if (!isMenuLanguageReady(lang)) {
        ensureMenuLanguageAssets(lang)
          .then(() => {
            if (token !== renderLanguageReadyToken || getAppLang() !== lang) return;
            renderCategoryBar();
            renderMenu();
            setupCarouselAutoplay();
            setupAudioFollowSwipe();
            updateOrderBar();
          })
          .catch(() => {});
      }
    }

    async function refreshMenuCatalogFromApi() {
      const previousSignature = menuSyncSignature || getMenuSyncSignature();
      const updated = await syncMenuFromApi();
      if (!updated) return;
      const nextSignature = getMenuSyncSignature();
      if (nextSignature === previousSignature) return;
      menuSyncSignature = nextSignature;
      const lang = getAppLang();
      if (!isMenuLanguageReady(lang)) {
        ensureMenuLanguageAssets(lang)
          .then(() => {
            if (getAppLang() !== lang) return;
            renderCategoryBar();
            renderMenu();
            setupCarouselAutoplay();
            setupAudioFollowSwipe();
            updateOrderBar();
          })
          .catch(() => {});
      }
      renderCategoryBar();
      renderMenu();
      setupCarouselAutoplay();
      setupAudioFollowSwipe();
      updateOrderBar();
      if (orderSummaryOverlay.classList.contains("open")) {
        if (hasActiveTableSession()) openOrderSummary(summaryMode);
        else closeOrderSummary();
      }
    }

    function render() {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (typeof stopMenuVoiceAssistant === 'function') stopMenuVoiceAssistant();
      if (typeof resetAudioButtons === 'function') resetAudioButtons();
      const lang = getAppLang();
      renderCountries();
      renderCategoryBar();
      translateStaticTexts();
      renderMenu();
      setupCarouselAutoplay();
      setupAudioFollowSwipe();
      updateOrderBar();
      updateLoginChip();
      if (orderSummaryOverlay.classList.contains("open")) {
        if (hasActiveTableSession()) openOrderSummary(summaryMode);
        else closeOrderSummary();
      }
      if (loginOverlay.classList.contains("open")) renderLogin(loginOverlay.dataset.step || "welcome");
      if (rewardOverlay.classList.contains("open")) {
        const t = getTranslator(lang);
        rewardTitle.textContent = t.rewardTitleWin;
        rewardText.textContent = t.rewardWinText;
        if (rewardCloseBtn) rewardCloseBtn.textContent = t.rewardClose;
        rewardRedeemBtn.textContent = t.myRewards || t.rewardRedeem;
        rewardCodeBox.textContent = "";
      }
      if (translatorPopover?.classList.contains("open") && !translatorState.active) {
        setTranslatorStatus("translatorHoldHint", "Press and hold to speak.");
      }
    }

    Object.assign(window, {
      addToOrder,
      changeQty,
      closeLogin,
      finishAdminLogin,
      finishClientAccountLogin,
      finishClientLogin,
      finishClientPasswordRecovery,
      finishClientProfileUpdate,
      finishPasswordRecovery,
      goClientPassword,
      logoutCustomer,
      moveCarousel,
      moveCategoryRow,
      openAdminBackoffice,
      openDishInfo,
      openYoutubeModal,
      renderWhenLanguageReady,
      renderLogin,
      saborarteResolveLocale: resolveLocale,
      sendClientRecoveryCode,
      sendRecoveryCode,
      toggleDishAudio,
      toggleMenuVoiceAssistant
    });

    function toggleCountryPicker(select, list, otherSelect) {
      if (!select || !list) return;
      select.classList.toggle("open");
      otherSelect?.classList.remove("open");
    }

    async function toggleForceEnglish(event) {
      event.stopPropagation();
      forceEnglishLanguage = !forceEnglishLanguage;
      sessionStorage.setItem("saborarteForceEnglishLanguage", forceEnglishLanguage ? "1" : "0");
      countrySelect?.classList.remove("open");
      introCountrySelect?.classList.remove("open");
      await renderWhenLanguageReady();
    }

    if (countrySearch) {
      countrySearch.onclick = () => toggleCountryPicker(countrySelect, countryList, introCountrySelect);
    }

    if (introCountrySearch) {
      introCountrySearch.onclick = () => toggleCountryPicker(introCountrySelect, introCountryList, countrySelect);
    }

    if (languageResetBtn) {
      languageResetBtn.onclick = toggleForceEnglish;
    }

    if (introLanguageResetBtn) {
      introLanguageResetBtn.onclick = toggleForceEnglish;
    }

    document.addEventListener("click", event => {
      if (countrySelect && !countrySelect.contains(event.target)) {
        countrySelect.classList.remove("open");
      }
      if (introCountrySelect && !introCountrySelect.contains(event.target)) {
        introCountrySelect.classList.remove("open");
      }
    });

    window.addEventListener("storage", event => {
      if (![TABLE_TRANSFER_SESSION_KEY, CLIENT_TABLE_SESSION_KEY].includes(event.key)) return;
      currentTableSession = resolveActiveTableSession(getStoredJson(CLIENT_TABLE_SESSION_KEY, currentTableSession));
      updateTableNumberDisplay();
      startTableHeartbeat();
    });

    window.addEventListener("focus", () => {
      refreshMenuCatalogFromApi();
    });

    window.addEventListener("resize", scheduleCategoryCardTextEqualize, { passive: true });
    window.addEventListener("orientationchange", scheduleCategoryCardTextEqualize, { passive: true });
    document.fonts?.ready?.then(scheduleCategoryCardTextEqualize).catch(() => {});

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) refreshMenuCatalogFromApi();
    });

    if (currentTableSession?.token) {
      refreshTableTransferFromApi(currentTableSession).then(() => refreshServerTableBill(currentTableSession));
      startTableHeartbeat();
      window.setInterval(() => {
        if (document.hidden) return;
        refreshTableTransferFromApi(currentTableSession)
          .then(() => refreshServerTableBill(currentTableSession))
          .then(() => refreshMenuCatalogFromApi())
          .then(() => syncServerRedeemedRewardTickets({ rerenderLoyalty: true }))
          .then(() => sendTableHeartbeat(currentTableSession));
      }, 7000);
    } else {
      window.setInterval(() => {
        if (document.hidden) return;
        syncServerRedeemedRewardTickets({ rerenderLoyalty: true });
      }, 12000);
    }

    document.querySelector("[data-i18n='callWaiter']").onclick = () => {
      notifyWaiterAndShowModal();
    };

    document.querySelector("[data-i18n='payBill']").onclick = handlePayBill;
    const bottomListenBtn = document.getElementById('bottomListenBtn');
    const bottomWaiterBtn = document.getElementById('bottomWaiterBtn');
    const bottomPayBtn = document.getElementById('bottomPayBtn');
    if (bottomTranslatorBtn) bottomTranslatorBtn.onclick = event => {
      event.stopPropagation();
      toggleTranslatorPopover();
    };
    bindTranslatorHoldButton(translatorStaffBtn, "staff");
    bindTranslatorHoldButton(translatorCustomerBtn, "customer");
    translatorPopover?.addEventListener("click", event => event.stopPropagation());
    if (bottomListenBtn) bottomListenBtn.onclick = async () => {
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return;
      }
      if (window.speechSynthesis.speaking || currentSpeechItemId) {
        stopMenuVoiceAssistant();
        speechEndedByCommand = true;
        menuNarrationSequenceActive = false;
        window.speechSynthesis.cancel();
        resetAudioButtons();
        return;
      }
      await playMenuFromFirstDish();
    };
    if (bottomWaiterBtn) bottomWaiterBtn.onclick = () => {
      notifyWaiterAndShowModal();
    };
    if (bottomPayBtn) bottomPayBtn.onclick = () => {
      runBottomSphereAction(bottomPayBtn, handlePayBill, bottomPayBtn.classList.contains("is-active"));
    };
    if (bottomRewardsBtn) bottomRewardsBtn.onclick = () => {
      suppressNoTableWarning(1200);
      runBottomSphereAction(
        bottomRewardsBtn,
        () => openLogin(getCustomer() ? "loyalty" : "welcome"),
        bottomRewardsBtn.classList.contains("has-reward")
      );
    };

    document.addEventListener("click", event => {
      if (!translatorPopover?.classList.contains("open")) return;
      if (bottomTranslatorBtn?.contains(event.target) || translatorPopover.contains(event.target)) return;
      closeTranslatorPopover();
    });

    backToTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    finishOrderBtn.onclick = () => {
      runBottomSphereAction(finishOrderBtn, () => openOrderSummary("cart"), finishOrderBtn.classList.contains("is-active"));
    };
    billChip.onclick = () => openOrderSummary("bill");
    clearOrderBtn.onclick = clearOrder;
    if (closeSummaryBtn) closeSummaryBtn.onclick = closeOrderSummary;
    confirmOrderBtn.onclick = confirmOrder;
    if (summaryOkBtn) summaryOkBtn.onclick = () => {
      if (summaryMode === "bill") {
        requestBillWithWaiter();
        return;
      }
      closeOrderSummary();
    };
    summaryWaiterBtn.onclick = () => {
      closeOrderSummary();
      notifyWaiterAndShowModal();
    };
    summaryPayBtn.onclick = continueToPayment;
    if (rewardCloseBtn) rewardCloseBtn.onclick = closeRewardModal;
    if (rewardXBtn) rewardXBtn.onclick = closeRewardModal;
    rewardRedeemBtn.onclick = () => { suppressNoTableWarning(1200); closeRewardModal(); openLogin("loyalty"); };
    rewardOverlay.onclick = event => { if (event.target === rewardOverlay) closeRewardModal(); };

    orderSummaryOverlay.onclick = event => {
      if (event.target === orderSummaryOverlay) closeOrderSummary();
    };

    appModalOverlay.onclick = event => {
      if (event.target === appModalOverlay) closeAppModal();
    };
    if (appModalClose) appModalClose.onclick = closeAppModal;

    youtubeModalClose.onclick = closeYoutubeModal;
    youtubeModalOverlay.onclick = event => {
      if (event.target === youtubeModalOverlay) closeYoutubeModal();
    };

    loginBtn.onclick = () => openLogin("welcome");
    loginClose.onclick = closeOrBackLogin;
    loginOverlay.onclick = event => { if (event.target === loginOverlay) closeOrBackLogin(); };

    window.addEventListener("scroll", updatePopupState);
    window.addEventListener("focus", refreshRestaurantSettings);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) refreshRestaurantSettings();
    });
    window.setInterval(refreshRestaurantSettings, 30000);
    setupAudioFollowViewport();
    setupSiteIntro();

    updatePopupState();

    Promise.allSettled([loadRestaurantSettings(), loadRates(), detectCountryFromConnection()]).then(async () => {
      await renderWhenLanguageReady();
      showScannedRewardFromUrl();
      if (!new URLSearchParams(window.location.search).get("rewardCode") && !getCustomer()) {
        sessionStorage.setItem("saborarteLoginSeen", "1");
        const openFirstVisit = () => setTimeout(() => openLogin("firstVisit"), 650);
        const introStillPresent = Boolean(
          siteIntroOverlay &&
          document.body.contains(siteIntroOverlay) &&
          siteIntroOverlay.dataset.closing !== "1"
        );
        if (introStillPresent || window.__saborarteIntroActive || document.body.classList.contains("intro-active")) {
          window.addEventListener("saborarte:intro-closed", openFirstVisit, { once: true });
        } else {
          openFirstVisit();
        }
      }
    });

    /* botão flutuante de microfone removido: comandos ficam na barra inferior */
}
