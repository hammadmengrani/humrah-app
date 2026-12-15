import { router } from 'expo-router';
import { useEffect, useRef } from 'react';

import { useAuthEntry } from '@/features/auth/hooks/useAuthEntry';
import { SplashScreenContent } from '@/features/splash/components/SplashScreenContent';

export default function SplashRoute() {
  const { resolveInitialRoute } = useAuthEntry();
  const hasNavigated = useRef(false);

  useEffect(() => {
    let isCancelled = false;

    resolveInitialRoute().then((route) => {
      if (!isCancelled && !hasNavigated.current) {
        hasNavigated.current = true;
        router.replace(route);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [resolveInitialRoute]);

  return <SplashScreenContent />;
}
