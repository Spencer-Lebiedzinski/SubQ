import { create } from 'zustand';
import { Protocol } from '../lib/types';
import { supabase } from '../services/supabase';

interface ProtocolState {
  protocols: Protocol[];
  isLoading: boolean;
  fetchProtocols: (userId: string) => Promise<void>;
  addProtocol: (protocol: Omit<Protocol, 'id' | 'created_at'>) => Promise<Protocol | null>;
  updateProtocol: (id: string, updates: Partial<Protocol>) => Promise<void>;
  deleteProtocol: (id: string) => Promise<void>;
}

export const useProtocolStore = create<ProtocolState>((set, get) => ({
  protocols: [],
  isLoading: true,

  fetchProtocols: async (userId) => {
    set({ isLoading: true });
    const { data } = await supabase
      .from('protocols')
      .select('*, peptide:peptides(*)')
      .eq('user_id', userId)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    set({ protocols: (data as Protocol[]) || [], isLoading: false });
  },

  addProtocol: async (protocol) => {
    const { data, error } = await supabase
      .from('protocols')
      .insert(protocol)
      .select('*, peptide:peptides(*)')
      .single();

    if (data && !error) {
      set({ protocols: [data as Protocol, ...get().protocols] });
      return data as Protocol;
    }
    return null;
  },

  updateProtocol: async (id, updates) => {
    const { error } = await supabase
      .from('protocols')
      .update(updates)
      .eq('id', id);

    if (!error) {
      set({
        protocols: get().protocols.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        ),
      });
    }
  },

  deleteProtocol: async (id) => {
    await supabase.from('protocols').update({ is_active: false }).eq('id', id);
    set({ protocols: get().protocols.filter((p) => p.id !== id) });
  },
}));
