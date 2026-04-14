// XP rewards
export const XP = {
  LOG_DOSE: 25,
  LOG_ON_SCHEDULE: 40,
  DAILY_COMPLETE: 50,
  FIRST_SCAN: 15,
  SAVE_CALCULATION: 10,
  STREAK_MULTIPLIER_BASE: 10,
} as const;

// Level titles
export const LEVEL_TITLES: Record<string, string> = {
  '1': 'Rookie Researcher',
  '5': 'Lab Tech',
  '10': 'Peptide Scientist',
  '20': 'Bio-Hacker Elite',
  '30': 'SubQ Legend',
};

export function getLevelTitle(level: number): string {
  if (level >= 30) return LEVEL_TITLES['30'];
  if (level >= 20) return LEVEL_TITLES['20'];
  if (level >= 10) return LEVEL_TITLES['10'];
  if (level >= 5) return LEVEL_TITLES['5'];
  return LEVEL_TITLES['1'];
}

// Streak milestones
export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 90, 180, 365] as const;

// Syringe constants (insulin syringe U-100)
export const SYRINGE = {
  TOTAL_UNITS: 100,
  ML_PER_UNIT: 0.01,
  TOTAL_ML: 1.0,
} as const;

// Subscription product IDs (RevenueCat)
export const RC_PRODUCTS = {
  MONTHLY: 'subq_pro_monthly',
  ANNUAL: 'subq_pro_annual',
  LIFETIME: 'subq_pro_lifetime',
} as const;

export const RC_ENTITLEMENT = 'pro' as const;

// Supabase config - replace with your actual values
export const SUPABASE_URL = 'https://your-project.supabase.co';
export const SUPABASE_ANON_KEY = 'your-anon-key';

// RevenueCat API keys - replace with your actual values
export const RC_API_KEY_IOS = 'your-revenuecat-ios-key';
export const RC_API_KEY_ANDROID = 'your-revenuecat-android-key';
