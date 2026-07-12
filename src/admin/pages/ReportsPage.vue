<template>
  <section class="reports-page staff-immersive-page">
    <article class="admin-card staff-frame reports-frame">
      <button class="admin-tables-close staff-page-close" type="button" :aria-label="t('cancel')" @click="$emit('close')"></button>
      <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
      <h1>{{ rt("moduleReports") }}</h1>

      <section class="reports-filters" aria-label="Filtros">
        <div class="report-period-buttons">
          <button v-for="period in periods" :key="period.id" type="button" :class="{ active: periodMode === period.id }" @click="selectPeriod(period.id)">
            {{ rt(period.label) }}
          </button>
        </div>
        <div class="report-date-fields">
          <label>
            {{ rt("startDate") }}
            <input v-model="startDate" type="date" @change="periodMode = 'custom'" />
          </label>
          <label>
            {{ rt("endDate") }}
            <input v-model="endDate" type="date" @change="periodMode = 'custom'" />
          </label>
        </div>
      </section>

      <section class="report-chart-card">
        <div class="report-chart-head">
          <strong>{{ rt("revenueChart") }}</strong>
          <em :class="chartTrendClass">{{ chartTrendLabel }}</em>
        </div>
        <div class="report-candle-chart">
          <svg class="report-chart-dashline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline :points="chartLinePoints" />
          </svg>
          <div v-for="candle in chartCandles" :key="candle.key" class="report-candle" :class="candle.trend">
            <strong class="report-candle-value">{{ formatReportAggregate(candle.total, candle.records) }}</strong>
            <span class="report-candle-body" :style="{ height: `${candle.bodyHeight}%`, bottom: `${candle.bodyBottom}%` }"></span>
          </div>
          <p v-if="!chartCandles.length" class="report-chart-empty">{{ rt("emptyReports") }}</p>
        </div>
      </section>

      <p v-if="loading" class="staff-empty">{{ rt("loading") }}</p>
      <p v-else-if="errorMessage" class="admin-form-message error">
        {{ errorMessage }}
        <button type="button" @click="loadServerRecords">{{ rt("tryAgain") }}</button>
      </p>

      <div class="report-entry-actions">
        <button type="button" @click="openSelector('waiter')">{{ rt("waiter") }}</button>
        <button type="button" @click="openSelector('table')">{{ rt("table") }}</button>
      </div>
    </article>

    <div v-if="selectorOpen" class="admin-modal-layer compact-confirm-layer" @click.self="closeSelector">
      <article class="admin-card compact-confirm-modal report-selector-modal">
        <button class="admin-tables-close" type="button" :aria-label="t('cancel')" @click="closeSelector"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ selectorMode === "waiter" ? rt("selectWaiter") : rt("selectTable") }}</h2>
        <p v-if="selectorMode === 'waiter' && !waiterOptions.length" class="staff-empty">{{ rt("noWaiters") }}</p>
        <p v-else-if="selectorMode === 'table' && !tableOptions.length" class="staff-empty">{{ rt("emptyReports") }}</p>
        <div v-else class="report-selector-list">
          <button
            v-for="option in selectorOptions"
            :key="option.key"
            type="button"
            @click="openDrill(option)"
          >
            <strong>{{ option.title }}</strong>
            <small>{{ option.subtitle }}</small>
          </button>
        </div>
      </article>
    </div>

    <div v-if="drillOpen" class="admin-modal-layer compact-confirm-layer" @click.self="closeDrill">
      <article class="admin-card compact-confirm-modal report-drill-modal">
        <button class="admin-tables-close" type="button" :aria-label="t('cancel')" @click="closeDrill"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ drillTitle }}</h2>
        <p v-if="!drillCards.length" class="staff-empty">{{ rt("emptyReports") }}</p>
        <div v-else class="report-drill-carousel-wrap">
          <button class="report-carousel-arrow prev" type="button" :aria-label="rt('previous')" @click="scrollDrillCarousel(-1)"></button>
          <div ref="drillCarouselRef" class="report-drill-carousel">
            <button v-for="card in drillCards" :key="card.key" type="button" class="report-drill-card" @click="openCommandList(card)">
              <strong>{{ card.title }}</strong>
              <span>{{ formatReportAggregate(card.total, card.records) }}</span>
              <small>{{ rt("closedCommandsCount") }}: {{ card.records.length }}</small>
            </button>
          </div>
          <button class="report-carousel-arrow next" type="button" :aria-label="rt('next')" @click="scrollDrillCarousel(1)"></button>
        </div>
        <div v-if="drillCards.length" class="report-drill-total">
          <span>{{ rt("total") }}</span>
          <strong>{{ formatReportAggregate(drillTotal, drillRecords) }}</strong>
        </div>
      </article>
    </div>

    <div v-if="commandListOpen" class="admin-modal-layer compact-confirm-layer" @click.self="closeCommandList">
      <article class="admin-card compact-confirm-modal report-command-list-modal">
        <button class="admin-tables-close" type="button" :aria-label="t('cancel')" @click="closeCommandList"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ commandListTitle }}</h2>
        <div class="report-command-list">
          <button v-for="record in commandListRecords" :key="record.id" type="button" @click="openCommandDetail(record)">
            <span>{{ rt("command") }} {{ record.commandNumber || record.id }}</span>
            <strong>{{ formatReportTotal(record.totalAmount, record) }}</strong>
            <small>{{ formatDateTime(record.closedAt) }}</small>
          </button>
        </div>
      </article>
    </div>

    <div v-if="selectedCommand" class="admin-modal-layer compact-confirm-layer" @click.self="selectedCommand = null">
      <article class="admin-card compact-confirm-modal report-command-detail-modal">
        <button class="admin-tables-close" type="button" :aria-label="t('cancel')" @click="selectedCommand = null"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ rt("command") }} {{ selectedCommand.commandNumber || selectedCommand.id }}</h2>
        <dl class="report-command-meta">
          <div><dt>{{ rt("table") }}</dt><dd>{{ selectedCommand.tableNumber || "-" }}</dd></div>
          <div><dt>{{ rt("waiter") }}</dt><dd>{{ selectedCommand.waiter || rt("counter") }}</dd></div>
          <div><dt>{{ rt("closedAt") }}</dt><dd>{{ formatDateTime(selectedCommand.closedAt) }}</dd></div>
          <div v-if="selectedCommand.customer"><dt>{{ rt("customer") }}</dt><dd>{{ selectedCommand.customer }}</dd></div>
        </dl>
        <div class="report-items-list">
          <div v-for="(item, index) in normalizedItems(selectedCommand)" :key="`${selectedCommand.id}-${index}`">
            <span>{{ item.qty }} x {{ item.displayName }}</span>
            <small>{{ formatReportItem(item, "unit") }} / {{ formatReportItem(item, "total") }}</small>
          </div>
          <div v-if="Number(selectedCommand.discounts || 0) > 0"><span>{{ rt("discounts") }}</span><small>-{{ formatReportTotal(selectedCommand.discounts, selectedCommand) }}</small></div>
          <div v-if="Number(selectedCommand.additions || 0) > 0"><span>{{ rt("additions") }}</span><small>{{ formatReportTotal(selectedCommand.additions, selectedCommand) }}</small></div>
          <div v-if="Number(selectedCommand.serviceFee || 0) > 0"><span>{{ rt("serviceFee") }}</span><small>{{ formatReportTotal(selectedCommand.serviceFee, selectedCommand) }}</small></div>
          <strong>{{ rt("commandTotal") }}: {{ formatReportTotal(selectedCommand.totalAmount, selectedCommand) }}</strong>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import EsferaLogo from "../../shared/components/EsferaLogo.vue";
