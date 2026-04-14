import { ReconstitutionResult } from './types';

const SYRINGE = {
  TOTAL_UNITS: 100,
  ML_PER_UNIT: 0.01,
  TOTAL_ML: 1.0,
} as const;

/**
 * Calculate reconstitution values for a peptide vial.
 *
 * @param vialMg - Total mg of peptide in the vial
 * @param bacWaterMl - Amount of bacteriostatic water added (in mL)
 * @param desiredDoseMcg - Desired dose per injection (in mcg)
 * @returns Concentration, units per dose, total doses, and volume per dose
 */
export function calculateReconstitution(
  vialMg: number,
  bacWaterMl: number,
  desiredDoseMcg: number
): ReconstitutionResult {
  const vialMcg = vialMg * 1000;
  const concentrationMcgPerMl = vialMcg / bacWaterMl;
  const concentrationMcgPerUnit = concentrationMcgPerMl * SYRINGE.ML_PER_UNIT;

  const unitsPerDose = desiredDoseMcg / concentrationMcgPerUnit;
  const volumePerDoseMl = desiredDoseMcg / concentrationMcgPerMl;
  const totalDoses = Math.floor(vialMcg / desiredDoseMcg);

  return {
    concentration_mcg_per_unit: Math.round(concentrationMcgPerUnit * 100) / 100,
    units_per_dose: Math.round(unitsPerDose * 10) / 10,
    total_doses: totalDoses,
    volume_per_dose_ml: Math.round(volumePerDoseMl * 1000) / 1000,
  };
}

/**
 * Parse OCR text from a vial label to extract peptide name and mg amount.
 */
export function parseVialLabel(ocrText: string): {
  peptideName: string | null;
  vialMg: number | null;
} {
  const mgMatch = ocrText.match(/(\d+(?:\.\d+)?)\s*mg/i);
  const vialMg = mgMatch ? parseFloat(mgMatch[1]) : null;

  const knownPeptides = [
    'BPC-157', 'BPC157', 'TB-500', 'TB500',
    'Semaglutide', 'Tirzepatide', 'Retatrutide',
    'CJC-1295', 'CJC1295', 'Ipamorelin',
    'GHRP-6', 'GHRP6', 'GHRP-2', 'GHRP2',
    'GHK-Cu', 'GHK', 'Thymosin Alpha',
    'PT-141', 'PT141', 'Bremelanotide',
    'Melanotan', 'MT-2', 'MT2',
    'AOD-9604', 'AOD9604',
    'Tesamorelin', 'Sermorelin',
    'Epithalon', 'Epitalon',
    'NAD+', 'NAD',
    'Selank', 'Semax',
    'KPV', 'LL-37',
    'Mots-C', 'MOTS-C',
    'SS-31', 'Elamipretide',
    'Dihexa', 'PE-22-28',
  ];

  const upperText = ocrText.toUpperCase();
  let peptideName: string | null = null;

  for (const name of knownPeptides) {
    if (upperText.includes(name.toUpperCase())) {
      peptideName = normalizePeptideName(name);
      break;
    }
  }

  return { peptideName, vialMg };
}

function normalizePeptideName(raw: string): string {
  const normMap: Record<string, string> = {
    'BPC157': 'BPC-157',
    'TB500': 'TB-500',
    'CJC1295': 'CJC-1295',
    'GHRP6': 'GHRP-6',
    'GHRP2': 'GHRP-2',
    'PT141': 'PT-141',
    'MT2': 'MT-2',
    'AOD9604': 'AOD-9604',
  };
  return normMap[raw] || raw;
}
