import { StatusBar } from 'expo-status-bar';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { theme } from '@/constants/theme';

import { useAuthEntry } from '../hooks/useAuthEntry';
import { AuthHeroHeader } from './AuthHeroHeader';
import { HelperCollage } from './HelperCollage';
import { PhoneLoginForm } from './PhoneLoginForm';

export const AuthEntryScreen = () => {
  const { isSubmitting, skipLogin, submitPhone } = useAuthEntry();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          bounces={false}
          contentContainerStyle={styles.content}
          contentInsetAdjustmentBehavior="never"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeroHeader onSkipLogin={skipLogin} />
          <HelperCollage style={styles.collage} />
          <PhoneLoginForm isSubmitting={isSubmitting} onSubmit={submitPhone} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  collage: {
    marginTop: -theme.spacing.xxxl - theme.spacing.md,
  },
});
