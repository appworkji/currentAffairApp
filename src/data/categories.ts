import type { NewsCategory } from '@/types';

const economyImg = require('../../assets/images/economy-banking.jpg');
const spaceImg = require('../../assets/images/space-defence.jpg');
const governanceImg = require('../../assets/images/national-governance.jpg');
const environmentImg = require('../../assets/images/environment-ecology.jpg');
const scienceImg = require('../../assets/images/science-tech.jpg');
const fallbackImg = require('../../assets/images/article-fallback.jpg');

/**
 * All 13 Current Affairs subject categories (strictly subject-based, no exam names).
 */
export const CATEGORIES: NewsCategory[] = [
  {
    id: 'national',
    name: { en: 'National Affairs', hi: 'राष्ट्रीय समाचार' },
    shortName: { en: 'National', hi: 'राष्ट्रीय' },
    icon: 'flag',
    accent: 'yellow',
    coverImage: governanceImg,
  },
  {
    id: 'international',
    name: { en: 'International Affairs', hi: 'अंतर्राष्ट्रीय समाचार' },
    shortName: { en: 'International', hi: 'अंतर्राष्ट्रीय' },
    icon: 'public',
    accent: 'blue',
    coverImage: spaceImg,
  },
  {
    id: 'politics',
    name: { en: 'Politics & Governance', hi: 'राजनीति और सुशासन' },
    shortName: { en: 'Governance', hi: 'सुशासन' },
    icon: 'gavel',
    accent: 'coral',
    coverImage: governanceImg,
  },
  {
    id: 'schemes',
    name: { en: 'Government Schemes', hi: 'सरकारी योजनाएँ' },
    shortName: { en: 'Schemes', hi: 'योजनाएँ' },
    icon: 'policy',
    accent: 'lime',
    coverImage: environmentImg,
  },
  {
    id: 'economy',
    name: { en: 'Economy & Banking', hi: 'अर्थव्यवस्था और बैंकिंग' },
    shortName: { en: 'Economy', hi: 'अर्थव्यवस्था' },
    icon: 'accountBalance',
    accent: 'yellow',
    coverImage: economyImg,
  },
  {
    id: 'science',
    name: { en: 'Science & Technology', hi: 'विज्ञान और प्रौद्योगिकी' },
    shortName: { en: 'Science', hi: 'विज्ञान' },
    icon: 'science',
    accent: 'blue',
    coverImage: scienceImg,
  },
  {
    id: 'space-defence',
    name: { en: 'Space & Defence', hi: 'अंतरिक्ष और रक्षा' },
    shortName: { en: 'Defence', hi: 'रक्षा' },
    icon: 'rocket',
    accent: 'coral',
    coverImage: spaceImg,
  },
  {
    id: 'environment',
    name: { en: 'Environment & Ecology', hi: 'पर्यावरण और पारिस्थितिकी' },
    shortName: { en: 'Environment', hi: 'पर्यावरण' },
    icon: 'eco',
    accent: 'lime',
    coverImage: environmentImg,
  },
  {
    id: 'sports',
    name: { en: 'Sports', hi: 'खेल समाचार' },
    shortName: { en: 'Sports', hi: 'खेल' },
    icon: 'sports',
    accent: 'yellow',
    coverImage: fallbackImg,
  },
  {
    id: 'awards',
    name: { en: 'Awards & Honours', hi: 'पुरस्कार और सम्मान' },
    shortName: { en: 'Awards', hi: 'पुरस्कार' },
    icon: 'award',
    accent: 'coral',
    coverImage: fallbackImg,
  },
  {
    id: 'appointments',
    name: { en: 'Important Appointments', hi: 'प्रमुख नियुक्तियाँ' },
    shortName: { en: 'Appointments', hi: 'नियुक्तियाँ' },
    icon: 'badge',
    accent: 'blue',
    coverImage: governanceImg,
  },
  {
    id: 'reports',
    name: { en: 'Reports & Indexes', hi: 'रिपोर्ट और सूचकांक' },
    shortName: { en: 'Reports', hi: 'रिपोर्ट' },
    icon: 'assessment',
    accent: 'lime',
    coverImage: economyImg,
  },
  {
    id: 'summits',
    name: { en: 'Summits & Conferences', hi: 'शिखर सम्मेलन' },
    shortName: { en: 'Summits', hi: 'सम्मेलन' },
    icon: 'groups',
    accent: 'cream',
    coverImage: fallbackImg,
  },
];
