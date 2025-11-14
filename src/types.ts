/**
 * Type definitions for Gappy Tourist Info Widget
 * Gappy観光情報ウィジェットの型定義
 */

/**
 * Stay type - indicates the visitor's accommodation pattern
 * 滞在タイプ - 訪問者の宿泊パターンを示す
 */
export type StayType =
  | "day_trip"      // 日帰り
  | "one_night"     // 1泊
  | "multi_night"   // 複数泊
  | "business"      // ビジネス出張
  | "family"        // 家族旅行
  | "long_stay";    // 長期滞在

/**
 * Traveler profile - indicates the visitor composition
 * 旅行者プロファイル - 訪問者の構成を示す
 */
export type TravelerProfile =
  | "solo"              // 一人旅
  | "couple"            // カップル
  | "friends"           // 友人同士
  | "family_with_kids"  // 子連れ家族
  | "senior";           // シニア

/**
 * UI theme
 * UIテーマ
 */
export type Theme = "light" | "dark";

/**
 * Supported languages
 * サポート言語
 */
export type Language = "en" | "ja";

/**
 * Configuration options for mounting the widget
 * ウィジェットをマウントする際の設定オプション
 */
export interface GappyTouristInfoWidgetMountOptions {
  // === Identification & Location ===
  // 識別情報と位置情報

  /**
   * Unique ID for the tourist info site
   * 観光案内サイトの固有ID
   */
  siteId?: string;

  /**
   * Area code (e.g., "shibuya", "asakusa", "osaka-namba")
   * エリアコード（例: "shibuya", "asakusa", "osaka-namba"）
   */
  areaCode?: string;

  /**
   * Latitude of the current location
   * 現在地の緯度
   */
  lat?: number;

  /**
   * Longitude of the current location
   * 現在地の経度
   */
  lng?: number;

  // === Stay Context ===
  // 滞在コンテキスト

  /**
   * Type of stay (day trip, overnight, etc.)
   * 滞在タイプ（日帰り、宿泊など）
   */
  stayType?: StayType;

  /**
   * Traveler profile (solo, couple, family, etc.)
   * 旅行者プロファイル（一人旅、カップル、家族など）
   */
  travelerProfile?: TravelerProfile;

  /**
   * Remaining hours available for activities today
   * 本日の残り時間（時間単位）
   */
  remainingHours?: number;

  /**
   * Alternative: gap window in minutes
   * 代替: スキマ時間（分単位）
   */
  gapMinutes?: number;

  // === Preferences / Filters ===
  // 設定 / フィルター

  /**
   * Include free or low-cost options
   * 無料または低コストのオプションを含める
   */
  includeFreeOptions?: boolean;

  /**
   * Maximum walking distance in minutes
   * 最大徒歩時間（分単位）
   */
  maxWalkingMinutes?: number;

  // === UI Configuration ===
  // UI設定

  /**
   * Theme: light or dark
   * テーマ: ライトまたはダーク
   */
  theme?: Theme;

  /**
   * Maximum number of activities to display
   * 表示する最大アクティビティ数
   */
  maxActivities?: number;

  /**
   * Language for UI
   * UI言語
   */
  lang?: Language;
}

/**
 * Public API exposed as window.GappyTouristInfoWidget
 * window.GappyTouristInfoWidgetとして公開されるパブリックAPI
 */
export interface GappyTouristInfoWidgetApi {
  /**
   * Mount the widget into a DOM element
   * ウィジェットをDOM要素にマウントする
   *
   * @param selectorOrElement - CSS selector or HTMLElement
   * @param options - Configuration options
   */
  mount(
    selectorOrElement: string | HTMLElement,
    options?: GappyTouristInfoWidgetMountOptions
  ): void;
}

/**
 * Global type declaration for window object
 * windowオブジェクトのグローバル型宣言
 */
declare global {
  interface Window {
    GappyTouristInfoWidget: GappyTouristInfoWidgetApi;
  }
}
