import { SampleCropImage } from '../types';

export const SAMPLE_CROP_IMAGES: SampleCropImage[] = [
  {
    id: 'sample-tomato-blight',
    crop: 'Tomato (टमाटर)',
    disease: 'Early Blight (अगेती झुलसा)',
    cropHindi: 'टमाटर',
    diseaseHindi: 'अगेती झुलसा (Early Blight)',
    thumbnail: '🍅',
    description: 'Dark concentric target-board spots with yellow halo on lower tomato leaves.',
    imageUrl: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sample-rice-blast',
    crop: 'Rice / Paddy (धान)',
    disease: 'Rice Blast (धान का झोंका रोग)',
    cropHindi: 'धान',
    diseaseHindi: 'झोंका रोग (Rice Blast)',
    thumbnail: '🌾',
    description: 'Spindle-shaped lesions with gray/white center and brown margins on rice leaves.',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sample-cotton-leaf-curl',
    crop: 'Cotton (कपास)',
    disease: 'Cotton Leaf Curl Virus (पत्ता मरोड़)',
    cropHindi: 'कपास',
    diseaseHindi: 'पत्ता मरोड़ रोग (CLCuD)',
    thumbnail: '🌱',
    description: 'Upward/downward leaf curling, thickened veins, and stunted boll development.',
    imageUrl: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sample-wheat-rust',
    crop: 'Wheat (गेहूं)',
    disease: 'Yellow Rust / Stripe Rust (पीला रतुआ)',
    cropHindi: 'गेहूं',
    diseaseHindi: 'पीला रतुआ (Yellow Rust)',
    thumbnail: '🌾',
    description: 'Bright yellow powdery stripes and pustules parallel to leaf veins in cool weather.',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sample-potato-late-blight',
    crop: 'Potato (आलू)',
    disease: 'Late Blight (पछेती झुलसा)',
    cropHindi: 'आलू',
    diseaseHindi: 'पछेती झुलसा (Late Blight)',
    thumbnail: '🥔',
    description: 'Water-soaked dark lesions on leaf tips with white moldy fungal ring on underside.',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sample-maize-armyworm',
    crop: 'Maize / Corn (मक्का)',
    disease: 'Fall Armyworm (सैनिक कीट)',
    cropHindi: 'मक्का',
    diseaseHindi: 'फॉल आर्मीवॉर्म (Fall Armyworm)',
    thumbnail: '🌽',
    description: 'Extensive windowpane feeding holes and sawdust-like frass in central whorl.',
    imageUrl: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80',
  }
];

