import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ACCESS_CODES, Role, useAppContext } from '@/context/app-context';

export default function LoginScreen() {
  const router = useRouter();
  const { login, user } = useAppContext();
  const [role, setRole] = useState<Role>('user');
  const [name, setName] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const isFormValid = accessCode.trim().length > 0;

  useEffect(() => {
    if (user) {
      router.replace('/(tabs)');
    }
  }, [user, router]);

  const handleSubmit = () => {
    try {
      login({ role, name, accessCode });
      router.replace('/(tabs)');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to log in. Try again.';
      setError(message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}>
      <ThemedView style={styles.container}>
        <View style={styles.hero}>
          <IconSymbol name="checkmark.seal.fill" color="#2563EB" size={36} />
          <View>
            <ThemedText type="title">Divorce Navigator</ThemedText>
            <ThemedText style={styles.caption}>Secure login for admins and case participants</ThemedText>
          </View>
        </View>

        <View style={styles.card}>
          <ThemedText type="subtitle">Choose your role</ThemedText>
          <View style={styles.roleToggle}>
            {(['user', 'admin'] as Role[]).map((option) => {
              const isSelected = role === option;
              return (
                <TouchableOpacity
                  key={option}
                  style={[styles.roleChip, isSelected && styles.roleChipActive]}
                  onPress={() => setRole(option)}>
                  <ThemedText
                    style={[styles.roleChipLabel, isSelected && styles.roleChipLabelActive]}>
                    {option === 'admin' ? 'Admin' : 'Case participant'}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </View>
          <TextInput
            style={styles.input}
            placeholder="Preferred name"
            placeholderTextColor="rgba(0,0,0,0.4)"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
          <TextInput
            style={styles.input}
            placeholder={
              role === 'admin'
                ? `Admin access code (${ACCESS_CODES.admin})`
                : `User access code (${ACCESS_CODES.user})`
            }
            placeholderTextColor="rgba(0,0,0,0.4)"
            value={accessCode}
            onChangeText={setAccessCode}
            secureTextEntry
          />

          {!!error && (
            <ThemedText style={styles.errorText} accessibilityRole="alert">
              {error}
            </ThemedText>
          )}

          <TouchableOpacity
            style={[styles.primaryButton, !isFormValid && styles.primaryButtonDisabled]}
            onPress={handleSubmit}
            disabled={!isFormValid}>
            <ThemedText style={styles.primaryButtonLabel}>Sign in</ThemedText>
          </TouchableOpacity>
        </View>

        <ThemedText style={styles.helperText}>
          Admins can add legal + therapy contacts once logged in. Share the user access code with your
          spouse or therapist so they can view the same schedule without editing rights.
        </ThemedText>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 24,
  },
  hero: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  caption: {
    fontSize: 14,
    opacity: 0.8,
  },
  card: {
    borderRadius: 24,
    padding: 20,
    gap: 14,
  },
  roleToggle: {
    flexDirection: 'row',
    gap: 12,
  },
  roleChip: {
    flex: 1,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.15)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  roleChipActive: {
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    borderColor: '#2563EB',
  },
  roleChipLabel: {
    fontSize: 15,
  },
  roleChipLabelActive: {
    color: '#2563EB',
    fontWeight: '600',
  },
  input: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.15)',
    padding: 14,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  helperText: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
  },
});
