# Gappy Tourist Info Site Widget

**Demo embeddable widget for tourist information websites to recommend nearby gap-time activities based on area and stay type.**

観光協会・観光案内サイト向けに、現在地や滞在タイプに応じたスキマ時間のおすすめアクティビティを表示する埋め込みウィジェットのデモです。

---

## 📋 Table of Contents | 目次

- [Overview](#overview)
- [Quick Start (For Developers)](#quick-start-for-developers)
- [How to Embed (For Tourist Info Sites)](#how-to-embed-for-tourist-info-sites)
- [Configuration Options](#configuration-options)
- [Customization](#customization)
- [Architecture](#architecture)
- [Development](#development)
- [License](#license)

---

## 🎯 Overview

This repository contains a production-ready demo of an embeddable widget designed for **tourist information websites** and **Destination Management Organizations (DMOs)**. The widget recommends nearby gap-time activities based on:

- **Current area** (city/ward/region or GPS coordinates)
- **Stay type** (day trip, overnight, multi-night, business, family vacation, etc.)
- **Available time** (remaining hours or specific gap window)
- **Traveler profile** (solo, couple, family, etc.)

### Key Features

✅ **Drop-in embeddable** - Just 1-2 lines of JavaScript
✅ **No framework required** - Works on any HTML page (WordPress, static sites, CMS, etc.)
✅ **Zero dependencies** - Completely standalone browser bundle
✅ **Light & dark themes** - Matches your site's design
✅ **Bilingual ready** - English and Japanese UI
✅ **Mobile responsive** - Works on all devices
✅ **Production-ready** - Clean TypeScript codebase with proper architecture

---

## 🚀 Quick Start (For Developers)

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Tourist-Info-Site-Widget-B03

# Install dependencies
npm install

# Start development server
npm run dev
```

The demo page will open automatically at `http://localhost:5173/demo/index.html`.

### Build for Production

```bash
# Build the widget bundle
npm run build

# Preview the built version
npm run preview
```

The compiled widget will be in `dist/` (both `gappy-tourist-info-widget.js` and `style.css`).

---

## 🌐 How to Embed (For Tourist Info Sites)

### Integration is simple - just 3 steps:

#### Step 1: Add a container element

```html
<div id="gappy-tourist-widget"></div>
```

#### Step 2: Include the widget files (CSS + JS)

```html
<link rel="stylesheet" href="path/to/style.css">
<script src="path/to/gappy-tourist-info-widget.js"></script>
```

#### Step 3: Mount the widget with your configuration

```html
<script>
  GappyTouristInfoWidget.mount("#gappy-tourist-widget", {
    siteId: "shibuya-tourist-office",
    areaCode: "shibuya",
    lat: 35.6591,
    lng: 139.7004,
    stayType: "day_trip",
    travelerProfile: "couple",
    remainingHours: 3,
    includeFreeOptions: true,
    maxWalkingMinutes: 20,
    theme: "light",
    lang: "en",
  });
</script>
```

### Complete Example

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Tourist Info Site</title>
</head>
<body>
  <h1>Welcome to Shibuya</h1>

  <!-- Widget container -->
  <div id="gappy-tourist-widget"></div>

  <!-- Widget files -->
  <link rel="stylesheet" href="https://your-cdn.com/style.css">
  <script src="https://your-cdn.com/gappy-tourist-info-widget.js"></script>

  <!-- Initialize widget -->
  <script>
    GappyTouristInfoWidget.mount("#gappy-tourist-widget", {
      areaCode: "shibuya",
      stayType: "day_trip",
      remainingHours: 2,
      theme: "light",
      lang: "en",
    });
  </script>
</body>
</html>
```

**That's it!** No build tools, no npm, no React/Vue required on your website.

---

## ⚙️ Configuration Options

### All available options:

```typescript
{
  // === Identification & Location ===

  siteId?: string;
  // Unique ID for your tourist info site (optional)
  // Example: "shibuya-tourist-office"

  areaCode?: string;
  // Area code for the location (recommended)
  // Example: "shibuya", "asakusa", "osaka-namba"

  lat?: number;
  // Latitude of the current location (optional, but recommended with lng)
  // Example: 35.6591

  lng?: number;
  // Longitude of the current location (optional, but recommended with lat)
  // Example: 139.7004

  // === Stay Context ===

  stayType?: "day_trip" | "one_night" | "multi_night" | "business" | "family" | "long_stay";
  // Type of visitor stay (default: "day_trip")

  travelerProfile?: "solo" | "couple" | "friends" | "family_with_kids" | "senior";
  // Traveler composition (default: "couple")

  remainingHours?: number;
  // Remaining hours available today (optional)
  // Example: 2.5

  gapMinutes?: number;
  // Alternative: specific gap window in minutes (optional)
  // Example: 90

  // === Preferences / Filters ===

  includeFreeOptions?: boolean;
  // Prioritize free or low-cost activities (default: false)

  maxWalkingMinutes?: number;
  // Maximum walking distance in minutes (optional)
  // Example: 15

  // === UI Configuration ===

  theme?: "light" | "dark";
  // Color theme (default: "light")

  maxActivities?: number;
  // Maximum number of activities to display (default: 6)

  lang?: "en" | "ja";
  // UI language (default: "en")
}
```

### Minimal Configuration

Only **area identification** is required (either `areaCode` or both `lat` and `lng`):

```javascript
// Minimal with area code
GappyTouristInfoWidget.mount("#widget", {
  areaCode: "shibuya"
});

// Minimal with coordinates
GappyTouristInfoWidget.mount("#widget", {
  lat: 35.6591,
  lng: 139.7004
});
```

All other options have sensible defaults.

---

## 🎨 Customization

### Adjusting Widget Width

The widget adapts to its container. Control the width with CSS:

```css
#gappy-tourist-widget {
  max-width: 600px;
  margin: 0 auto;
}
```

### Custom Styling

All widget styles are scoped under `.gappy-tourist-info-widget` to avoid conflicts. You can override specific styles:

```css
.gappy-tourist-info-widget {
  border-radius: 16px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.gappy-widget-title {
  color: #your-brand-color;
}
```

### Dynamic Configuration

You can determine configuration options dynamically based on user input or session data:

```javascript
// Example: Determine stay type from a form
const stayTypeSelect = document.getElementById("stay-type");
const selectedStayType = stayTypeSelect.value;

GappyTouristInfoWidget.mount("#gappy-tourist-widget", {
  areaCode: "shibuya",
  stayType: selectedStayType,
  remainingHours: calculateRemainingHours(), // Your custom function
  lang: navigator.language.startsWith("ja") ? "ja" : "en",
});
```

---

## 🏗️ Architecture

### Project Structure

```
gappy-tourist-info-widget/
├── src/
│   ├── index.ts                      # Entry point, exposes global API
│   ├── types.ts                      # TypeScript type definitions
│   ├── ui/
│   │   ├── WidgetRoot.ts            # DOM rendering logic (vanilla JS)
│   │   └── styles.css               # Scoped widget styles
│   └── api/
│       └── mockTouristActivities.ts # Mock data & filtering logic
├── demo/
│   └── index.html                   # Demo tourist info site
├── dist/
│   └── gappy-tourist-info-widget.js # Built browser bundle (after build)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Technology Stack

- **Language**: TypeScript
- **Build Tool**: Vite
- **Output Format**: IIFE (Immediately Invoked Function Expression)
- **Rendering**: Vanilla JavaScript DOM APIs (no React/Vue/framework)
- **Styling**: Plain CSS with scoped class names

### How It Works

1. **Build Process**: Vite compiles `src/index.ts` and all dependencies into a single browser bundle (`dist/gappy-tourist-info-widget.js`)

2. **Global API**: The bundle attaches `window.GappyTouristInfoWidget` with a `mount()` method

3. **Mounting**: When `mount()` is called:
   - Finds the target DOM element
   - Validates configuration
   - Filters mock activities based on parameters
   - Renders the widget using vanilla DOM APIs
   - Attaches event listeners for interactive filters

4. **Filtering**: The `findTouristActivities()` function filters activities based on:
   - Geographic proximity (if lat/lng provided)
   - Area code matching
   - Stay type compatibility
   - Time availability
   - User preferences (free options, walking distance)

5. **UI Updates**: When users interact with filters, only the activities list is re-rendered (not the entire widget)

### Production Integration Notes

**⚠️ Important**: This demo uses **mock data** stored in `src/api/mockTouristActivities.ts`.

In a production deployment:
- Replace `findTouristActivities()` with a real API call to Gappy's backend
- The backend would provide intelligent, real-time recommendations based on:
  - Live availability data
  - User behavior analytics
  - Seasonal trends
  - Real-time location data
  - Machine learning-powered personalization

Example production integration:

```typescript
// Instead of mock data:
import { TOURIST_ACTIVITIES } from './mockTouristActivities';

// Use real API:
async function findTouristActivities(params) {
  const response = await fetch('https://api.gappy.ai/v1/recommendations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return response.json();
}
```

---

## 💻 Development

### Scripts

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking only
npm run typecheck
```

### Development Workflow

1. **Edit source files** in `src/`
2. **See changes live** - Vite hot-reloads automatically
3. **Test in demo page** at `/demo/index.html`
4. **Build** when ready: `npm run build`
5. **Test production bundle**: `npm run preview`

### Adding New Features

#### Add a new activity:

Edit `src/api/mockTouristActivities.ts` and add to the `TOURIST_ACTIVITIES` array:

```typescript
{
  id: "new-activity",
  title: "New Activity",
  description: "Description here",
  areaCode: "shibuya",
  lat: 35.6591,
  lng: 139.7004,
  minDurationMinutes: 30,
  maxDurationMinutes: 60,
  category: "Sightseeing",
  isFree: true,
  suitableStayTypes: ["day_trip"],
  suitableTravelerProfiles: ["solo", "couple"],
  distanceNote: "5 min walk",
  goodFor: ["Quick visit"],
}
```

#### Modify UI:

Edit `src/ui/WidgetRoot.ts` for DOM logic or `src/ui/styles.css` for styling.

#### Add new configuration option:

1. Add to `GappyTouristInfoWidgetMountOptions` in `src/types.ts`
2. Update filtering logic in `src/api/mockTouristActivities.ts`
3. Update UI rendering in `src/ui/WidgetRoot.ts`

---

## 📄 License

MIT License

---

## 🌏 日本語セクション

### 概要

このリポジトリは、**観光案内サイト**や**DMO（観光地域づくり法人）**向けの埋め込み可能なウィジェットのデモです。以下の条件に基づいて、近くのスキマ時間アクティビティをおすすめします：

- **現在地** (市区町村・エリアコードまたはGPS座標)
- **滞在タイプ** (日帰り、1泊、複数泊、ビジネス、家族旅行など)
- **利用可能時間** (残り時間または特定のスキマ時間)
- **旅行者プロファイル** (一人旅、カップル、家族など)

### 埋め込み方法（観光案内サイト向け）

#### 3ステップで簡単に設置できます：

##### ステップ1: コンテナ要素を追加

```html
<div id="gappy-tourist-widget"></div>
```

##### ステップ2: ウィジェットスクリプトを読み込み

```html
<script src="path/to/gappy-tourist-info-widget.js"></script>
```

##### ステップ3: 設定を含めてウィジェットをマウント

```html
<script>
  GappyTouristInfoWidget.mount("#gappy-tourist-widget", {
    siteId: "shibuya-tourist-office",
    areaCode: "shibuya",
    lat: 35.6591,
    lng: 139.7004,
    stayType: "day_trip",
    travelerProfile: "couple",
    remainingHours: 3,
    includeFreeOptions: true,
    maxWalkingMinutes: 20,
    theme: "light",
    lang: "ja",  // 日本語UIの場合
  });
</script>
```

### 最小限の設定

エリアの識別情報（`areaCode` または `lat` と `lng`）のみが必須です：

```javascript
// エリアコードを使用
GappyTouristInfoWidget.mount("#widget", {
  areaCode: "shibuya"
});

// 座標を使用
GappyTouristInfoWidget.mount("#widget", {
  lat: 35.6591,
  lng: 139.7004
});
```

### 重要な注意事項

このデモは**モックデータ**を使用しています。本番環境では：
- `findTouristActivities()` 関数を実際のGappy APIへの呼び出しに置き換えてください
- APIは、リアルタイムの利用可能性、ユーザー行動分析、季節トレンドなどに基づいてインテリジェントなおすすめを提供します

---

## 🤝 Support

For questions or issues:
- Check the [demo page](demo/index.html) for a complete working example
- Review this README for configuration options
- Open an issue in this repository

---

**Built with ❤️ by Gappy**

*Making gap-time in Japan more meaningful and enjoyable for travelers.*
