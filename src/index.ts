/**
 * Gappy Tourist Info Widget - Entry Point
 * Gappy観光情報ウィジェット - エントリーポイント
 *
 * This file exposes the widget as a global API for embedding in any website
 * このファイルは、任意のWebサイトに埋め込むためのグローバルAPIとしてウィジェットを公開します
 *
 * Usage on a tourist information website:
 * 観光案内サイトでの使用方法:
 *
 * <div id="gappy-widget"></div>
 * <script src="path/to/gappy-tourist-info-widget.js"></script>
 * <script>
 *   GappyTouristInfoWidget.mount("#gappy-widget", {
 *     siteId: "shibuya-tourist-office",
 *     areaCode: "shibuya",
 *     lat: 35.6591,
 *     lng: 139.7004,
 *     stayType: "day_trip",
 *     travelerProfile: "couple",
 *     remainingHours: 3,
 *     includeFreeOptions: true,
 *     maxWalkingMinutes: 20,
 *     theme: "light",
 *     lang: "en"
 *   });
 * </script>
 */

import "./ui/styles.css";
import { renderTouristInfoWidget } from "./ui/WidgetRoot";
import type {
  GappyTouristInfoWidgetApi,
  GappyTouristInfoWidgetMountOptions,
} from "./types";

/**
 * Create the public API object
 * パブリックAPIオブジェクトを作成
 */
const api: GappyTouristInfoWidgetApi = {
  /**
   * Mount the widget into a target element
   * ターゲット要素にウィジェットをマウント
   *
   * @param target - CSS selector string or HTMLElement
   * @param options - Configuration options for the widget
   *
   * Example:
   * GappyTouristInfoWidget.mount("#my-widget", {
   *   areaCode: "shibuya",
   *   stayType: "day_trip",
   *   remainingHours: 2
   * });
   */
  mount(target, options = {}) {
    // Find the target element
    // ターゲット要素を見つける
    const el =
      typeof target === "string"
        ? (document.querySelector(target) as HTMLElement | null)
        : target;

    // Error handling if element not found
    // 要素が見つからない場合のエラー処理
    if (!el) {
      console.error(
        "[GappyTouristInfoWidget] Container element not found:",
        target
      );
      console.error(
        "[GappyTouristInfoWidget] コンテナ要素が見つかりません:",
        target
      );
      return;
    }

    // Log mount for debugging (can be removed in production)
    // デバッグ用のマウントログ（本番環境では削除可能）
    if (options.siteId) {
      console.log(
        `[GappyTouristInfoWidget] Mounting widget for site: ${options.siteId}`
      );
    }

    // Render the widget
    // ウィジェットをレンダリング
    try {
      renderTouristInfoWidget(el, options);
    } catch (error) {
      console.error("[GappyTouristInfoWidget] Error rendering widget:", error);
      console.error(
        "[GappyTouristInfoWidget] ウィジェットのレンダリングエラー:",
        error
      );
    }
  },
};

/**
 * Attach to window object for browser usage
 * ブラウザ使用のためにwindowオブジェクトにアタッチ
 *
 * This makes the widget available as window.GappyTouristInfoWidget
 * これにより、ウィジェットがwindow.GappyTouristInfoWidgetとして利用可能になります
 */
if (typeof window !== "undefined") {
  window.GappyTouristInfoWidget = api;

  // Log successful initialization
  // 初期化成功のログ
  console.log(
    "[GappyTouristInfoWidget] Widget API initialized and ready to use"
  );
  console.log(
    "[GappyTouristInfoWidget] ウィジェットAPIが初期化され、使用可能になりました"
  );
}

/**
 * Also export for module usage (if needed)
 * モジュール使用のためのエクスポート（必要な場合）
 */
export default api;

/**
 * Export types for TypeScript users
 * TypeScriptユーザー向けに型をエクスポート
 */
export type {
  GappyTouristInfoWidgetApi,
  GappyTouristInfoWidgetMountOptions,
  StayType,
  TravelerProfile,
  Theme,
  Language,
} from "./types";