import { adminT } from "../services/adminI18nService.js";
import { fetchClosedCommandRecords } from "../services/adminReportService.js";
import { readWaiterUsers, syncAdminUsersFromApi } from "../services/adminAuthService.js";
import { convertAmount, formatCurrency } from "../../shared/services/currencyDisplayService.js";
import { menuItems as catalogMenuItems } from "../../data/menuItems.js";

defineEmits(["close"]);

const props = defineProps({
  language: { type: String, default: "en" },
  restaurant: { type: Object, default: () => ({ currency: "BRL" }) },
  closedCommandRecords: { type: Array, default: () => [] }
});

const reportCopy = {
  pt: {
    moduleReports: "Relatórios",
    today: "Hoje", yesterday: "Ontem", week: "Semana", month: "Mês", year: "Ano", custom: "Período",
    startDate: "Início", endDate: "Fim", closedCommandsCount: "Comandas fechadas",
    revenueChart: "Faturamento", waiter: "Garçom", table: "Mesa", selectWaiter: "Selecionar garçom",
    selectTable: "Selecionar mesa", noWaiters: "Nenhum garçom cadastrado.", command: "Comanda",
    closedAt: "Fechamento", customer: "Cliente", discounts: "Descontos", additions: "Acréscimos",
    serviceFee: "Taxa de serviço", commandTotal: "Total da comanda", up: "Crescimento", down: "Queda",
    stable: "Estável", loading: "Carregando relatórios...", tryAgain: "Tentar novamente",
    emptyReports: "Nenhuma comanda fechada foi encontrada neste período.", counter: "Balcão",
    total: "Total", previous: "Anterior", next: "Próximo", reportLoadError: "Erro ao acessar relatórios."
  },
  en: {
    moduleReports: "Reports",
    today: "Today", yesterday: "Yesterday", week: "Week", month: "Month", year: "Year", custom: "Period",
    startDate: "Start", endDate: "End", closedCommandsCount: "Closed tickets",
    revenueChart: "Revenue", waiter: "Waiter", table: "Table", selectWaiter: "Select waiter",
    selectTable: "Select table", noWaiters: "No waiters registered.", command: "Ticket",
    closedAt: "Closed at", customer: "Customer", discounts: "Discounts", additions: "Additions",
    serviceFee: "Service fee", commandTotal: "Ticket total", up: "Growth", down: "Drop",
    stable: "Stable", loading: "Loading reports...", tryAgain: "Try again",
    emptyReports: "No closed tickets were found in this period.", counter: "Counter",
    total: "Total", previous: "Previous", next: "Next", reportLoadError: "Unable to load reports."
  },
  es: {
    moduleReports: "Informes",
    today: "Hoy", yesterday: "Ayer", week: "Semana", month: "Mes", year: "Año", custom: "Período",
    startDate: "Inicio", endDate: "Fin", closedCommandsCount: "Comandas cerradas",
    revenueChart: "Facturación", waiter: "Camarero", table: "Mesa", selectWaiter: "Seleccionar camarero",
    selectTable: "Seleccionar mesa", noWaiters: "No hay camareros registrados.", command: "Comanda",
    closedAt: "Cierre", customer: "Cliente", discounts: "Descuentos", additions: "Adicionales",
    serviceFee: "Servicio", commandTotal: "Total de la comanda", up: "Crecimiento", down: "Caída",
    stable: "Estable", loading: "Cargando informes...", tryAgain: "Intentar de nuevo",
    emptyReports: "No se encontraron comandas cerradas en este período.", counter: "Mostrador",
    total: "Total", previous: "Anterior", next: "Siguiente", reportLoadError: "No fue posible cargar los informes."
  },
  de: {
    moduleReports: "Berichte",
    today: "Heute", yesterday: "Gestern", week: "Woche", month: "Monat", year: "Jahr", custom: "Zeitraum",
    startDate: "Start", endDate: "Ende", closedCommandsCount: "Geschlossene Bons",
    revenueChart: "Umsatz", waiter: "Kellner", table: "Tisch", selectWaiter: "Kellner auswählen",
    selectTable: "Tisch auswählen", noWaiters: "Keine Kellner registriert.", command: "Bon",
    closedAt: "Geschlossen um", customer: "Kunde", discounts: "Rabatte", additions: "Zuschläge",
    serviceFee: "Servicegebühr", commandTotal: "Bon gesamt", up: "Wachstum", down: "Rückgang",
    stable: "Stabil", loading: "Berichte werden geladen...", tryAgain: "Erneut versuchen",
    emptyReports: "In diesem Zeitraum wurden keine geschlossenen Bons gefunden.", counter: "Theke",
    total: "Gesamt", previous: "Zurück", next: "Weiter", reportLoadError: "Berichte konnten nicht geladen werden."
  },
  fr: {
    moduleReports: "Rapports",
    today: "Aujourd'hui", yesterday: "Hier", week: "Semaine", month: "Mois", year: "Année", custom: "Période",
    startDate: "Début", endDate: "Fin", closedCommandsCount: "Tickets clôturés",
    revenueChart: "Chiffre d'affaires", waiter: "Serveur", table: "Table", selectWaiter: "Sélectionner un serveur",
    selectTable: "Sélectionner une table", noWaiters: "Aucun serveur enregistré.", command: "Ticket",
    closedAt: "Clôturé à", customer: "Client", discounts: "Remises", additions: "Suppléments",
    serviceFee: "Frais de service", commandTotal: "Total du ticket", up: "Croissance", down: "Baisse",
    stable: "Stable", loading: "Chargement des rapports...", tryAgain: "Réessayer",
    emptyReports: "Aucun ticket clôturé trouvé pour cette période.", counter: "Comptoir",
    total: "Total", previous: "Précédent", next: "Suivant", reportLoadError: "Impossible de charger les rapports."
  },
  it: {
    moduleReports: "Report",
    today: "Oggi", yesterday: "Ieri", week: "Settimana", month: "Mese", year: "Anno", custom: "Periodo",
    startDate: "Inizio", endDate: "Fine", closedCommandsCount: "Comande chiuse",
    revenueChart: "Fatturato", waiter: "Cameriere", table: "Tavolo", selectWaiter: "Seleziona cameriere",
    selectTable: "Seleziona tavolo", noWaiters: "Nessun cameriere registrato.", command: "Comanda",
    closedAt: "Chiusura", customer: "Cliente", discounts: "Sconti", additions: "Aggiunte",
    serviceFee: "Servizio", commandTotal: "Totale comanda", up: "Crescita", down: "Calo",
    stable: "Stabile", loading: "Caricamento report...", tryAgain: "Riprova",
    emptyReports: "Nessuna comanda chiusa trovata in questo periodo.", counter: "Banco",
    total: "Totale", previous: "Precedente", next: "Successivo", reportLoadError: "Impossibile caricare i report."
  },
  zh: {
    moduleReports: "报表",
    today: "今天", yesterday: "昨天", week: "本周", month: "本月", year: "今年", custom: "期间",
    startDate: "开始", endDate: "结束", closedCommandsCount: "已关闭单据",
    revenueChart: "营业额", waiter: "服务员", table: "桌位", selectWaiter: "选择服务员",
    selectTable: "选择桌位", noWaiters: "暂无已注册服务员。", command: "单据",
    closedAt: "关闭时间", customer: "客户", discounts: "折扣", additions: "加收",
    serviceFee: "服务费", commandTotal: "单据总额", up: "增长", down: "下降",
    stable: "稳定", loading: "正在加载报表...", tryAgain: "重试",
    emptyReports: "此期间没有找到已关闭单据。", counter: "前台",
    total: "总计", previous: "上一个", next: "下一个", reportLoadError: "无法加载报表。"
  },
  ja: {
    moduleReports: "レポート",
    today: "今日", yesterday: "昨日", week: "週", month: "月", year: "年", custom: "期間",
    startDate: "開始", endDate: "終了", closedCommandsCount: "締め済み伝票",
    revenueChart: "売上", waiter: "スタッフ", table: "テーブル", selectWaiter: "スタッフを選択",
    selectTable: "テーブルを選択", noWaiters: "登録済みスタッフはいません。", command: "伝票",
    closedAt: "締め日時", customer: "顧客", discounts: "割引", additions: "追加料金",
    serviceFee: "サービス料", commandTotal: "伝票合計", up: "増加", down: "減少",
    stable: "安定", loading: "レポートを読み込み中...", tryAgain: "再試行",
    emptyReports: "この期間に締め済み伝票はありません。", counter: "カウンター",
    total: "合計", previous: "前へ", next: "次へ", reportLoadError: "レポートを読み込めませんでした。"
  },
  ko: {
    moduleReports: "보고서",
    today: "오늘", yesterday: "어제", week: "주", month: "월", year: "년", custom: "기간",
    startDate: "시작", endDate: "종료", closedCommandsCount: "마감된 전표",
    revenueChart: "매출", waiter: "직원", table: "테이블", selectWaiter: "직원 선택",
    selectTable: "테이블 선택", noWaiters: "등록된 직원이 없습니다.", command: "전표",
    closedAt: "마감 시간", customer: "고객", discounts: "할인", additions: "추가",
    serviceFee: "서비스 요금", commandTotal: "전표 합계", up: "증가", down: "감소",
    stable: "안정", loading: "보고서 로딩 중...", tryAgain: "다시 시도",
    emptyReports: "이 기간에 마감된 전표가 없습니다.", counter: "카운터",
    total: "합계", previous: "이전", next: "다음", reportLoadError: "보고서를 불러올 수 없습니다."
  },
  nl: {
    moduleReports: "Rapporten",
    today: "Vandaag", yesterday: "Gisteren", week: "Week", month: "Maand", year: "Jaar", custom: "Periode",
    startDate: "Start", endDate: "Einde", closedCommandsCount: "Gesloten bonnen",
    revenueChart: "Omzet", waiter: "Ober", table: "Tafel", selectWaiter: "Ober selecteren",
    selectTable: "Tafel selecteren", noWaiters: "Geen obers geregistreerd.", command: "Bon",
    closedAt: "Gesloten om", customer: "Klant", discounts: "Kortingen", additions: "Toeslagen",
    serviceFee: "Servicekosten", commandTotal: "Totaal bon", up: "Groei", down: "Daling",
    stable: "Stabiel", loading: "Rapporten laden...", tryAgain: "Opnieuw proberen",
    emptyReports: "Geen gesloten bonnen gevonden in deze periode.", counter: "Balie",
    total: "Totaal", previous: "Vorige", next: "Volgende", reportLoadError: "Rapporten konden niet worden geladen."
  },
  ru: {
    moduleReports: "Отчеты",
    today: "Сегодня", yesterday: "Вчера", week: "Неделя", month: "Месяц", year: "Год", custom: "Период",
    startDate: "Начало", endDate: "Конец", closedCommandsCount: "Закрытые счета",
    revenueChart: "Выручка", waiter: "Официант", table: "Стол", selectWaiter: "Выбрать официанта",
    selectTable: "Выбрать стол", noWaiters: "Официанты не зарегистрированы.", command: "Счет",
    closedAt: "Закрыто", customer: "Клиент", discounts: "Скидки", additions: "Доплаты",
    serviceFee: "Сервисный сбор", commandTotal: "Итого по счету", up: "Рост", down: "Падение",
    stable: "Стабильно", loading: "Загрузка отчетов...", tryAgain: "Повторить",
    emptyReports: "За этот период закрытые счета не найдены.", counter: "Стойка",
    total: "Итого", previous: "Назад", next: "Далее", reportLoadError: "Не удалось загрузить отчеты."
  },
  ar: {
    moduleReports: "التقارير",
    today: "اليوم", yesterday: "أمس", week: "الأسبوع", month: "الشهر", year: "السنة", custom: "الفترة",
    startDate: "البداية", endDate: "النهاية", closedCommandsCount: "الفواتير المغلقة",
    revenueChart: "الإيرادات", waiter: "النادل", table: "الطاولة", selectWaiter: "اختيار النادل",
    selectTable: "اختيار الطاولة", noWaiters: "لا يوجد نوادل مسجلون.", command: "الفاتورة",
    closedAt: "وقت الإغلاق", customer: "العميل", discounts: "الخصومات", additions: "الإضافات",
    serviceFee: "رسوم الخدمة", commandTotal: "إجمالي الفاتورة", up: "نمو", down: "انخفاض",
    stable: "مستقر", loading: "جاري تحميل التقارير...", tryAgain: "حاول مرة أخرى",
    emptyReports: "لم يتم العثور على فواتير مغلقة في هذه الفترة.", counter: "الكاونتر",
    total: "الإجمالي", previous: "السابق", next: "التالي", reportLoadError: "تعذر تحميل التقارير."
  },
  pl: {
    moduleReports: "Raporty",
    today: "Dzisiaj", yesterday: "Wczoraj", week: "Tydzień", month: "Miesiąc", year: "Rok", custom: "Okres",
    startDate: "Początek", endDate: "Koniec", closedCommandsCount: "Zamknięte rachunki",
    revenueChart: "Przychód", waiter: "Kelner", table: "Stolik", selectWaiter: "Wybierz kelnera",
    selectTable: "Wybierz stolik", noWaiters: "Brak zarejestrowanych kelnerów.", command: "Rachunek",
    closedAt: "Zamknięto", customer: "Klient", discounts: "Rabaty", additions: "Dodatki",
    serviceFee: "Opłata serwisowa", commandTotal: "Suma rachunku", up: "Wzrost", down: "Spadek",
    stable: "Stabilnie", loading: "Ładowanie raportów...", tryAgain: "Spróbuj ponownie",
    emptyReports: "Nie znaleziono zamkniętych rachunków w tym okresie.", counter: "Lada",
    total: "Razem", previous: "Poprzedni", next: "Następny", reportLoadError: "Nie można załadować raportów."
  },
  sv: {
    moduleReports: "Rapporter",
    today: "Idag", yesterday: "Igår", week: "Vecka", month: "Månad", year: "År", custom: "Period",
    startDate: "Start", endDate: "Slut", closedCommandsCount: "Stängda notor",
    revenueChart: "Omsättning", waiter: "Servitör", table: "Bord", selectWaiter: "Välj servitör",
    selectTable: "Välj bord", noWaiters: "Inga servitörer registrerade.", command: "Nota",
    closedAt: "Stängd", customer: "Kund", discounts: "Rabatter", additions: "Tillägg",
    serviceFee: "Serviceavgift", commandTotal: "Nota totalt", up: "Tillväxt", down: "Nedgång",
    stable: "Stabilt", loading: "Laddar rapporter...", tryAgain: "Försök igen",
    emptyReports: "Inga stängda notor hittades för perioden.", counter: "Disk",
    total: "Totalt", previous: "Föregående", next: "Nästa", reportLoadError: "Rapporterna kunde inte laddas."
  },
  tr: {
    moduleReports: "Raporlar",
    today: "Bugün", yesterday: "Dün", week: "Hafta", month: "Ay", year: "Yıl", custom: "Dönem",
    startDate: "Başlangıç", endDate: "Bitiş", closedCommandsCount: "Kapanan fişler",
    revenueChart: "Ciro", waiter: "Garson", table: "Masa", selectWaiter: "Garson seç",
    selectTable: "Masa seç", noWaiters: "Kayıtlı garson yok.", command: "Fiş",
    closedAt: "Kapanış", customer: "Müşteri", discounts: "İndirimler", additions: "Ekler",
    serviceFee: "Servis ücreti", commandTotal: "Fiş toplamı", up: "Büyüme", down: "Düşüş",
    stable: "Sabit", loading: "Raporlar yükleniyor...", tryAgain: "Tekrar dene",
    emptyReports: "Bu dönemde kapanan fiş bulunamadı.", counter: "Tezgah",
    total: "Toplam", previous: "Önceki", next: "Sonraki", reportLoadError: "Raporlar yüklenemedi."
  }
};

