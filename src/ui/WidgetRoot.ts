/**
 * Widget rendering logic using vanilla DOM APIs
 * Vanilla DOM APIを使用したウィジェットレンダリングロジック
 *
 * This file contains all the UI rendering logic without any framework dependencies
 * このファイルには、フレームワークの依存関係なしにすべてのUIレンダリングロジックが含まれています
 */

import type {
  GappyTouristInfoWidgetMountOptions,
  StayType,
  TravelerProfile,
  Language,
} from "../types";
import {
  findTouristActivities,
  type TouristActivity,
  type TouristActivityFilterParams,
} from "../api/mockTouristActivities";

/**
 * Internal widget state
 * 内部ウィジェット状態
 */
interface WidgetState {
  areaCode?: string;
  lat?: number;
  lng?: number;
  stayType: StayType;
  travelerProfile: TravelerProfile;
  remainingHours?: number;
  gapMinutes?: number;
  includeFreeOptions: boolean;
  maxWalkingMinutes?: number;
  maxActivities: number;
  lang: Language;
}

/**
 * Translation keys for UI text
 * UIテキストの翻訳キー
 */
const translations = {
  en: {
    title: "Things to do nearby for your stay",
    subtitle: "Gap-time recommendations based on your location and stay type (Demo)",
    stayTypes: {
      day_trip: "Day trip",
      one_night: "1 night",
      multi_night: "3+ nights",
      business: "Business",
      family: "Family",
      long_stay: "Long stay",
    },
    timeWindows: {
      short: "<1 hour",
      medium: "1–3 hours",
      long: "Half day",
    },
    filters: {
      stayType: "Stay type:",
      timeWindow: "Available time:",
      freeOnly: "Free / low cost only",
      nearbyOnly: "Within 15 min walk",
    },
    activityCard: {
      duration: "Duration:",
      free: "Free",
      cost: "Cost:",
      area: "Area:",
      goodFor: "Good for:",
      minutes: "min",
      hours: "hours",
    },
    empty: {
      title: "No perfect matches found",
      message: "No activities match these conditions. Try a longer time window or expand walking distance.",
    },
    error: {
      title: "Location required",
      message: "Area code or location (lat/lng) is required for recommendations.",
    },
    footer: "Powered by Gappy (tourist info demo)",
  },
  ja: {
    title: "滞在中の近くでできること",
    subtitle: "現在地と滞在タイプに合わせたスキマ時間のおすすめスポット（デモ）",
    stayTypes: {
      day_trip: "日帰り",
      one_night: "1泊",
      multi_night: "3泊以上",
      business: "ビジネス",
      family: "家族旅行",
      long_stay: "長期滞在",
    },
    timeWindows: {
      short: "1時間未満",
      medium: "1～3時間",
      long: "半日",
    },
    filters: {
      stayType: "滞在タイプ:",
      timeWindow: "利用可能時間:",
      freeOnly: "無料・低コストのみ",
      nearbyOnly: "徒歩15分以内",
    },
    activityCard: {
      duration: "所要時間:",
      free: "無料",
      cost: "費用:",
      area: "エリア:",
      goodFor: "こんな人におすすめ:",
      minutes: "分",
      hours: "時間",
    },
    empty: {
      title: "条件に合うコンテンツが見つかりませんでした",
      message: "これらの条件に一致するアクティビティはありません。時間帯や徒歩時間の条件を広げて再検索してください。",
    },
    error: {
      title: "位置情報が必要です",
      message: "おすすめを表示するには、エリアコードまたは位置情報（緯度経度）が必要です。",
    },
    footer: "Powered by Gappy（観光情報デモ）",
  },
};

/**
 * Main widget rendering function
 * メインウィジェットレンダリング関数
 *
 * @param container - DOM element to render into
 * @param options - Widget configuration options
 */
export function renderTouristInfoWidget(
  container: HTMLElement,
  options: GappyTouristInfoWidgetMountOptions
): void {
  // Initialize state with defaults
  // デフォルト値で状態を初期化
  const state: WidgetState = {
    areaCode: options.areaCode,
    lat: options.lat,
    lng: options.lng,
    stayType: options.stayType || "day_trip",
    travelerProfile: options.travelerProfile || "couple",
    remainingHours: options.remainingHours,
    gapMinutes: options.gapMinutes,
    includeFreeOptions: options.includeFreeOptions || false,
    maxWalkingMinutes: options.maxWalkingMinutes,
    maxActivities: options.maxActivities || 6,
    lang: options.lang || "en",
  };

  // Validate location data
  // 位置情報データを検証
  if (!state.areaCode && (state.lat === undefined || state.lng === undefined)) {
    renderError(container, state, options.theme || "light");
    return;
  }

  // Clear container and create root element
  // コンテナをクリアしてルート要素を作成
  container.innerHTML = "";

  const root = document.createElement("div");
  root.className = `gappy-tourist-info-widget gappy-tourist-info-widget--${options.theme || "light"}`;

  // Render all sections
  // すべてのセクションをレンダリング
  root.appendChild(createHeader(state));
  root.appendChild(createFilters(state, (newState) => {
    state.stayType = newState.stayType;
    state.gapMinutes = newState.gapMinutes;
    state.includeFreeOptions = newState.includeFreeOptions;
    state.maxWalkingMinutes = newState.maxWalkingMinutes;
    refreshActivities(root, state);
  }));
  root.appendChild(createActivitiesList(state));
  root.appendChild(createFooter(state));

  container.appendChild(root);
}

