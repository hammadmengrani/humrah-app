import { router } from 'expo-router';
import { useCallback, useState } from 'react';

import { getGuestMode, setGuestMode } from '../services/authSession';

const SPLASH_DURATION_MS = 1500;
const SUBMIT_FEEDBACK_MS = 600;

const wait = (duration: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, duration);
  });

export const useAuthEntry = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitPhone = useCallback(
    async (phoneNumber: string, whatsappOptIn: boolean) => {
      if (isSubmitting) {
        return;
      }

      setIsSubmitting(true);

      try {
        await wait(SUBMIT_FEEDBACK_MS);
        router.push({
          pathname: '/(auth)/otp',
          params: {
            phone: `+92 ${phoneNumber}`,
            whatsappOptIn: whatsappOptIn ? '1' : '0',
          },
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [isSubmitting],
  );

  const skipLogin = useCallback(async () => {
    await setGuestMode(true);
    router.replace('/(app)/home');
  }, []);

  const resolveInitialRoute = useCallback(async (): Promise<string> => {
    const [isGuest] = await Promise.all([getGuestMode(), wait(SPLASH_DURATION_MS)]);

    return isGuest ? '/(app)/home' : '/(auth)/login';
  }, []);

  return {
    isSubmitting,
    resolveInitialRoute,
    skipLogin,
    submitPhone,
  };
};
