import { EcoImpactMetrics, WasteCategoryType } from '@/types';
import { WASTE_CATEGORIES } from './mockData';

/**
 * Scientifically grounded environmental impact calculation methodology:
 * 
 * Sources & Benchmarks:
 * - EPA WARM (Waste Reduction Model) v15
 * - Ecoinvent LCA Database 3.8
 * 
 * Conversion Factors:
 * - Average Recyclables Diversion CO2e factor: ~1.82 kg CO2e per kg mixed recyclables
 * - Urban mature tree absorption: ~21.77 kg CO2 / year (~0.046 trees equivalent per kg CO2 saved)
 * - Average municipal water conservation: ~16.4 Liters / kg of recycled paper/plastic
 * - Landfill density displaced: ~0.0022 m³ / kg of compacted sorted waste
 * - Grid electricity conserved (embodied production energy): ~2.4 kWh / kg of recycled materials
 */

export function calculatePersonalImpact(wasteDivertedKg: number): EcoImpactMetrics {
  const co2SavedKg = Number((wasteDivertedKg * 1.82).toFixed(2));
  const treesEquivalent = Number((co2SavedKg / 21.77).toFixed(2));
  const waterSavedLiters = Number((wasteDivertedKg * 16.4).toFixed(1));
  const landfillSpaceSavedM3 = Number((wasteDivertedKg * 0.0022).toFixed(3));
  const electricitySavedKwh = Number((wasteDivertedKg * 2.4).toFixed(1));

  return {
    totalWasteDivertedKg: Number(wasteDivertedKg.toFixed(1)),
    totalCo2SavedKg: co2SavedKg,
    treesEquivalent,
    waterSavedLiters,
    landfillSpaceSavedM3,
    electricitySavedKwh,
  };
}

export function calculateCategoryImpact(category: WasteCategoryType, weightKg: number): number {
  const cat = WASTE_CATEGORIES.find((c) => c.id === category);
  const factor = cat ? cat.co2SavedPerKg : 1.5;
  return Number((weightKg * factor).toFixed(2));
}
