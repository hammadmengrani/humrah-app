import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Button } from '@/components/ui/Button';
import { OtpInput } from '@/components/ui/OtpInput';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { theme } from '@/constants/theme';

export interface OtpVerificationScreenProps {
  phone: string;
}

const OTP_LENGTH = 4;
const RESEND_SECONDS = 45;

export const OtpVerificationScreen = ({ phone }: OtpVerificationScreenProps) => {
  const [code, setCode] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleVerify = (otpCode: string) => {
    if (otpCode.length < OTP_LENGTH || isVerifying) {
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      router.replace('/(auth)/referral');
    }, 350);
  };

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    if (nextCode.length === OTP_LENGTH) {
      handleVerify(nextCode);
    }
  };

  const handleResend = () => {
    if (secondsLeft > 0) {
      return;
    }
    setCode('');
    setSecondsLeft(RESEND_SECONDS);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScreenHeader title="OTP verification" onBack={() => router.back()} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.body}
      >
        <View style={styles.content}>
          <Text style={styles.heading}>Enter the OTP sent to</Text>
          <Text style={styles.phoneText}>{phone || '+92 300 0000000'}</Text>

          <OtpInput
            length={OTP_LENGTH}
            onChange={handleCodeChange}
            style={styles.otpWrapper}
            value={code}
          />

          <View style={styles.resendRow}>
            {secondsLeft > 0 ? (
              <Text style={styles.timerText}>Resend SMS in {secondsLeft}s</Text>
            ) : (
              <Pressable onPress={handleResend}>
                <Text style={styles.resendLink}>Resend SMS</Text>
              </Pressable>
            )}
          </View>
        </View>

        <View style={styles.footer}>
          <Button
            disabled={code.length < OTP_LENGTH}
            label="Verify"
            loading={isVerifying}
            onPress={() => handleVerify(code)}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  body: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.xl,
  },
  content: {
    alignItems: 'center',
    paddingTop: theme.spacing.xxxl,
  },
  heading: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  phoneText: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'center',
  },
  otpWrapper: {
    marginTop: theme.spacing.xxl,
  },
  resendRow: {
    marginTop: theme.spacing.xl,
  },
  timerText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  resendLink: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    paddingBottom: theme.spacing.xxl,
  },
});
