import { useEffect, useState } from 'react';
import { checkSubscription } from '../services/revenuecat';

export function useSubscription() {
  const [isPro, setIsPro] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function check() {
      try {
        const result = await checkSubscription();
        if (mounted) setIsPro(result);
      } catch {
        if (mounted) setIsPro(false);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    check();
    return () => { mounted = false; };
  }, []);

  return { isPro, isLoading, refresh: async () => {
    setIsLoading(true);
    const result = await checkSubscription();
    setIsPro(result);
    setIsLoading(false);
  }};
}
