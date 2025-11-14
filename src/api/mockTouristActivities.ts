/**
 * Mock tourist activities data and filtering logic
 * モック観光アクティビティデータとフィルタリングロジック
 *
 * In production, this would be replaced by real API calls to Gappy's backend
 * 本番環境では、GappyのバックエンドAPIへの実際の呼び出しに置き換えられます
 */

import type { StayType, TravelerProfile } from "../types";

/**
 * Tourist activity category
 * 観光アクティビティのカテゴリ
 */
export type TouristActivityCategory =
  | "Sightseeing"  // 観光
  | "Culture"      // 文化体験
  | "Food"         // グルメ
  | "Shopping"     // ショッピング
  | "Nature"       // 自然
  | "Family";      // ファミリー向け

/**
 * Tourist activity data structure
 * 観光アクティビティのデータ構造
 */
export interface TouristActivity {
  id: string;
  title: string;
  description: string;
  areaCode: string;
  lat: number;
  lng: number;
  minDurationMinutes: number;
  maxDurationMinutes: number;
  category: TouristActivityCategory;
  isFree: boolean;
  approxPriceYen?: number;
  suitableStayTypes: StayType[];
  suitableTravelerProfiles: TravelerProfile[];
  distanceNote: string; // e.g., "5 min walk", "2 stops by train"
  goodFor: string[];    // e.g., "First-time visitors", "Families with kids"
}

/**
 * Mock tourist activities database
 * モック観光アクティビティデータベース
 *
 * NOTE: In production, this data would come from Gappy's API
 * 注: 本番環境では、このデータはGappyのAPIから取得されます
 */
