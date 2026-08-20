export type LanguageCode = 'en' | 'hi' | 'mr' | 'pa' | 'te' | 'ta' | 'kn' | 'bn' | 'gu';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flagEmoji: string;
  speechLang: string;
}

export interface DiseaseDiagnosis {
  id: string;
  cropName: string;
  cropNameLocal?: string;
  diseaseName: string;
  diseaseNameLocal?: string;
  scientificName?: string;
  confidenceScore: number;
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
  affectedPart: 'Leaf' | 'Stem' | 'Root' | 'Fruit/Grain' | 'Whole Plant';
  symptoms: string[];
  organicRemedy: {
    title: string;
    description: string;
    ingredients: string[];
    applicationMethod: string;
    estimatedCost: string;
  };
  chemicalRemedy: {
    title: string;
    activeChemical: string;
    dosage: string;
    applicationFrequency: string;
    safetyPrecautions: string[];
    waitingPeriodDays: number;
  };
  preventiveMeasures: string[];
  soilAdvisory?: string;
  voiceSummary: string;
  diagnosedAt: string;
  imageUrl?: string;
}

export interface SampleCropImage {
  id: string;
  crop: string;
  disease: string;
  cropHindi: string;
  diseaseHindi: string;
  imageUrl: string;
  thumbnail: string;
  description: string;
}

export interface WeatherDay {
  day: string;
  date: string;
  tempMax: number;
  tempMin: number;
  humidity: number;
  rainChance: number;
  rainfallMm: number;
  windSpeedKmH: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Light Rain' | 'Heavy Rain' | 'Thunderstorm';
  icon: string;
  sprayingFeasibility: 'Safe' | 'Moderate' | 'Do Not Spray';
  irrigationAdvice: 'Irrigate Today' | 'Skip Irrigation' | 'Critical Watering';
  sowingSuitability: 'Favorable' | 'Moderate' | 'Unfavorable';
  advisoryNote: string;
}

export interface SoilRecommendationResult {
  soilType: string;
  recommendedCrops: {
    cropName: string;
    cropNameLocal: string;
    suitabilityScore: number; // percentage
    expectedYieldPerAcre: string;
    estimatedProfitPerAcre: string;
    growingDurationDays: number;
    waterRequirement: 'Low' | 'Medium' | 'High';
    sowingWindow: string;
    keyAdvantages: string[];
  }[];
  npkDosage: {
    nitrogenKg: number;
    phosphorusKg: number;
    potassiumKg: number;
    ureaBags: number;
    dapBags: number;
    mopBags: number;
    organicCompostTons: number;
    applicationSchedule: string[];
  };
  soilHealthTips: string[];
  microNutrientAdvice: string;
  voiceSummary: string;
}

export interface MandiRateItem {
  id: string;
  commodity: string;
  commodityLocal: string;
  variety: string;
  mandiName: string;
  district: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  mspPrice: number;
  priceChange24h: number;
  trend: 'up' | 'down' | 'stable';
  unit: string;
  arrivalDate: string;
  sellRecommendation: 'Strong Sell' | 'Hold (Price Expected to Rise)' | 'Normal Market Window';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  audioAvailable?: boolean;
  timestamp: string;
  suggestedQuestions?: string[];
}

export interface GovtScheme {
  id: string;
  title: string;
  titleLocal: string;
  category: 'Direct Benefit' | 'Insurance' | 'Subsidy' | 'Credit';
  benefitAmount: string;
  description: string;
  eligibility: string[];
  documentsRequired: string[];
  officialPortalUrl: string;
  helpline: string;
}
