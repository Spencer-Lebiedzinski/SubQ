import { create } from 'zustand';
import { Profile } from '../lib/types';
import { supabase } from '../services/supabase';
import { calculateLevel } from '../lib/xp';
import { format } from 'date-fns';

interface UserState {
  profile: Profile | null;
  isLoading: boolean;
  fetchProfile: (userId: string) => Promise<void>;
  addXP: (amount: number) => Promise<void>;
  updateStreak: (newStreak: number) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: null,
  isLoading: true,

  fetchProfile: async (userId: string) => {
    set({ isLoading: true });
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (data) {
      set({ profile: data as Profile, isLoading: false });
    } else {
      set({ isLoading: false });
    }
  },

  addXP: async (amount: number) => {
    const { profile } = get();
    if (!profile) return;

    const newXp = profile.xp + amount;
    const newLevel = calculateLevel(newXp);

    const { error } = await supabase
      .from('profiles')
      .update({ xp: newXp, level: newLevel })
      .eq('id', profile.id);

    if (!error) {
      set({ profile: { ...profile, xp: newXp, level: newLevel } });
    }
  },

  updateStreak: async (newStreak: number) => {
    const { profile } = get();
    if (!profile) return;

    const today = format(new Date(), 'yyyy-MM-dd');
    const longestStreak = Math.max(profile.longest_streak, newStreak);

    const { error } = await supabase
      .from('profiles')
      .update({
        current_streak: newStreak,
        longest_streak: longestStreak,
        last_log_date: today,
      })
      .eq('id', profile.id);

    if (!error) {
      set({
        profile: {
          ...profile,
          current_streak: newStreak,
          longest_streak: longestStreak,
          last_log_date: today,
        },
      });
    }
  },
}));