/**
 * Create header section
 * ヘッダーセクションを作成
 */
function createHeader(state: WidgetState): HTMLElement {
  const t = translations[state.lang];
  const header = document.createElement("div");
  header.className = "gappy-widget-header";

  const title = document.createElement("h2");
  title.className = "gappy-widget-title";
  title.textContent = t.title;

  const subtitle = document.createElement("p");
  subtitle.className = "gappy-widget-subtitle";
  subtitle.textContent = t.subtitle;

  const description = document.createElement("p");
  description.className = "gappy-widget-description";
  description.textContent = generateDescription(state);

  header.appendChild(title);
  header.appendChild(subtitle);
  header.appendChild(description);

  return header;
}

/**
 * Generate dynamic description based on state
 * 状態に基づいて動的な説明を生成
 */
function generateDescription(state: WidgetState): string {
  const stayTypeText = translations[state.lang].stayTypes[state.stayType];
  const areaText = state.areaCode ? state.areaCode.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "this area";
  const timeText = state.remainingHours
    ? `~${state.remainingHours} ${state.remainingHours === 1 ? "hour" : "hours"} left`
    : state.gapMinutes
      ? `~${state.gapMinutes} minutes available`
      : "";

  if (state.lang === "ja") {
    return `${areaText}で${stayTypeText}、${timeText ? timeText + "の" : ""}スキマ時間におすすめのスポット`;
  }

  return `You're on a ${stayTypeText.toLowerCase()} in ${areaText}${timeText ? ` with ${timeText}` : ""}.`;
}

/**
 * Create filters section
 * フィルターセクションを作成
 */
function createFilters(
  state: WidgetState,
  onChange: (newState: WidgetState) => void
): HTMLElement {
  const t = translations[state.lang];
  const filters = document.createElement("div");
  filters.className = "gappy-widget-filters";

  // Stay type selector
  // 滞在タイプセレクター
  const stayTypeGroup = document.createElement("div");
  stayTypeGroup.className = "gappy-filter-group";

  const stayTypeLabel = document.createElement("label");
  stayTypeLabel.className = "gappy-filter-label";
  stayTypeLabel.textContent = t.filters.stayType;

  const stayTypeButtons = document.createElement("div");
  stayTypeButtons.className = "gappy-filter-buttons";

  const stayTypes: StayType[] = ["day_trip", "one_night", "multi_night", "business", "family"];
  stayTypes.forEach((type) => {
    const btn = document.createElement("button");
    btn.className = `gappy-filter-btn ${state.stayType === type ? "gappy-filter-btn--active" : ""}`;
    btn.textContent = t.stayTypes[type];
    btn.onclick = () => {
      state.stayType = type;
      onChange(state);
    };
    stayTypeButtons.appendChild(btn);
  });

  stayTypeGroup.appendChild(stayTypeLabel);
  stayTypeGroup.appendChild(stayTypeButtons);

  // Time window chips
  // 時間帯チップ
  const timeGroup = document.createElement("div");
  timeGroup.className = "gappy-filter-group";

  const timeLabel = document.createElement("label");
  timeLabel.className = "gappy-filter-label";
  timeLabel.textContent = t.filters.timeWindow;

  const timeButtons = document.createElement("div");
  timeButtons.className = "gappy-filter-buttons";

  const timeWindows = [
    { label: t.timeWindows.short, minutes: 60 },
    { label: t.timeWindows.medium, minutes: 180 },
    { label: t.timeWindows.long, minutes: 360 },
  ];

  timeWindows.forEach((window) => {
    const btn = document.createElement("button");
    btn.className = `gappy-filter-btn ${state.gapMinutes === window.minutes ? "gappy-filter-btn--active" : ""}`;
    btn.textContent = window.label;
    btn.onclick = () => {
      state.gapMinutes = window.minutes;
      state.remainingHours = undefined;
      onChange(state);
    };
    timeButtons.appendChild(btn);
  });

  timeGroup.appendChild(timeLabel);
  timeGroup.appendChild(timeButtons);

  // Toggle options
  // トグルオプション
  const togglesGroup = document.createElement("div");
  togglesGroup.className = "gappy-filter-toggles";

  // Free options toggle
  // 無料オプショントグル
  const freeToggle = document.createElement("label");
  freeToggle.className = "gappy-filter-toggle";

  const freeCheckbox = document.createElement("input");
  freeCheckbox.type = "checkbox";
  freeCheckbox.checked = state.includeFreeOptions;
  freeCheckbox.onchange = () => {
    state.includeFreeOptions = freeCheckbox.checked;
    onChange(state);
  };

  const freeLabel = document.createElement("span");
  freeLabel.textContent = t.filters.freeOnly;

  freeToggle.appendChild(freeCheckbox);
  freeToggle.appendChild(freeLabel);

  // Nearby toggle
  // 近距離トグル
  const nearbyToggle = document.createElement("label");
  nearbyToggle.className = "gappy-filter-toggle";

  const nearbyCheckbox = document.createElement("input");
  nearbyCheckbox.type = "checkbox";
  nearbyCheckbox.checked = state.maxWalkingMinutes === 15;
  nearbyCheckbox.onchange = () => {
    state.maxWalkingMinutes = nearbyCheckbox.checked ? 15 : undefined;
    onChange(state);
  };

  const nearbyLabel = document.createElement("span");
  nearbyLabel.textContent = t.filters.nearbyOnly;

  nearbyToggle.appendChild(nearbyCheckbox);
  nearbyToggle.appendChild(nearbyLabel);

  togglesGroup.appendChild(freeToggle);
  togglesGroup.appendChild(nearbyToggle);

  filters.appendChild(stayTypeGroup);
  filters.appendChild(timeGroup);
  filters.appendChild(togglesGroup);

  return filters;
}