const periods = [
  { id: "today", label: "today" },
  { id: "yesterday", label: "yesterday" },
  { id: "week", label: "week" },
  { id: "month", label: "month" },
  { id: "year", label: "year" }
];

const periodMode = ref("today");
const startDate = ref(toDateInput(new Date()));
const endDate = ref(toDateInput(new Date()));
const serverRecords = ref([]);
const registeredWaiters = ref([]);
const exchangeRates = ref({});
const loading = ref(false);
const errorMessage = ref("");
const selectorOpen = ref(false);
const selectorMode = ref("waiter");
const drillOpen = ref(false);
const drillMode = ref("waiter");
const drillOption = ref(null);
const drillCarouselRef = ref(null);
const commandListOpen = ref(false);
const commandListTitle = ref("");
const commandListRecords = ref([]);
const selectedCommand = ref(null);

const allRecords = computed(() => {
  const map = new Map();
  [...serverRecords.value, ...props.closedCommandRecords].forEach(record => {
    const normalized = normalizeRecord(record);
    if (!normalized || normalized.totalAmount <= 0) return;
    map.set(normalized.id, normalized);
  });
  return Array.from(map.values());
});

const filteredRecords = computed(() => {
  const start = startOfDay(parseInputDate(startDate.value));
  const end = endOfDay(parseInputDate(endDate.value));
  return allRecords.value.filter(record => {
    const closedAt = new Date(record.closedAt || record.createdAt || 0);
    return closedAt >= start && closedAt <= end;
  });
});

