export interface Product {
  id: string | number;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  rawMaterial: string;
  shortDescription: string;
  descriptionHtml?: string;
  fullDescription: string;
  advantages: string[];
  benefits: string[];
  ingredients: string[];
  howToUse: string;
  precautions?: string;
  shelfLife?: string;
  presentation: string;
  netContent?: string;
  unitsCount?: string;
  publicPrice: number;
  memberPrice: number;
  bv: number;
  imageUrl: string;
  backupImageUrls?: string[];
  featured?: boolean;
  videoUrl?: string;
  tag?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  category: 'sistema' | 'bonos' | 'productos';
  youtubeUrl: string;
  youtubeId?: string;
  duration?: string;
  featured?: boolean;
}

export interface MembershipPlan {
  name: string;
  bv: number;
  approxCostUSD: string;
  retailDiscount: string;
  repurchaseDiscount: string;
  quickStartBonus: string;
  developmentBonusUSD: number;
  teamBonusPercent: number;
  dailyCapUSD: number;
  eliteBonus?: string;
  minMonthlyReconsumption: string;
  description: string;
  highlighted?: boolean;
}

export interface BonusItem {
  number: number;
  name: string;
  summary: string;
  description: string;
  howItWorks: string[];
  conditions: string[];
  highlight: string;
  iconName: string;
}

export interface CareerRank {
  rank: string;
  accumulatedUSD: string;
  requirements: string[];
  benefits: string;
  badgeColor: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'compra' | 'registro' | 'productos' | 'bonos' | 'sistema' | 'membresias';
}

export interface OfficeLocation {
  id: string;
  country: string;
  flag: string;
  city: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  isHeadquarter?: boolean;
}
