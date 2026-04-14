import { create } from 'zustand';
import { Achievement, UserAchievement } from '../lib/types';
import { supabase } from '../services/supabase';
import achievementsData from '../data/achievements.json';

interface AchievementState {
  achievements: Achievement[];
  userAchievements: UserAchievement[];
  pendingUnlock: Achievement | null;
  isLoading: boolean;
  initialize: () => void;
  fetchUserAchievements: (userId: string) => Promise<void>;
  checkAndUnlock: (userId: string, context: AchievementContext) => Promise<Achievement | null>;
  dismissPending: () => void;
}

export interface AchievementContext {
  totalLogs: number;
  currentStreak: number;
  activeProtocols: number;
  sitesUsed: number;
  level: number;
  calculationsSaved: number;
  hasScanned: boolean;
  hasLoggedFirst: boolean;
}

export const useAchievementStore = create<AchievementState>((set, get) => ({
  achievements: [],
  userAchievements: [],
  pendingUnlock: null,
  isLoading: true,

  initialize: () => {
    set({ achievements: achievementsData as Achievement[] });
  },

  fetchUserAchievements: async (userId) => {
    set({ isLoading: true });
    const { data } = await supabase
      .from('user_achievements')
      .select('*, achievement:achievements(*)')
      .eq('user_id', userId);

    set({ userAchievements: (data as UserAchievement[]) || [], isLoading: false });
  },

  checkAndUnlock: async (userId, context) => {
    const { achievements, userAchievements } = get();
    const unlockedSlugs = new Set(
      userAchievements.map((ua) => ua.achievement?.slug || '')
    );

    for (const achievement of achievements) {
      if (unlockedSlugs.has(achievement.slug)) continue;

      let met = false;
      switch (achievement.condition_type) {
        case 'first_log':
          met = context.hasLoggedFirst;
          break;
        case 'first_scan':
          met = context.hasScanned;
          break;
        case 'streak':
          met = context.currentStreak >= achievement.condition_value;
          break;
        case 'total_logs':
          met = context.totalLogs >= achievement.condition_value;
          break;
        case 'protocols_active':
          met = context.activeProtocols >= achievement.condition_value;
          break;
        case 'sites_used':
          met = context.sitesUsed >= achievement.condition_value;
          break;
        case 'level_reached':
          met = context.level >= achievement.condition_value;
          break;
        case 'calculations_saved':
          met = context.calculationsSaved >= achievement.condition_value;
          break;
      }

      if (met) {
        const { data } = await supabase
          .from('user_achievements')
          .insert({
            user_id: userId,
            achievement_id: achievement.id,
            unlocked_at: new Date().toISOString(),
          })
          .select('*, achievement:achievements(*)')
          .single();

        if (data) {
          set({
            userAchievements: [...get().userAchievements, data as UserAchievement],
            pendingUnlock: achievement,
          });
          return achievement;
        }
      }
    }
    return null;
  },

  dismissPending: () => set({ pendingUnlock: null }),
}));