const chartBuckets = computed(() => {
  const buckets = new Map();
  const previousBuckets = previousPeriodBuckets();
  filteredRecords.value.forEach(record => {
    const key = chartKey(record.closedAt, startOfDay(parseInputDate(startDate.value)));
    const existing = buckets.get(key.key);
    buckets.set(key.key, {
      ...key,
      total: (existing?.total || 0) + record.totalAmount,
      records: [...(existing?.records || []), record]
    });
  });
  const items = Array.from(buckets.values()).sort((a, b) => a.key.localeCompare(b.key));
  return items.map((item, index) => {
    const previousTotal = previousBuckets.get(item.compareKey || item.key) || 0;
    const diffRatio = previousTotal > 0 ? (item.total - previousTotal) / previousTotal : item.total > 0 ? 1 : 0;
    const compareHeight = Math.round(52 + Math.max(-0.95, Math.min(1, diffRatio)) * 36);
    return {
      ...item,
      previousTotal,
      trend: item.total >= previousTotal ? "up" : "down",
      height: Math.max(16, Math.min(88, previousTotal || item.total ? compareHeight : 16)),
      label: item.label || String(index + 1)
    };
  });
});

const chartCandles = computed(() => chartBuckets.value.map(item => {
  return {
    ...item,
    trend: item.trend,
    bodyHeight: Math.max(18, item.height),
    bodyBottom: 0
  };
}));