/**
 * Create activities list section
 * アクティビティリストセクションを作成
 */
function createActivitiesList(state: WidgetState): HTMLElement {
  const container = document.createElement("div");
  container.className = "gappy-activities-container";

  const activities = getFilteredActivities(state);

  if (activities.length === 0) {
    container.appendChild(createEmptyState(state));
  } else {
    const list = document.createElement("div");
    list.className = "gappy-activities-list";

    activities.forEach((activity) => {
      list.appendChild(createActivityCard(activity, state));
    });

    container.appendChild(list);
  }

  return container;
}

/**
 * Create individual activity card
 * 個別アクティビティカードを作成
 */
function createActivityCard(activity: TouristActivity, state: WidgetState): HTMLElement {
  const t = translations[state.lang];
  const card = document.createElement("div");
  card.className = "gappy-activity-card";

  // Title
  // タイトル
  const title = document.createElement("h3");
  title.className = "gappy-activity-title";
  title.textContent = activity.title;

  // Description
  // 説明
  const description = document.createElement("p");
  description.className = "gappy-activity-description";
  description.textContent = activity.description;

  // Meta info row
  // メタ情報行
  const metaRow = document.createElement("div");
  metaRow.className = "gappy-activity-meta";

  // Duration
  // 所要時間
  const duration = document.createElement("span");
  duration.className = "gappy-activity-duration";
  const durationText = formatDuration(activity.minDurationMinutes, activity.maxDurationMinutes, state.lang);
  duration.innerHTML = `<strong>${t.activityCard.duration}</strong> ${durationText}`;

  // Cost
  // 費用
  const cost = document.createElement("span");
  cost.className = "gappy-activity-cost";
  if (activity.isFree) {
    cost.innerHTML = `<strong>${t.activityCard.free}</strong>`;
    cost.classList.add("gappy-activity-cost--free");
  } else if (activity.approxPriceYen) {
    cost.innerHTML = `<strong>${t.activityCard.cost}</strong> ¥${activity.approxPriceYen.toLocaleString()}`;
  }

  metaRow.appendChild(duration);
  if (cost.innerHTML) {
    metaRow.appendChild(cost);
  }

  // Area info
  // エリア情報
  const area = document.createElement("div");
  area.className = "gappy-activity-area";
  area.innerHTML = `<strong>${t.activityCard.area}</strong> ${activity.distanceNote}`;

  // Good for tags
  // おすすめタグ
  const goodForContainer = document.createElement("div");
  goodForContainer.className = "gappy-activity-goodfor";

  const goodForLabel = document.createElement("strong");
  goodForLabel.textContent = t.activityCard.goodFor;
  goodForContainer.appendChild(goodForLabel);

  const tagsContainer = document.createElement("div");
  tagsContainer.className = "gappy-activity-tags";

  activity.goodFor.forEach((tag) => {
    const tagEl = document.createElement("span");
    tagEl.className = "gappy-activity-tag";
    tagEl.textContent = tag;
    tagsContainer.appendChild(tagEl);
  });

  goodForContainer.appendChild(tagsContainer);

  // Assemble card
  // カードを組み立てる
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(metaRow);
  card.appendChild(area);
  card.appendChild(goodForContainer);

  return card;
}

