import { AIClassificationResult, WasteCategoryType } from '@/types';
import { WASTE_CATEGORIES, INITIAL_COLLECTION_POINTS } from './mockData';

// Preset sample waste items for Indian demo showcase
export interface PresetSampleItem {
  id: string;
  name: string;
  category: WasteCategoryType;
  image: string;
  icon?: string;
  description: string;
  itemType: 'bottle' | 'battery' | 'phone' | 'box' | 'jar' | 'apple' | 'can' | 'shirt';
}

export const PRESET_SAMPLE_ITEMS: PresetSampleItem[] = [
  {
    id: 'sample-milk-pouch',
    name: 'Amul Taaza Milk Pouch (LDPE #4)',
    category: 'plastic',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80',
    icon: '🥛',
    description: 'Clean rinsed low-density polyethylene pouch with snipped corner tip still attached.',
    itemType: 'bottle'
  },
  {
    id: 'sample-chai-patti',
    name: 'Spent Chai Patti & Ginger Scraps (चाय पत्ती)',
    category: 'organic',
    image: 'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=600&auto=format&fit=crop&q=80',
    icon: '🍃',
    description: 'Biodegradable organic tea leaves washed free of milk fats for rich garden khad (compost).',
    itemType: 'apple'
  },
  {
    id: 'sample-mosquito-repellent',
    name: 'All-Out / GoodKnight Liquid Vaporizer Bottle',
    category: 'hazardous',
    image: 'https://images.unsplash.com/photo-1619725002198-6a689b72f41d?w=600&auto=format&fit=crop&q=80',
    icon: '⚠️',
    description: 'Domestic hazardous insecticide container with pyrethroid chemical active residue.',
    itemType: 'battery'
  },
  {
    id: 'sample-redmi-phone',
    name: 'Defunct Redmi / Android Phone & Cable (ई-कचरा)',
    category: 'ewaste',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80',
    icon: '📱',
    description: 'Printed circuit board with gold/copper contacts and lithium polymer battery.',
    itemType: 'phone'
  },
  {
    id: 'sample-amazon-box',
    name: 'Amazon / Flipkart Corrugated Shipping Carton (गत्ता)',
    category: 'paper',
    image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=600&auto=format&fit=crop&q=80',
    icon: '📦',
    description: 'Dry unsoiled kraft paperboard packaging box ready for Raddi bundling.',
    itemType: 'box'
  },
  {
    id: 'sample-kissan-jar',
    name: 'Kissan Jam / Mixed Pickle Glass Jar (कांच)',
    category: 'glass',
    image: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&auto=format&fit=crop&q=80',
    icon: '🍾',
    description: 'Soda-lime glass container washed clean of pickle oil residue with separate metal lid.',
    itemType: 'jar'
  },
  {
    id: 'sample-thumsup-can',
    name: 'Thums Up / Coke Aluminum Beverage Can',
    category: 'metal',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80',
    icon: '🥫',
    description: '100% infinitely recyclable aluminum alloy beverage body with attached pull-tab.',
    itemType: 'can'
  }
];

