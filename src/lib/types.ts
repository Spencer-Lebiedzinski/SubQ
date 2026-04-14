export interface Profile {
  id: string;
  display_name: string;
  avatar_url: string | null;
  xp: number;
  level: number;
  current_streak: number;
  longest_streak: number;
  last_log_date: string | null;
  subscription_tier: 'free' | 'pro' | 'lifetime';
  created_at: string;
}

export interface Peptide {
  id: string;
  name: string;
  category: PeptideCategory;
  typical_dose_mcg: number;
  half_life_hours: number;
  storage_notes: string;
  description: string;
  icon_name: string;
}

export type PeptideCategory = 'healing' | 'weight_loss' | 'growth' | 'anti_aging' | 'cognitive' | 'immune' | 'tanning';

export interface Protocol {
  id: string;
  user_id: string;
  peptide_id: string;
  peptide?: Peptide;
  name: string;
  dose_mcg: number;
  frequency: DoseFrequency;
  time_of_day: string;
  start_date: string;
  end_date: string | null;
  is_active: boolean;
  vial_mg: number;
  bac_water_ml: number;
  created_at: string;
}

export type DoseFrequency = 'daily' | 'eod' | '5on2off' | 'mon_wed_fri' | 'weekly' | 'custom';

export interface DoseLog {
  id: string;
  user_id: string;
  protocol_id: string;
  protocol?: Protocol;
  logged_at: string;
  dose_mcg: number;
  injection_site: InjectionSite;
  notes: string;
  xp_earned: number;
  created_at: string;
}

export type InjectionSite =
  | 'abdomen_left'
  | 'abdomen_right'
  | 'thigh_left'
  | 'thigh_right'
  | 'delt_left'
  | 'delt_right'
  | 'glute_left'
  | 'glute_right';

export interface Achievement {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon_name: string;
  xp_reward: number;
  condition_type: AchievementCondition;
  condition_value: number;
}

export type AchievementCondition =
  | 'streak'
  | 'total_logs'
  | 'first_scan'
  | 'first_log'
  | 'protocols_active'
  | 'sites_used'
  | 'level_reached'
  | 'calculations_saved'
  | 'daily_complete'
  | 'speed_log';

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  achievement?: Achievement;
  unlocked_at: string;
}

export interface SavedCalculation {
  id: string;
  user_id: string;
  peptide_name: string;
  vial_mg: number;
  bac_water_ml: number;
  desired_dose_mcg: number;
  units_per_dose: number;
  total_doses: number;
  scanned: boolean;
  created_at: string;
}

export interface ReconstitutionResult {
  concentration_mcg_per_unit: number;
  units_per_dose: number;
  total_doses: number;
  volume_per_dose_ml: number;
}

export const INJECTION_SITE_LABELS: Record<InjectionSite, string> = {
  abdomen_left: 'Left Abdomen',
  abdomen_right: 'Right Abdomen',
  thigh_left: 'Left Thigh',
  thigh_right: 'Right Thigh',
  delt_left: 'Left Delt',
  delt_right: 'Right Delt',
  glute_left: 'Left Glute',
  glute_right: 'Right Glute',
};

export const FREQUENCY_LABELS: Record<DoseFrequency, string> = {
  daily: 'Daily',
  eod: 'Every Other Day',
  '5on2off': '5 On / 2 Off',
  mon_wed_fri: 'Mon / Wed / Fri',
  weekly: 'Weekly',
  custom: 'Custom',
};
