import { GovtScheme } from '../types';

export const GOVT_SCHEMES: GovtScheme[] = [
  {
    id: 'pm-kisan',
    title: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    titleLocal: 'प्रधानमंत्री किसान सम्मान निधि योजना',
    category: 'Direct Benefit',
    benefitAmount: '₹6,000 / year in 3 direct bank installments of ₹2,000',
    description: 'Central sector scheme providing income support to all landholding small and marginal farmer families across India for buying seeds, fertilizers, and farm inputs.',
    eligibility: [
      'All small and marginal farmer families with cultivable land in their names',
      'Aadhaar seeded bank account with e-KYC completed',
      'Institutional landholders and income-tax payers are excluded'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Ownership Records (Khatauni/Khasra/7/12 extract)', 'Active Bank Passbook'],
    officialPortalUrl: 'https://pmkisan.gov.in',
    helpline: '155261 / 1800-115-526 (Toll-Free)',
  },
  {
    id: 'pmfby',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    titleLocal: 'प्रधानमंत्री फसल बीमा योजना (फसल सुरक्षा)',
    category: 'Insurance',
    benefitAmount: 'Full sum insured against crop loss with only 1.5% - 2% premium',
    description: 'Comprehensive risk coverage for unprevented natural risks (drought, flood, unseasonal hail, pests, localized inundation) from pre-sowing to post-harvest stages.',
    eligibility: [
      'All farmers growing notified crops in notified areas (both loanee and non-loanee)',
      'Sharecroppers and tenant farmers with valid agreement'
    ],
    documentsRequired: ['Land Possession Certificate (LPC)', 'Sowing Certificate / Patwari Report', 'Bank Account details', 'Aadhaar Card'],
    officialPortalUrl: 'https://pmfby.gov.in',
    helpline: '1800-180-1551 / 14447',
  },
  {
    id: 'soil-health-card',
    title: 'Soil Health Card Scheme (मृदा स्वास्थ्य कार्ड)',
    titleLocal: 'मृदा स्वास्थ्य कार्ड योजना एवं निःशुल्क मिट्टी जांच',
    category: 'Subsidy',
    benefitAmount: 'Free soil testing & tailored 12-parameter nutrient report',
    description: 'Issues customized soil health cards every 3 years with status of 12 nutrients (N, P, K, S, Zn, Fe, Cu, Mn, Bo, pH, EC, OC) and recommended fertilizer dosages to reduce input costs by 20-30%.',
    eligibility: [
      'Any farmer possessing agricultural land in India',
      'Accessible via village Gram Panchayat camps and Krishi Vigyan Kendras (KVK)'
    ],
    documentsRequired: ['Aadhaar Card', 'Khasra/Khatoni land record details'],
    officialPortalUrl: 'https://soilhealth.dac.gov.in',
    helpline: '1800-180-1551',
  },
  {
    id: 'kcc',
    title: 'Kisan Credit Card (KCC) at 4% Interest',
    titleLocal: 'किसान क्रेडिट कार्ड (सस्ता कृषि ऋण)',
    category: 'Credit',
    benefitAmount: 'Up to ₹3,00,000 collateral-free credit at subsidized 4% net interest rate',
    description: 'Provides timely credit support from banking system for cultivation expenses, post-harvest costs, and maintenance of farm assets and allied activities (dairy, fisheries).',
    eligibility: [
      'All farmers — individuals / joint borrowers who are owner cultivators',
      'Tenant farmers, oral lessees & sharecroppers',
      'Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers'
    ],
    documentsRequired: ['Duly filled application form', 'Identity Proof (Aadhaar/Voter ID)', 'Land Records certified by Revenue Authority'],
    officialPortalUrl: 'https://www.myscheme.gov.in/schemes/kcc',
    helpline: '1800-180-1111',
  },
  {
    id: 'smam-drone',
    title: 'Kisan Drone & Farm Mechanization Subsidy (SMAM)',
    titleLocal: 'कृषि ड्रोन एवं आधुनिक कृषि यंत्र सब्सिडी',
    category: 'Subsidy',
    benefitAmount: '40% to 100% financial grant (up to ₹5,00,000) for agri equipment/drones',
    description: 'Subsidies for small farmers and FPOs to adopt modern agricultural machinery, power tillers, solar pumps, and agricultural spraying drones for precision pesticide spray.',
    eligibility: [
      'Small and marginal farmers, SC/ST, and women farmers get priority higher subsidy (up to 50%)',
      'Custom Hiring Centres (CHCs) and Farmer Producer Organizations (FPOs)'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Record', 'Bank Account', 'Quotation of machinery from authorized dealer'],
    officialPortalUrl: 'https://agrimachinery.nic.in',
    helpline: '1800-180-1551',
  },
];
