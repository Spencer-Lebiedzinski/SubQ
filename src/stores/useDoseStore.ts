import { create } from 'zustand';
import { DoseLog, InjectionSite } from '../lib/types';
import { supabase } from '../services/supabase';

interface DoseState {
  doses: DoseLog[];
  todaysDoses: DoseLog[];
  isLoading: boolean;
  fetchDoses: (userId: string) => Promise<void>;
  logDose: (dose: {
    user_id: string;
    protocol_id: string;
    dose_mcg: number;
    injection_site: InjectionSite;
    notes: string;
    xp_earned: number;
  }) => Promise<DoseLog | null>;
}

export const useDoseStore = create<DoseState>((set, get) => ({
  doses: [],
  todaysDoses: [],
  isLoading: true,

  fetchDoses: async (userId) => {
    set({ isLoading: true });
    const { data } = await supabase
      .from('dose_logs')
      .select('*, protocol:protocols(*, peptide:peptides(*))')
      .eq('user_id', userId)
      .order('logged_at', { ascending: false })
      .limit(100);

    const doses = (data as DoseLog[]) || [];
    const today = new Date().toISOString().split('T')[0];
    const todaysDoses = doses.filter(
      (d) => d.logged_at.split('T')[0] === today
    );

    set({ doses, todaysDoses, isLoading: false });
  },

  logDose: async (dose) => {
    const { data, error } = await supabase
      .from('dose_logs')
      .insert({
        ...dose,
        logged_at: new Date().toISOString(),
      })
      .select('*, protocol:protocols(*, peptide:peptides(*))')
      .single();

    if (data && !error) {
      const newDose = data as DoseLog;
      const today = new Date().toISOString().split('T')[0];
      set({
        doses: [newDose, ...get().doses],
        todaysDoses:
          newDose.logged_at.split('T')[0] === today
            ? [newDose, ...get().todaysDoses]
            : get().todaysDoses,
      });
      return newDose;
    }
    return null;
  },
}));
