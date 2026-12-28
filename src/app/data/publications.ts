import type { Publication } from '../core/models/publication.model';
const citation = { authors: 'C. Ben Abdallah et al.', conference: 'IEEE SSD 2025' };
export const localizationPapers: Publication[] = [
  {
    ...citation,
    title:
      'Improved Multi-Output AI for Indoor Localization Application Based on Real Data Measurements',
    pages: '318–323',
  },
  {
    ...citation,
    title:
      'AI-Enhanced Wide Range Fingerprinting Localization for Low-Energy Wireless Sensor Networks',
    pages: '738–742',
  },
];