export const TOURIST_ACTIVITIES: TouristActivity[] = [
  {
    id: "shibuya-meiji-shrine",
    title: "Meiji Shrine Morning Walk",
    description: "Peaceful walk through the iconic Meiji Shrine and surrounding forest. Perfect for a calm start to your day.",
    areaCode: "shibuya",
    lat: 35.6764,
    lng: 139.6993,
    minDurationMinutes: 45,
    maxDurationMinutes: 90,
    category: "Culture",
    isFree: true,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "business", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids", "senior"],
    distanceNote: "10 min walk from Harajuku Station",
    goodFor: ["First-time visitors", "Nature lovers", "Cultural experience"],
  },
  {
    id: "shibuya-crossing-photo",
    title: "Shibuya Crossing Experience",
    description: "Experience the world's busiest pedestrian crossing and take iconic photos from the Starbucks viewing point.",
    areaCode: "shibuya",
    lat: 35.6595,
    lng: 139.7004,
    minDurationMinutes: 30,
    maxDurationMinutes: 60,
    category: "Sightseeing",
    isFree: true,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "business"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids"],
    distanceNote: "Adjacent to Shibuya Station",
    goodFor: ["First-time visitors", "Photography enthusiasts", "Quick visit"],
  },
  {
    id: "shibuya-cat-street",
    title: "Cat Street Shopping Stroll",
    description: "Explore trendy boutiques and cafes along this charming pedestrian street between Shibuya and Harajuku.",
    areaCode: "shibuya",
    lat: 35.6656,
    lng: 139.7056,
    minDurationMinutes: 60,
    maxDurationMinutes: 120,
    category: "Shopping",
    isFree: true,
    approxPriceYen: 3000,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids"],
    distanceNote: "8 min walk from Shibuya Station",
    goodFor: ["Fashion lovers", "Cafe hoppers", "Leisurely walks"],
  },
  {
    id: "shibuya-parco-rooftop",
    title: "Shibuya Parco Rooftop View",
    description: "Visit the rooftop of renovated Shibuya Parco for panoramic city views and unique shops.",
    areaCode: "shibuya",
    lat: 35.6627,
    lng: 139.6981,
    minDurationMinutes: 30,
    maxDurationMinutes: 90,
    category: "Sightseeing",
    isFree: true,
    approxPriceYen: 2000,
    suitableStayTypes: ["day_trip", "one_night", "business"],
    suitableTravelerProfiles: ["solo", "couple", "friends"],
    distanceNote: "5 min walk from Shibuya Station",
    goodFor: ["Shopping enthusiasts", "City views", "Modern architecture"],
  },
  {
    id: "asakusa-sensoji",
    title: "Sensoji Temple & Nakamise Street",
    description: "Tokyo's oldest temple with traditional shopping street. Rich cultural experience with local snacks and souvenirs.",
    areaCode: "asakusa",
    lat: 35.7148,
    lng: 139.7967,
    minDurationMinutes: 60,
    maxDurationMinutes: 120,
    category: "Culture",
    isFree: true,
    approxPriceYen: 1500,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids", "senior"],
    distanceNote: "3 min walk from Asakusa Station",
    goodFor: ["First-time visitors", "Cultural experience", "Traditional Japan"],
  },
  {
    id: "asakusa-sumida-river-cruise",
    title: "Sumida River Mini Cruise",
    description: "Short river cruise offering unique views of Tokyo Skytree and historic Asakusa from the water.",
    areaCode: "asakusa",
    lat: 35.7101,
    lng: 139.8007,
    minDurationMinutes: 40,
    maxDurationMinutes: 60,
    category: "Sightseeing",
    isFree: false,
    approxPriceYen: 1000,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "family"],
    suitableTravelerProfiles: ["couple", "friends", "family_with_kids", "senior"],
    distanceNote: "7 min walk from Asakusa Station",
    goodFor: ["Relaxing experience", "Unique perspective", "Photo opportunities"],
  },
  {
    id: "asakusa-traditional-craft",
    title: "Traditional Craft Workshop",
    description: "Try your hand at traditional Japanese crafts like calligraphy or origami in a short workshop.",
    areaCode: "asakusa",
    lat: 35.7125,
    lng: 139.7945,
    minDurationMinutes: 45,
    maxDurationMinutes: 90,
    category: "Culture",
    isFree: false,
    approxPriceYen: 2500,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids"],
    distanceNote: "5 min walk from Asakusa Station",
    goodFor: ["Hands-on experience", "Cultural immersion", "Unique souvenir"],
  },
  {
    id: "osaka-namba-dotonbori",
    title: "Dotonbori Food Tour",
    description: "Explore Osaka's most famous food district. Try takoyaki, okonomiyaki, and other local street foods.",
    areaCode: "osaka-namba",
    lat: 34.6686,
    lng: 135.5004,
    minDurationMinutes: 90,
    maxDurationMinutes: 150,
    category: "Food",
    isFree: false,
    approxPriceYen: 3000,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "business", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids"],
    distanceNote: "2 min walk from Namba Station",
    goodFor: ["Food lovers", "Evening activity", "Local culture"],
  },
  {
    id: "osaka-namba-kuromon-market",
    title: "Kuromon Market Morning Visit",
    description: "Explore Osaka's kitchen - a traditional market with fresh seafood, produce, and ready-to-eat delicacies.",
    areaCode: "osaka-namba",
    lat: 34.6659,
    lng: 135.5059,
    minDurationMinutes: 60,
    maxDurationMinutes: 120,
    category: "Food",
    isFree: true,
    approxPriceYen: 2000,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids", "senior"],
    distanceNote: "10 min walk from Namba Station",
    goodFor: ["Food enthusiasts", "Local markets", "Morning activity"],
  },
  {
    id: "osaka-namba-shinsaibashi",
    title: "Shinsaibashi Shopping Arcade",
    description: "Covered shopping street with mix of international brands and local boutiques. Great for window shopping or finding souvenirs.",
    areaCode: "osaka-namba",
    lat: 34.6720,
    lng: 135.5022,
    minDurationMinutes: 60,
    maxDurationMinutes: 180,
    category: "Shopping",
    isFree: true,
    approxPriceYen: 5000,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "business"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids"],
    distanceNote: "8 min walk from Namba Station",
    goodFor: ["Shopping", "Weather-proof activity", "Souvenir hunting"],
  },
  {
    id: "harajuku-takeshita",
    title: "Takeshita Street & Harajuku Culture",
    description: "Experience youth culture, trendy fashion, and unique cafes in Tokyo's most colorful neighborhood.",
    areaCode: "shibuya",
    lat: 35.6702,
    lng: 139.7027,
    minDurationMinutes: 45,
    maxDurationMinutes: 120,
    category: "Shopping",
    isFree: true,
    approxPriceYen: 2000,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids"],
    distanceNote: "1 min walk from Harajuku Station",
    goodFor: ["Youth culture", "Fashion", "Unique cafes", "Instagram-worthy"],
  },
  {
    id: "yoyogi-park-walk",
    title: "Yoyogi Park Relaxation",
    description: "Spacious urban park perfect for a peaceful walk, people-watching, or picnic. Often features street performers on weekends.",
    areaCode: "shibuya",
    lat: 35.6719,
    lng: 139.6960,
    minDurationMinutes: 30,
    maxDurationMinutes: 120,
    category: "Nature",
    isFree: true,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids", "senior"],
    distanceNote: "5 min walk from Harajuku Station",
    goodFor: ["Relaxation", "Nature in the city", "Weekend entertainment"],
  },
  {
    id: "tokyo-station-character-street",
    title: "Tokyo Station Character Street",
    description: "Underground shopping area featuring official stores for popular anime and character brands. Great for unique souvenirs.",
    areaCode: "tokyo",
    lat: 35.6812,
    lng: 139.7671,
    minDurationMinutes: 30,
    maxDurationMinutes: 90,
    category: "Shopping",
    isFree: true,
    approxPriceYen: 3000,
    suitableStayTypes: ["day_trip", "business", "family"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "family_with_kids"],
    distanceNote: "Inside Tokyo Station",
    goodFor: ["Anime fans", "Souvenir shopping", "Business travelers with spare time"],
  },
  {
    id: "asakusa-rickshaw-ride",
    title: "Asakusa Rickshaw Tour",
    description: "Traditional rickshaw ride through historic Asakusa streets with local guide sharing neighborhood stories.",
    areaCode: "asakusa",
    lat: 35.7120,
    lng: 139.7960,
    minDurationMinutes: 30,
    maxDurationMinutes: 60,
    category: "Sightseeing",
    isFree: false,
    approxPriceYen: 5000,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "family"],
    suitableTravelerProfiles: ["couple", "family_with_kids", "senior"],
    distanceNote: "Near Kaminarimon Gate",
    goodFor: ["Unique experience", "Photo opportunity", "Learning local history"],
  },
  {
    id: "osaka-namba-hozenji-yokocho",
    title: "Hozenji Yokocho Alley",
    description: "Charming narrow alley with traditional atmosphere, moss-covered deity statue, and intimate restaurants.",
    areaCode: "osaka-namba",
    lat: 34.6682,
    lng: 135.5023,
    minDurationMinutes: 20,
    maxDurationMinutes: 60,
    category: "Culture",
    isFree: true,
    approxPriceYen: 3000,
    suitableStayTypes: ["day_trip", "one_night", "multi_night", "business"],
    suitableTravelerProfiles: ["solo", "couple", "friends", "senior"],
    distanceNote: "5 min walk from Namba Station",
    goodFor: ["Hidden gems", "Traditional atmosphere", "Evening stroll"],
  },
];