export const FALLBACK_DIAGNOSES: Record<string, any> = {
  'sample-tomato-blight': {
    cropName: 'Tomato',
    cropNameLocal: 'टमाटर / Tomato',
    diseaseName: 'Early Blight (Alternaria solani)',
    diseaseNameLocal: 'अगेती झुलसा रोग (Alternaria solani)',
    scientificName: 'Alternaria solani',
    confidenceScore: 94,
    severity: 'Moderate',
    affectedPart: 'Leaf',
    symptoms: [
      'Circular dark brown to black spots with concentric rings (target board pattern) on older leaves',
      'Yellow chlorotic halos surrounding the fungal lesions',
      'Premature defoliation starting from lower canopy moving upward',
      'Reduced photosynthetic capacity and risk of sunscald on developing fruits'
    ],
    organicRemedy: {
      title: 'Neem Oil 10,000 PPM + Trichoderma Bio-Fungicide Solution',
      description: 'Spray cold-pressed 10,000 PPM Neem Oil (5ml/Litre) mixed with Trichoderma viride bio-fungicide (5g/Litre) every 7 days. Alternatively, spray diluted sour buttermilk (Chaach) 1:10 ratio with water to stop spore germination naturally.',
      ingredients: ['Neem Oil 10,000 PPM (5ml/L)', 'Trichoderma viride powder (5g/L)', 'Mild soap surfactant (1ml/L)'],
      applicationMethod: 'Foliar spray during early morning or late evening (avoid hot sunny hours). Coat both upper and lower leaf surfaces.',
      estimatedCost: '₹120 - ₹180 per Acre'
    },
    chemicalRemedy: {
      title: 'Mancozeb 75% WP or Azoxystrobin + Difenoconazole',
      activeChemical: 'Mancozeb 75% WP (Contact) OR Difenoconazole 25% EC (Systemic)',
      dosage: 'Mancozeb 75% WP @ 2.5 grams per Litre of water (approx. 500g in 200L water per acre)',
      applicationFrequency: 'Apply 2 sprays at an interval of 10 to 12 days based on disease pressure',
      safetyPrecautions: [
        'Wear gloves, face mask, and eye protection while mixing and spraying',
        'Do not spray against the direction of wind',
        'Keep livestock and children away from sprayed fields for 48 hours'
      ],
      waitingPeriodDays: 7
    },
    preventiveMeasures: [
      'Ensure proper crop rotation; do not plant after potato, brinjal, or chilli for at least 2 seasons',
      'Stake tomato plants to keep lower foliage off the soil and ensure airflow',
      'Use drip irrigation instead of overhead sprinklers to keep foliage dry',
      'Collect and burn or bury infected fallen leaves immediately'
    ],
    soilAdvisory: 'Incorporate well-rotted farmyard manure (FYM) enriched with Pseudomonas fluorescens before planting.',
    voiceSummary: 'Tomato Early Blight detected with 94% confidence. Spray Mancozeb 75% WP at 2.5 grams per litre of water or organic Neem Oil at 5ml per litre. Stake plants and avoid overhead watering.'
  },
  'sample-rice-blast': {
    cropName: 'Rice / Paddy',
    cropNameLocal: 'धान / Paddy',
    diseaseName: 'Rice Blast (Magnaporthe oryzae)',
    diseaseNameLocal: 'धान का झोंका रोग (Rice Blast)',
    scientificName: 'Magnaporthe oryzae',
    confidenceScore: 96,
    severity: 'High',
    affectedPart: 'Leaf',
    symptoms: [
      'Spindle-shaped or diamond-shaped lesions with grayish-white centers and dark brown margins',
      'Lesions coalesce rapidly, causing complete blighting and drying of leaf blades',
      'High humidity (>90%) and cloudy weather accelerate rapid fungal spore propagation'
    ],
    organicRemedy: {
      title: 'Pseudomonas fluorescens Bio-Control Spray',
      description: 'Spray Pseudomonas fluorescens (liquid formulation 10ml/L or powder 10g/L). Supplement with Panchagavya 3% spray to boost systemic plant resistance.',
      ingredients: ['Pseudomonas fluorescens 10g/L', 'Panchagavya 30ml/L', 'Water'],
      applicationMethod: 'Thorough foliar spray at tillering and panicle emergence stages.',
      estimatedCost: '₹140 - ₹210 per Acre'
    },
    chemicalRemedy: {
      title: 'Tricyclazole 75% WP (Standard Blast Cure)',
      activeChemical: 'Tricyclazole 75% WP',
      dosage: '0.6 grams per Litre of water (120 grams in 200 Litres of water per acre)',
      applicationFrequency: 'Spray once immediately upon spotting initial lesions; repeat after 12 days if wet weather continues',
      safetyPrecautions: [
        'Avoid excess nitrogenous fertilizer (Urea) top dressing during active blast infection',
        'Maintain a shallow water level (2-3 cm) in paddy field rather than deep flooding'
      ],
      waitingPeriodDays: 21
    },
    preventiveMeasures: [
      'Treat paddy seeds with Carbendazim 2g/kg or Trichoderma 5g/kg before nursery sowing',
      'Avoid high plant density; maintain optimal spacing (20x15 cm) for ventilation',
      'Split nitrogen fertilizer into 3-4 doses instead of heavy single application'
    ],
    soilAdvisory: 'Apply potash (MOP) @ 25 kg/acre to strengthen cell walls against fungal penetration.',
    voiceSummary: 'Rice Blast fungal disease detected with 96% confidence. Spray Tricyclazole 75% WP at 0.6g per litre or apply Pseudomonas bio-fungicide. Reduce excessive urea application.'
  },
  'sample-cotton-leaf-curl': {
    cropName: 'Cotton',
    cropNameLocal: 'कपास / Cotton',
    diseaseName: 'Cotton Leaf Curl Virus (CLCuD)',
    diseaseNameLocal: 'कपास पत्ता मरोड़ विषाणु (Cotton Leaf Curl)',
    scientificName: 'Begomovirus / CLCuV transmitted by Whitefly (Bemisia tabaci)',
    confidenceScore: 92,
    severity: 'Critical',
    affectedPart: 'Leaf & Stem',
    symptoms: [
      'Upward and downward curling of leaf margins with thickening of secondary veins',
      'Formation of enations (cup-like leaf outgrowths) on the underside of leaves',
      'Severe stunting of plants and drastic reduction in flowering bolls'
    ],
    organicRemedy: {
      title: 'Yellow Sticky Traps + Neem Seed Kernel Extract (NSKE 5%)',
      description: 'Install 20-25 yellow sticky traps per acre to catch whitefly vectors. Spray 5% NSKE (Neem Seed Kernel Extract) or Fish Oil Rosin Soap (20g/L) to repel whiteflies and disrupt reproduction naturally.',
      ingredients: ['Yellow Sticky Traps (25 units/Acre)', 'NSKE 5% solution (50ml/L)', 'Castor oil coating'],
      applicationMethod: 'Install traps at crop canopy height and spray NSKE in late afternoon.',
      estimatedCost: '₹180 - ₹260 per Acre'
    },
    chemicalRemedy: {
      title: 'Diafenthiuron 50% WP or Pyriproxyfen + Fenpropathrin',
      activeChemical: 'Diafenthiuron 50% WP or Afidopyropen 50 g/L DC',
      dosage: 'Diafenthiuron 50% WP @ 1.25 grams per Litre (250g in 200L water per acre)',
      applicationFrequency: 'Spray when whitefly population exceeds economic threshold level (ETL 6-8 adults/leaf)',
      safetyPrecautions: [
        'Rotate insecticide chemical classes to avoid resistance buildup in whiteflies',
        'Ensure full under-leaf coverage where whitefly nymphs colonize'
      ],
      waitingPeriodDays: 14
    },
    preventiveMeasures: [
      'Uproot and destroy weed hosts like Abutilon indicum and Parthenium in field borders',
      'Plant CLCuD-resistant Bt cotton hybrid varieties approved by ICAR-CICR',
      'Sow border rows of pearl millet (Bajra) or sorghum (Jowar) as physical barrier against whitefly migration'
    ],
    soilAdvisory: 'Apply balanced NPK with Zinc Sulphate 10 kg/acre and foliar Potassium Nitrate (13-0-45) 1% to boost vigor.',
    voiceSummary: 'Cotton Leaf Curl Virus transmitted by whiteflies detected. Install yellow sticky traps and spray Diafenthiuron 50% WP at 1.25g per litre or NSKE 5% organic extract immediately.'
  },
  'sample-wheat-rust': {
    cropName: 'Wheat',
    cropNameLocal: 'गेहूं / Wheat',
    diseaseName: 'Yellow Rust / Stripe Rust (Puccinia striiformis)',
    diseaseNameLocal: 'गेहूं का पीला रतुआ (Yellow Rust)',
    scientificName: 'Puccinia striiformis f. sp. tritici',
    confidenceScore: 95,
    severity: 'High',
    affectedPart: 'Leaf',
    symptoms: [
      'Parallel rows of bright yellow to orange-yellow powdery pustules (uredinia) along leaf veins',
      'Yellow powder easily rubs off onto fingers or clothing upon touching infected leaves',
      'Leaves turn chlorotic and desiccate prematurely under cool moist conditions'
    ],
    organicRemedy: {
      title: 'Garlic + Fermented Butter Milk Bio-Wash',
      description: 'Spray 2% Garlic extract mixed with 10-day fermented sour buttermilk (1 Litre per 10 Litres water) supplemented with Pseudomonas fluorescens (10g/L).',
      ingredients: ['Fermented sour buttermilk (100ml/L)', 'Crushed garlic extract (20ml/L)', 'Wood ash solution (5%)'],
      applicationMethod: 'Spray as soon as morning dew dries out; focus on canopy coverage.',
      estimatedCost: '₹90 - ₹150 per Acre'
    },
    chemicalRemedy: {
      title: 'Propiconazole 25% EC (Tilt)',
      activeChemical: 'Propiconazole 25% EC (Triazole Fungicide)',
      dosage: '1.0 ml per Litre of water (200 ml in 200 Litres of water per acre)',
      applicationFrequency: 'Apply 1st spray on first appearance of yellow pustules; repeat after 15 days if cool weather persists',
      safetyPrecautions: [
        'Do not apply during high wind velocities to prevent spray drift',
        'Use hollow cone nozzles for uniform wheat canopy penetration'
      ],
      waitingPeriodDays: 30
    },
    preventiveMeasures: [
      'Sow rust-resistant varieties like DBW 187, DBW 222, or HD 3226',
      'Avoid late sowing; complete wheat planting between Nov 1 and Nov 25 in northern plains',
      'Monitor fields weekly during December-February when cool foggy mornings occur'
    ],
    soilAdvisory: 'Ensure optimal soil potassium levels; avoid excessive urea top-dressing in late growth stages.',
    voiceSummary: 'Wheat Yellow Stripe Rust detected with 95% confidence. Spray Propiconazole 25% EC at 1ml per litre of water immediately to prevent fungal spread to the entire wheat field.'
  },
  'sample-potato-late-blight': {
    cropName: 'Potato',
    cropNameLocal: 'आलू / Potato',
    diseaseName: 'Late Blight (Phytophthora infestans)',
    diseaseNameLocal: 'आलू का पछेती झुलसा (Late Blight)',
    scientificName: 'Phytophthora infestans (Oomycete)',
    confidenceScore: 97,
    severity: 'Critical',
    affectedPart: 'Leaf & Tuber',
    symptoms: [
      'Irregular water-soaked pale green lesions turning dark brown/purplish-black at leaf margins and tips',
      'Delicate white fungal downy growth visible on the undersides of leaves during high morning humidity',
      'Rapid rotting of foliage with a distinct pungent decaying odor across the field'
    ],
    organicRemedy: {
      title: 'Bordeaux Mixture (1%) or Copper Hydroxide Organic Formulation',
      description: 'Prepare fresh Bordeaux mixture 1% (1kg Copper Sulphate + 1kg Quicklime in 100L water) and spray thoroughly. Alternatively, apply Trichoderma harzianum soil and foliar drench.',
      ingredients: ['Copper Sulphate (10g/L)', 'Hydrated Lime (10g/L)', 'Water'],
      applicationMethod: 'Apply preventative spray before overcast cloudy foggy weather strikes.',
      estimatedCost: '₹160 - ₹240 per Acre'
    },
    chemicalRemedy: {
      title: 'Cymoxanil 8% + Mancozeb 64% WP or Dimethomorph 50% WP',
      activeChemical: 'Cymoxanil 8% + Mancozeb 64% WP (Curative & Protective)',
      dosage: '3.0 grams per Litre of water (600 grams in 200 Litres of water per acre)',
      applicationFrequency: 'Spray immediately upon first symptom; repeat at 7-10 day intervals in wet foggy conditions',
      safetyPrecautions: [
        'Do not irrigate field immediately after fungicide application',
        'Earth up potatoes properly to prevent fungal zoospores from washing down into tubers'
      ],
      waitingPeriodDays: 14
    },
    preventiveMeasures: [
      'Use certified disease-free seed tubers from trusted state seed corporations',
      'Practice deep earthing-up to build a thick soil barrier over tubers',
      'Cut and destroy potato haulms (vines) 10-12 days before harvesting to prevent tuber infection'
    ],
    soilAdvisory: 'Ensure well-drained raised beds; avoid water stagnation in potato furrows.',
    voiceSummary: 'Potato Late Blight detected with 97% confidence. This is critical. Spray Cymoxanil + Mancozeb at 3g per litre or 1% Bordeaux mixture immediately to protect your crop.'
  },
  'sample-maize-armyworm': {
    cropName: 'Maize / Corn',
    cropNameLocal: 'मक्का / Maize',
    diseaseName: 'Fall Armyworm (Spodoptera frugiperda)',
    diseaseNameLocal: 'मक्का फॉल आर्मीवॉर्म कीट (Fall Armyworm)',
    scientificName: 'Spodoptera frugiperda (Lepidoptera: Noctuidae)',
    confidenceScore: 93,
    severity: 'High',
    affectedPart: 'Leaf & Whorl',
    symptoms: [
      'Pinholes and elongated windowpane feeding scars on young maize leaves',
      'Large ragged irregular leaf holes with heavy accumulation of sawdust-like frass (excreta) inside the central whorl',
      'Destruction of central growing point (deadheart) leading to crop failure'
    ],
    organicRemedy: {
      title: 'Bacillus thuringiensis (Bt) or Beauveria bassiana + Sand/Ash Whorl Application',
      description: 'Apply Bacillus thuringiensis kurstaki (Bt-k @ 2g/L) or Metarhizium anisopliae (5g/L). In small holdings, manually apply a mixture of fine sand and wood ash (9:1 ratio) directly into the central whorl to suffocate caterpillars.',
      ingredients: ['Bacillus thuringiensis powder (2g/L)', 'Fine dry river sand (10 kg/Acre)', 'Wood ash (1 kg/Acre)'],
      applicationMethod: 'Direct spray into the central whorl nozzle directed vertically downward.',
      estimatedCost: '₹130 - ₹200 per Acre'
    },
    chemicalRemedy: {
      title: 'Chlorantraniliprole 18.5% SC (Coragen) or Emamectin Benzoate 5% SG',
      activeChemical: 'Chlorantraniliprole 18.5% SC OR Emamectin Benzoate 5% SG',
      dosage: 'Chlorantraniliprole 18.5% SC @ 0.4 ml/L (80 ml in 200L water/acre) OR Emamectin Benzoate @ 0.5 g/L',
      applicationFrequency: 'Apply when 5-10% of maize whorls show fresh damage symptoms; target whorl directly',
      safetyPrecautions: [
        'Use knapsack sprayer with solid cone nozzle directed into the whorl',
        'Spray during early morning or late afternoon when larvae feed actively'
      ],
      waitingPeriodDays: 14
    },
    preventiveMeasures: [
      'Erect pheromone traps @ 5 per acre for pest population monitoring',
      'Intercrop maize with cowpea or desmodium to repel armyworm moths (push-pull strategy)',
      'Conserve natural predators like earwigs, predatory stink bugs, and Trichogramma wasps'
    ],
    soilAdvisory: 'Deep summer ploughing to expose pupae in soil to scorching sun and birds.',
    voiceSummary: 'Maize Fall Armyworm pest detected with 93% confidence. Spray Chlorantraniliprole 18.5% SC at 0.4ml per litre into the central whorl, or apply dry sand and ash mixture directly.'
  }
};