export function analyzeWasteImage(
  fileNameOrHint: string,
  samplePresetId?: string
): AIClassificationResult {
  if (samplePresetId) {
    const preset = PRESET_SAMPLE_ITEMS.find((p) => p.id === samplePresetId);
    if (preset) {
      return buildResultForCategory(preset.category, preset.name);
    }
  }

  const query = fileNameOrHint.toLowerCase();

  if (query.includes('chai') || query.includes('tea') || query.includes('sabzi') || query.includes('nirmalya') || query.includes('flower') || query.includes('coconut') || query.includes('nariyal') || query.includes('fruit') || query.includes('peel') || query.includes('organic')) {
    return buildResultForCategory('organic', query.includes('chai') ? 'Spent Chai Patti (चाय पत्ती)' : 'Wet Kitchen / Temple Waste (गीला कचरा)');
  }
  if (query.includes('amul') || query.includes('milk') || query.includes('doodh') || query.includes('bisleri') || query.includes('plastic') || query.includes('kurkure') || query.includes('lays') || query.includes('chips') || query.includes('polybag')) {
    return buildResultForCategory('plastic', query.includes('amul') || query.includes('milk') ? 'Amul Milk Pouch (LDPE #4)' : 'Dry Plastic Packaging (सूखा प्लास्टिक)');
  }
  if (query.includes('phone') || query.includes('redmi') || query.includes('jio') || query.includes('laptop') || query.includes('cable') || query.includes('charger') || query.includes('ewaste') || query.includes('circuit')) {
    return buildResultForCategory('ewaste', query.includes('phone') || query.includes('redmi') ? 'Defunct Smartphone & Cable (ई-कचरा)' : 'Consumer E-Waste Equipment');
  }
  if (query.includes('goodknight') || query.includes('allout') || query.includes('mosquito') || query.includes('batt') || query.includes('medicine') || query.includes('dawa') || query.includes('spray') || query.includes('paint')) {
    return buildResultForCategory('hazardous', query.includes('mosquito') || query.includes('goodknight') ? 'Liquid Vaporizer Repellent (हानिकारक कचरा)' : 'Domestic Hazardous Waste');
  }
  if (query.includes('raddi') || query.includes('paper') || query.includes('amazon') || query.includes('flipkart') || query.includes('box') || query.includes('carton') || query.includes('newspaper') || query.includes('akhbar')) {
    return buildResultForCategory('paper', 'Dry Paper & Raddi Packaging (रद्दी / गत्ता)');
  }
  if (query.includes('jar') || query.includes('pickle') || query.includes('achaar') || query.includes('glass') || query.includes('kissan') || query.includes('bottle')) {
    return buildResultForCategory('glass', 'Clean Glass Bottle / Pickle Jar (कांच)');
  }
  if (query.includes('can') || query.includes('tin') || query.includes('metal') || query.includes('thums') || query.includes('aluminum') || query.includes('steel') || query.includes('loha')) {
    return buildResultForCategory('metal', 'Aluminum Beverage Can (धातु)');
  }
  if (query.includes('kurta') || query.includes('saree') || query.includes('cloth') || query.includes('kapda') || query.includes('jean') || query.includes('textile')) {
    return buildResultForCategory('textile', 'Cotton Apparel / Textile (कपड़ा)');
  }

  // Default fallback
  return buildResultForCategory('plastic', 'Dry Plastic Packaging (सूखा प्लास्टिक)');
}

function buildResultForCategory(category: WasteCategoryType, itemName: string): AIClassificationResult {
  const catInfo = WASTE_CATEGORIES.find((c) => c.id === category) || WASTE_CATEGORIES[0];
  
  const nearestCP = INITIAL_COLLECTION_POINTS.find((cp) =>
    cp.acceptedCategories.includes(category)
  ) || INITIAL_COLLECTION_POINTS[0];

  let pointsEarned = 10;
  let recyclability: AIClassificationResult['recyclability'] = 'High';
  let warning: string | undefined = undefined;

  switch (category) {
    case 'hazardous':
      pointsEarned = 35;
      recyclability = 'Special Handling';
      warning = '⚠️ Swachh Bharat Domestic Hazardous Alert: Do not discard with kitchen trash. Wrap in newspaper with red cross mark.';
      break;
    case 'ewaste':
      pointsEarned = 30;
      recyclability = 'Special Handling';
      warning = '⚠️ EPR E-Waste Rule 2022: Hand over only to authorized PROs / Croma / Reliance Digital kiosks.';
      break;
    case 'organic':
      pointsEarned = 20;
      recyclability = 'High';
      break;
    case 'metal':
      pointsEarned = 15;
      recyclability = 'High';
      break;
    case 'plastic':
      pointsEarned = 10;
      recyclability = 'High';
      break;
    case 'paper':
      pointsEarned = 10;
      recyclability = 'High';
      break;
    case 'glass':
      pointsEarned = 15;
      recyclability = 'High';
      break;
    case 'textile':
      pointsEarned = 15;
      recyclability = 'Moderate';
      break;
  }

  const confidence = Number((94.2 + Math.random() * 5.2).toFixed(1));

  return {
    category,
    categoryName: catInfo.name,
    itemName,
    confidence: Math.min(99.4, confidence),
    recyclability,
    disposalInstructions: catInfo.disposalRules.join(' • '),
    materialComposition: `${catInfo.commonExamples[0]} specification (~94% purity)`,
    pointsEarned,
    estimatedCo2SavedKg: Number((catInfo.co2SavedPerKg * 1.5).toFixed(2)),
    nearestCollectionPoint: {
      name: nearestCP.name,
      distanceKm: nearestCP.distanceKm || 1.4,
      address: nearestCP.address,
      accepts: nearestCP.acceptedCategories
    },
    warning,
    suggestedAction: `Place in the designated ${catInfo.name} stream at ${nearestCP.name}.`
  };
}