/**
 * Parameters for filtering tourist activities
 * 観光アクティビティのフィルタリングパラメータ
 */
export interface TouristActivityFilterParams {
  areaCode?: string;
  lat?: number;
  lng?: number;
  stayType?: StayType;
  travelerProfile?: TravelerProfile;
  remainingHours?: number;
  gapMinutes?: number;
  includeFreeOptions?: boolean;
  maxWalkingMinutes?: number;
  maxActivities?: number;
}

/**
 * Calculate approximate distance between two coordinates (simplified)
 * 2つの座標間の概算距離を計算（簡易版）
 *
 * NOTE: This is a simplified calculation. In production, use proper geospatial libraries
 * 注: これは簡略化された計算です。本番環境では、適切な地理空間ライブラリを使用してください
 */
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Find and filter tourist activities based on provided parameters
 * 提供されたパラメータに基づいて観光アクティビティをフィルタリング
 *
 * NOTE: In production, this would be an API call to Gappy's backend with intelligent recommendations
 * 注: 本番環境では、Gappyのバックエンドへのインテリジェントなレコメンデーション付きAPI呼び出しになります
 *
 * @param params - Filter parameters
 * @returns Filtered and sorted array of tourist activities
 */
export function findTouristActivities(
  params: TouristActivityFilterParams
): TouristActivity[] {
  let results = [...TOURIST_ACTIVITIES];

  // Calculate available time in minutes
  // 利用可能時間を分単位で計算
  const availableMinutes = params.gapMinutes || (params.remainingHours ? params.remainingHours * 60 : undefined);

  // Filter by area code (high priority)
  // エリアコードでフィルタリング（高優先度）
  if (params.areaCode) {
    const areaActivities = results.filter(a => a.areaCode === params.areaCode);
    if (areaActivities.length > 0) {
      results = areaActivities;
    }
  }

  // Filter by geographic proximity if lat/lng provided
  // 緯度経度が提供されている場合、地理的近接性でフィルタリング
  if (params.lat !== undefined && params.lng !== undefined) {
    // Calculate distances and store in a Map
    // 距離を計算してMapに保存
    const distanceMap = new Map<string, number>();
    results.forEach(activity => {
      const distance = calculateDistance(params.lat!, params.lng!, activity.lat, activity.lng);
      distanceMap.set(activity.id, distance);
    });

    // Sort by distance
    // 距離でソート
    results.sort((a, b) => {
      const distA = distanceMap.get(a.id) || 999;
      const distB = distanceMap.get(b.id) || 999;
      return distA - distB;
    });

    // Filter out activities too far away (>5km unless no other options)
    // 遠すぎるアクティビティを除外（他のオプションがない限り5km超）
    const nearbyActivities = results.filter(a => (distanceMap.get(a.id) || 999) <= 5);
    if (nearbyActivities.length > 0) {
      results = nearbyActivities;
    }
  }

  // Filter by available time
  // 利用可能時間でフィルタリング
  if (availableMinutes) {
    results = results.filter(a => a.minDurationMinutes <= availableMinutes);
  }

  // Filter by stay type (prefer matching, but don't exclude if no matches)
  // 滞在タイプでフィルタリング（一致を優先するが、一致がない場合は除外しない）
  if (params.stayType) {
    const matchingStayType = results.filter(a => a.suitableStayTypes.includes(params.stayType!));
    if (matchingStayType.length > 0) {
      results = matchingStayType;
    }
  }

  // Filter by traveler profile (prefer matching, but don't exclude if no matches)
  // 旅行者プロファイルでフィルタリング（一致を優先するが、一致がない場合は除外しない）
  if (params.travelerProfile) {
    const matchingProfile = results.filter(a => a.suitableTravelerProfiles.includes(params.travelerProfile!));
    if (matchingProfile.length > 0) {
      results = matchingProfile;
    }
  }

  // Filter by free options if requested
  // 無料オプションが要求された場合にフィルタリング
  if (params.includeFreeOptions === true) {
    // Ensure at least some free options are included in top results
    // トップ結果に少なくともいくつかの無料オプションが含まれるようにする
    const freeActivities = results.filter(a => a.isFree);
    const paidActivities = results.filter(a => !a.isFree);

    // Mix: prioritize free options but include some paid ones
    // ミックス: 無料オプションを優先するが、有料オプションもいくつか含める
    results = [...freeActivities.slice(0, 4), ...paidActivities.slice(0, 2), ...freeActivities.slice(4)];
  }

  // Limit to maxActivities
  // maxActivitiesで制限
  const limit = params.maxActivities || 6;
  results = results.slice(0, limit);

  return results;
}