const chartLinePoints = computed(() => {
  const list = chartCandles.value;
  if (!list.length) return "";
  if (list.length === 1) return `50,${100 - list[0].height}`;
  return list.map((item, index) => {
    const x = (index / (list.length - 1)) * 100;
    const y = 94 - item.height;
    return `${x.toFixed(2)},${Math.max(4, Math.min(94, y)).toFixed(2)}`;
  }).join(" ");
});

const chartTrend = computed(() => {
  if (chartBuckets.value.length === 1) return chartBuckets.value[0].total - chartBuckets.value[0].previousTotal;
  if (chartBuckets.value.length < 2) return 0;
  return chartBuckets.value.at(-1).total - chartBuckets.value.at(-2).total;
});
const chartTrendClass = computed(() => chartTrend.value > 0 ? "up" : chartTrend.value < 0 ? "down" : "stable");
const chartTrendLabel = computed(() => chartTrend.value > 0 ? rt("up") : chartTrend.value < 0 ? rt("down") : rt("stable"));

const waiterOptions = computed(() => {
  const map = new Map();
  const nameToKey = new Map();
  map.set("counter", {
    key: "counter",
    id: "counter",
    title: rt("counter"),
    subtitle: "Admin"
  });
  nameToKey.set(normalizeSearch(rt("counter")), "counter");
  registeredWaiters.value.forEach(waiter => {
    if (waiter.active === false) return;
    const key = String(waiter.id || waiter.name);
    const title = waiter.name || rt("waiter");
    map.set(key, {
      key,
      id: String(waiter.id || ""),
      title,
      subtitle: waiter.whatsapp || rt("waiter")
    });
    nameToKey.set(normalizeSearch(title), key);
  });
  allRecords.value.forEach(record => {
    if (isCounterRecord(record)) return;
    const recordName = record.waiter || record.waiterName || "";
    const existingKey = nameToKey.get(normalizeSearch(recordName));
    if (existingKey) return;
    const key = String(record.waiterId || record.waiter || "counter");
    if (!map.has(key)) {
      const title = recordName || rt("counter");
      map.set(key, {
        key,
        id: String(record.waiterId || ""),
        title,
        subtitle: rt("waiter")
      });
      nameToKey.set(normalizeSearch(title), key);
    }
  });
  return Array.from(map.values()).sort((a, b) => a.title.localeCompare(b.title));
});

