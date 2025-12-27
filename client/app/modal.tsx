import { Link, Redirect } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppContext } from '@/context/app-context';

const sharingSteps = [
  'Start `npx expo start --tunnel` so your iPhone can find the project even on guest Wi-Fi.',
  'Open Expo Go, scan the QR code, and hand the device to your spouse or attorney when ready.',
  'Tap “Share read-only snapshot” to freeze the current checklist for your records.',
];

export default function SupportModal() {
  const colorScheme = useColorScheme();
  const accent = Colors[colorScheme ?? 'light'].tint;
  const { user } = useAppContext();

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <IconSymbol name="message.fill" color={accent} size={30} />
        <ThemedText type="title">Support Hub</ThemedText>
      </View>
      <ThemedText style={styles.bodyCopy}>
        Use this space before a mediation or attorney call to decide what you want to share. Nothing
        is uploaded unless you explicitly share the QR code or snapshot.
      </ThemedText>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Share a live view</ThemedText>
        {sharingSteps.map((step) => (
          <View key={step} style={styles.stepRow}>
            <View style={[styles.stepBadge, { borderColor: `${accent}55` }]}>
              <IconSymbol name="checkmark.seal.fill" size={16} color={accent} />
            </View>
            <ThemedText style={styles.stepText}>{step}</ThemedText>
          </View>
        ))}
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Need an emergency signal?</ThemedText>
        <ThemedText style={styles.bodyCopy}>
          Long-press the Divorce Navigator icon on your home screen for the “Need backup” shortcut.
          It pings everyone on your support team with your last known status from the Plan tab.
        </ThemedText>
      </ThemedView>

      <Link href="/" dismissTo asChild>
        <ThemedText type="link" style={styles.dismiss}>
          Back to plan
        </ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 20,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bodyCopy: {
    fontSize: 15,
    opacity: 0.85,
  },
  card: {
    padding: 20,
    borderRadius: 20,
    gap: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    flex: 1,
    fontSize: 15,
  },
  dismiss: {
    alignSelf: 'center',
    marginTop: 12,
  },
});