/**
 * Format duration text
 * 所要時間テキストをフォーマット
 */
function formatDuration(minMinutes: number, maxMinutes: number, lang: Language): string {
  const t = translations[lang];

  if (minMinutes >= 60 || maxMinutes >= 60) {
    const minHours = Math.floor(minMinutes / 60);
    const maxHours = Math.floor(maxMinutes / 60);
    if (minHours === maxHours) {
      return `${minHours} ${t.activityCard.hours}`;
    }
    return `${minHours}–${maxHours} ${t.activityCard.hours}`;
  }

  return `${minMinutes}–${maxMinutes} ${t.activityCard.minutes}`;
}

/**
 * Create empty state
 * 空の状態を作成
 */
function createEmptyState(state: WidgetState): HTMLElement {
  const t = translations[state.lang];
  const empty = document.createElement("div");
  empty.className = "gappy-widget-empty";

  const title = document.createElement("h3");
  title.textContent = t.empty.title;

  const message = document.createElement("p");
  message.textContent = t.empty.message;

  empty.appendChild(title);
  empty.appendChild(message);

  return empty;
}

/**
 * Create error state
 * エラー状態を作成
 */
function renderError(container: HTMLElement, state: WidgetState, theme: string): void {
  const t = translations[state.lang];
  container.innerHTML = "";

  const root = document.createElement("div");
  root.className = `gappy-tourist-info-widget gappy-tourist-info-widget--${theme}`;

  const error = document.createElement("div");
  error.className = "gappy-widget-error";

  const title = document.createElement("h3");
  title.textContent = t.error.title;

  const message = document.createElement("p");
  message.textContent = t.error.message;

  error.appendChild(title);
  error.appendChild(message);
  root.appendChild(error);

  container.appendChild(root);
}

/**
 * Create footer
 * フッターを作成
 */
function createFooter(state: WidgetState): HTMLElement {
  const t = translations[state.lang];
  const footer = document.createElement("div");
  footer.className = "gappy-widget-footer";

  const text = document.createElement("p");
  text.textContent = t.footer;

  footer.appendChild(text);

  return footer;
}

/**
 * Get filtered activities based on current state
 * 現在の状態に基づいてフィルタリングされたアクティビティを取得
 */
function getFilteredActivities(state: WidgetState): TouristActivity[] {
  const params: TouristActivityFilterParams = {
    areaCode: state.areaCode,
    lat: state.lat,
    lng: state.lng,
    stayType: state.stayType,
    travelerProfile: state.travelerProfile,
    remainingHours: state.remainingHours,
    gapMinutes: state.gapMinutes,
    includeFreeOptions: state.includeFreeOptions,
    maxWalkingMinutes: state.maxWalkingMinutes,
    maxActivities: state.maxActivities,
  };

  return findTouristActivities(params);
}

/**
 * Refresh only the activities section without re-rendering the entire widget
 * ウィジェット全体を再レンダリングせずにアクティビティセクションのみを更新
 */
function refreshActivities(root: HTMLElement, state: WidgetState): void {
  const container = root.querySelector(".gappy-activities-container");
  if (!container) return;

  const newContainer = createActivitiesList(state);
  container.replaceWith(newContainer);

  // Update description
  // 説明を更新
  const description = root.querySelector(".gappy-widget-description");
  if (description) {
    description.textContent = generateDescription(state);
  }

  // Update active filter button states
  // アクティブフィルターボタンの状態を更新
  const stayTypeButtons = root.querySelectorAll(".gappy-filter-group:first-child .gappy-filter-btn");
  stayTypeButtons.forEach((btn, index) => {
    const stayTypes: StayType[] = ["day_trip", "one_night", "multi_night", "business", "family"];
    if (stayTypes[index] === state.stayType) {
      btn.classList.add("gappy-filter-btn--active");
    } else {
      btn.classList.remove("gappy-filter-btn--active");
    }
  });

  const timeButtons = root.querySelectorAll(".gappy-filter-group:nth-child(2) .gappy-filter-btn");
  timeButtons.forEach((btn, index) => {
    const timeWindows = [60, 180, 360];
    if (timeWindows[index] === state.gapMinutes) {
      btn.classList.add("gappy-filter-btn--active");
    } else {
      btn.classList.remove("gappy-filter-btn--active");
    }
  });
}