const tableOptions = computed(() => {
  const map = new Map();
  filteredRecords.value.forEach(record => {
    const key = String(record.tableNumber || "");
    if (!key) return;
    const option = map.get(key) || { key, title: `${rt("table")} ${key}`, subtitle: "", total: 0, count: 0, records: [] };
    option.total += record.totalAmount;
    option.count += 1;
    option.records.push(record);
    option.subtitle = `${rt("closedCommandsCount")}: ${option.count} • ${formatReportAggregate(option.total, option.records)}`;
    map.set(key, option);
  });
  return Array.from(map.values()).sort((a, b) => Number(a.key) - Number(b.key));
});

const selectorOptions = computed(() => selectorMode.value === "waiter" ? waiterOptions.value : tableOptions.value);

const drillTitle = computed(() => {
  if (!drillOption.value) return "";
  return drillMode.value === "waiter" ? drillOption.value.title : drillOption.value.title;
});

const drillRecords = computed(() => {
  if (!drillOption.value) return [];
  if (drillMode.value === "waiter") {
    const id = drillOption.value.id;
    const name = normalizeSearch(drillOption.value.title);
    return filteredRecords.value.filter(record => {
      if (drillOption.value.key === "counter") return isCounterRecord(record);
      if (id && String(record.waiterId || "") === id) return true;
      return normalizeSearch(record.waiter || rt("counter")) === name;
    });
  }
  return filteredRecords.value.filter(record => String(record.tableNumber || "") === drillOption.value.key);
});

const drillCards = computed(() => {
  const map = new Map();
  drillRecords.value.forEach(record => {
    const key = drillMode.value === "waiter" ? String(record.tableNumber || "-") : String(record.id);
    const title = drillMode.value === "waiter"
      ? `${rt("table")} ${key}`
      : `${rt("command")} ${record.commandNumber || record.id}`;
    const group = map.get(key) || { key, title, total: 0, records: [] };
    group.total += record.totalAmount;
    group.records.push(record);
    map.set(key, group);
  });
  return Array.from(map.values()).sort((a, b) => {
    if (drillMode.value === "waiter") return Number(a.key) - Number(b.key);
    return new Date(b.records[0]?.closedAt || 0) - new Date(a.records[0]?.closedAt || 0);
  });
});

const drillTotal = computed(() => drillCards.value.reduce((sum, card) => sum + Number(card.total || 0), 0));

function t(key) {
  return adminT(reportLanguage(), key);
}

function rt(key) {
  const language = reportLanguage();
  const localCopy = reportCopy[language]?.[key];
  if (localCopy) return localCopy;
  const adminCopy = adminT(language, key);
  if (adminCopy && adminCopy !== key) return adminCopy;
  return language === "pt" ? reportCopy.pt[key] || reportCopy.en[key] || key : reportCopy.en[key] || key;
}

function reportLanguage() {
  const language = String(props.language || "en").toLowerCase().split("-")[0];
  return reportCopy[language] ? language : "en";
}

function parseInputDate(value) {
  const [year, month, day] = String(value || toDateInput(new Date())).split("-").map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

function toDateInput(date) {
  const local = new Date(date);
  local.setMinutes(local.getMinutes() - local.getTimezoneOffset());
  return local.toISOString().slice(0, 10);
}

function startOfDay(date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

function endOfDay(date) {
  const next = new Date(date);
  next.setHours(23, 59, 59, 999);
  return next;
}

function selectPeriod(mode) {
  periodMode.value = mode;
  const now = new Date();
  const start = new Date(now);
  const end = new Date(now);
  if (mode === "yesterday") {
    start.setDate(now.getDate() - 1);
    end.setDate(now.getDate() - 1);
  } else if (mode === "week") {
    start.setDate(now.getDate() - 6);
  } else if (mode === "month") {
    start.setDate(1);
  } else if (mode === "year") {
    start.setMonth(0, 1);
  }
  startDate.value = toDateInput(start);
  endDate.value = toDateInput(end);
}

function normalizeRecord(record) {
  if (!record) return null;
  const totalAmount = Number(record.totalAmount || parseBillAmount(record.bill || record.total || 0));
  return {
    ...record,
    id: record.id || `cmd-${record.tableNumber || "mesa"}-${record.closedAt || record.createdAt || Math.random()}`,
    commandNumber: record.commandNumber || record.id || "",
    waiter: record.waiter || record.waiterName || "",
    waiterId: record.waiterId || "",
    closedAt: record.closedAt || record.createdAt || new Date().toISOString(),
    totalAmount,
    currency: record.currency || props.restaurant?.currency || "BRL",
    items: Array.isArray(record.items) ? record.items : []
  };
}

function parseBillAmount(value) {
  const raw = String(value || "0");
  const numberText = raw.match(/[\d.,]+/)?.[0] || "0";
  const normalized = numberText.includes(",") && !numberText.includes(".")
    ? numberText.replace(",", ".")
    : numberText.replace(/,/g, "");
  return Number(normalized) || 0;
}

function normalizedItems(record) {
  return (record.items || []).map(item => {
    const qty = Math.max(1, Number(item.qty || 1));
    const rawTotal = item.totalAmount || item.total || item.price || item.priceUSD || 0;
    const total = Number(rawTotal) || parseBillAmount(rawTotal);
    const currency = normalizeCurrency(item.priceCurrency || item.currency || record?.currency || props.restaurant?.currency || "BRL");
    const usdTotal = Number(item.usdApproxAmount || item.totalUSD || 0)
      || (currency === "USD" ? total : convertToUsd(total, currency));
    return {
      name: item.name || item.itemName || item.itemId || "Item",
      displayName: getReportItemDisplayName(item),
      qty,
      total,
      unit: qty ? total / qty : total,
      currency,
      usdTotal,
      usdUnit: qty ? usdTotal / qty : usdTotal
    };
  });
}

function getReportItemDisplayName(item) {
  const lang = reportLanguage();
  const catalogItem = catalogMenuItems.find(entry => String(entry.id) === String(item?.itemId || item?.id || ""));
  const itemTexts = item?.texts && typeof item.texts === "object" ? item.texts : {};
  return catalogItem?.texts?.[lang]?.name
    || itemTexts[lang]?.name
    || (lang !== "en" ? catalogItem?.texts?.en?.name || itemTexts.en?.name : "")
    || (lang !== "pt" ? catalogItem?.texts?.pt?.name || itemTexts.pt?.name : "")
    || item?.displayName
    || item?.name
    || item?.itemName
    || item?.itemId
    || "Item";
}

function chartKey(value, baseStart = startOfDay(parseInputDate(startDate.value))) {
  const date = new Date(value || Date.now());
  if (startDate.value === endDate.value || periodMode.value === "today" || periodMode.value === "yesterday") {
    const key = toDateInput(date);
    return {
      key,
      compareKey: "single-day",
      label: rt(periodMode.value === "yesterday" ? "yesterday" : periodMode.value === "today" ? "today" : "custom")
    };
  }
  if (periodMode.value === "year") {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    return { key: `${date.getFullYear()}-${month}`, compareKey: month, label: `${month}/${date.getFullYear()}` };
  }
  const dayIndex = String(Math.max(0, Math.floor((startOfDay(date) - baseStart) / 86400000))).padStart(3, "0");
  return { key: toDateInput(date), compareKey: dayIndex, label: date.toLocaleDateString(props.language || "pt", { day: "2-digit", month: "2-digit" }) };
}

function previousPeriodBuckets() {
  const currentStart = startOfDay(parseInputDate(startDate.value));
  const currentEnd = endOfDay(parseInputDate(endDate.value));
  const previousStart = new Date(currentStart);
  const previousEnd = new Date(currentEnd);
  if (periodMode.value === "year") {
    previousStart.setFullYear(currentStart.getFullYear() - 1);
    previousEnd.setFullYear(currentEnd.getFullYear() - 1);
  } else if (periodMode.value === "month") {
    previousStart.setMonth(currentStart.getMonth() - 1);
    previousEnd.setMonth(currentEnd.getMonth() - 1);
  } else if (periodMode.value === "week") {
    previousStart.setDate(currentStart.getDate() - 7);
    previousEnd.setDate(currentEnd.getDate() - 7);
  } else {
    const days = Math.max(1, Math.round((currentEnd - currentStart) / 86400000) + 1);
    previousStart.setDate(currentStart.getDate() - days);
    previousEnd.setDate(currentEnd.getDate() - days);
  }
  const map = new Map();
  allRecords.value.forEach(record => {
    const closedAt = new Date(record.closedAt || record.createdAt || 0);
    if (closedAt < previousStart || closedAt > previousEnd) return;
    const key = chartKey(record.closedAt, previousStart);
    const compareKey = key.compareKey || key.key;
    map.set(compareKey, (map.get(compareKey) || 0) + record.totalAmount);
  });
  return map;
}

function normalizeCurrency(currency) {
  return String(currency || props.restaurant?.currency || "BRL").trim().toUpperCase();
}

function getRecordCurrency(record) {
  return normalizeCurrency(record?.currency || props.restaurant?.currency || "BRL");
}

function getRestaurantCurrency() {
  return normalizeCurrency(props.restaurant?.currency || "BRL");
}

function getRecordUsdTotal(record) {
  if (!record) return 0;
  const itemTotal = (record.items || []).reduce((sum, item) => sum + Number(item.usdApproxAmount || item.totalUSD || 0), 0);
  if (itemTotal > 0) return itemTotal;
  const textUsd = extractUsdAmount(record.total || record.bill || record.totalText || "");
  if (textUsd > 0) return textUsd;
  const currency = getRecordCurrency(record);
  return currency === "USD" ? Number(record.totalAmount || 0) : convertToUsd(record.totalAmount, currency);
}

function extractUsdAmount(value) {
  const raw = String(value || "");
  const match = raw.match(/(?:US\$|USD)\s*([\d.,]+)/i);
  return match ? parseBillAmount(match[1]) : 0;
}

function convertToUsd(value, sourceCurrency) {
  const currency = normalizeCurrency(sourceCurrency);
  if (currency === "USD") return Number(value || 0);
  return convertAmount(Number(value || 0), currency, "USD", exchangeRates.value || {});
}

function formatMoney(value, currency = props.restaurant?.currency || "BRL") {
  try {
    return formatCurrency(Number(value || 0), normalizeCurrency(currency), reportLanguage() || undefined);
  } catch {
    return `${normalizeCurrency(currency)} ${Number(value || 0).toFixed(2)}`;
  }
}

function convertToRestaurantCurrency(value, sourceCurrency) {
  const targetCurrency = getRestaurantCurrency();
  const currency = normalizeCurrency(sourceCurrency);
  if (currency === targetCurrency) return Number(value || 0);
  return convertAmount(Number(value || 0), currency, targetCurrency, exchangeRates.value || {});
}

function formatBackofficeCurrency(restaurantAmount, usdAmount) {
  const restaurantCurrency = getRestaurantCurrency();
  const base = formatMoney(restaurantAmount, restaurantCurrency);
  if (restaurantCurrency === "USD") return base;
  return `${base} • ≈ ${formatMoney(usdAmount, "USD")}`;
}

function formatReportTotal(value, record) {
  const sourceCurrency = getRecordCurrency(record);
  const localValue = Number(value || 0);
  const usdValue = record && Number(record.totalAmount || 0) === localValue
    ? getRecordUsdTotal(record)
    : convertToUsd(localValue, sourceCurrency);
  const restaurantValue = usdValue > 0
    ? convertAmount(usdValue, "USD", getRestaurantCurrency(), exchangeRates.value || {})
    : convertToRestaurantCurrency(localValue, sourceCurrency);
  return formatBackofficeCurrency(restaurantValue, usdValue);
}

function formatReportAggregate(total, records = []) {
  const sourceCurrency = normalizeCurrency(records[0]?.currency || props.restaurant?.currency || "BRL");
  const usdTotal = records.length
    ? records.reduce((sum, record) => sum + getRecordUsdTotal(record), 0)
    : convertToUsd(total, sourceCurrency);
  const restaurantTotal = usdTotal > 0
    ? convertAmount(usdTotal, "USD", getRestaurantCurrency(), exchangeRates.value || {})
    : convertToRestaurantCurrency(total, sourceCurrency);
  return formatBackofficeCurrency(restaurantTotal, usdTotal);
}

function formatReportItem(item, field) {
  const localValue = field === "unit" ? item.unit : item.total;
  const usdValue = field === "unit" ? item.usdUnit : item.usdTotal;
  const restaurantValue = usdValue > 0
    ? convertAmount(usdValue, "USD", getRestaurantCurrency(), exchangeRates.value || {})
    : convertToRestaurantCurrency(localValue, item.currency);
  return formatBackofficeCurrency(restaurantValue, usdValue || convertToUsd(localValue, item.currency));
}

function formatDateTime(value) {
  if (!value) return "-";
  try {
    return new Intl.DateTimeFormat(reportLanguage() || "pt", { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
  } catch {
    return String(value).slice(0, 16);
  }
}

function normalizeSearch(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function isCounterRecord(record) {
  const waiterId = normalizeSearch(record.waiterId || "");
  const waiter = normalizeSearch(record.waiter || record.waiterName || "");
  return waiterId.includes("counter")
    || waiterId.includes("balcao")
    || waiter === "balcao"
    || waiter === "balcao geral"
    || waiter === "general counter"
    || waiter === normalizeSearch(rt("counter"));
}

function openSelector(mode) {
  selectorMode.value = mode;
  selectorOpen.value = true;
}

function closeSelector() {
  selectorOpen.value = false;
}

function openDrill(option) {
  drillMode.value = selectorMode.value;
  drillOption.value = option;
  selectorOpen.value = false;
  drillOpen.value = true;
}

function closeDrill() {
  drillOpen.value = false;
  drillOption.value = null;
}

function openCommandList(card) {
  commandListTitle.value = card.title;
  commandListRecords.value = [...card.records].sort((a, b) => new Date(b.closedAt || 0) - new Date(a.closedAt || 0));
  commandListOpen.value = true;
}

function closeCommandList() {
  commandListOpen.value = false;
  commandListTitle.value = "";
  commandListRecords.value = [];
}

function openCommandDetail(record) {
  selectedCommand.value = record;
}

function scrollDrillCarousel(direction) {
  const carousel = drillCarouselRef.value;
  if (!carousel) return;
  carousel.scrollBy({
    left: direction * Math.max(220, carousel.clientWidth * 0.72),
    behavior: "smooth"
  });
}

async function loadServerRecords() {
  loading.value = true;
  errorMessage.value = "";
  try {
    serverRecords.value = await fetchClosedCommandRecords();
  } catch (error) {
    errorMessage.value = error?.message || rt("reportLoadError");
  } finally {
    loading.value = false;
  }
}

async function loadWaiters() {
  try {
    await syncAdminUsersFromApi();
  } catch {}
  registeredWaiters.value = readWaiterUsers();
}

async function loadExchangeRates() {
  try {
    const response = await fetch("/api/exchange-rates", { cache: "no-store" });
    const data = await response.json();
    exchangeRates.value = data?.rates || {};
  } catch {
    exchangeRates.value = {};
  }
}

watch([startDate, endDate], () => {
  closeDrill();
  closeCommandList();
  selectedCommand.value = null;
});

onMounted(() => {
  loadServerRecords();
  loadWaiters();
  loadExchangeRates();
});
</script>


