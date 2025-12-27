import { StyleSheet, View } from 'react-native';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const resourceCards = [
  {
    title: 'Legal playbook',
    summary: 'Break the journey into monthly sprints so every filing feels manageable.',
    highlights: [
      'April: disclosures, initial mediation prep, custody journal',
      'May: parenting plan workshop + case management conference prep',
      'June: settlement model + house equity appraisal',
    ],
  },
  {
    title: 'Financial readiness',
    summary: 'Centralize money moves so both parties see the same truth set.',
    highlights: [
      'Budget snapshot auto-refreshes nightly after you connect banking',
      'Flag contested expenses for reimbursement tracking',
      'Forecast support payments based on the California guideline calculator',
    ],
  },
  {
    title: 'Co-parenting wins',
    summary: 'Small, consistent rituals keep kids insulated from the paperwork.',
    highlights: [
      'Share the weekly “kid briefing” template before handoffs',
      'Archive messages so attorneys can reference agreements quickly',
      'Surface wellbeing metrics (school attendance, activities, sleep)',
    ],
  },
];

const quickLinks = [
  {
    label: 'California Courts Self-Help',
    url: 'https://selfhelp.courts.ca.gov/divorce',
  },
  {
    label: 'Financial disclosures checklist (FL-140)',
    url: 'https://courts.ca.gov/documents/fl140.pdf',
  },
  {
    label: 'Parenting plan workshop replay',
    url: 'https://familieschange.ca.gov/',
  },
];

export default function ResourcesScreen() {
  const colorScheme = useColorScheme();
  const accent = Colors[colorScheme ?? 'light'].tint;

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#FDECF4', dark: '#2A1321' }}
      headerImage={
        <IconSymbol
          name="person.2.fill"
          size={260}
          color="rgba(255,255,255,0.2)"
          style={styles.headerIcon}
        />
      }>
      <ThemedView style={styles.hero}>
        <ThemedText type="title">Resources & Support</ThemedText>
        <ThemedText style={styles.heroCopy}>
          Practical coaching, checklists, and links you can open from your phone during a mediation
          break.
        </ThemedText>
      </ThemedView>

      {resourceCards.map((card) => (
        <ThemedView key={card.title} style={styles.card}>
          <View style={styles.cardHeader}>
            <IconSymbol name="list.bullet.rectangle" size={20} color={accent} />
            <ThemedText type="subtitle">{card.title}</ThemedText>
          </View>
          <ThemedText style={styles.cardSummary}>{card.summary}</ThemedText>
          {card.highlights.map((item) => (
            <View key={item} style={styles.bulletRow}>
              <View style={[styles.bulletDot, { backgroundColor: accent }]} />
              <ThemedText style={styles.bulletText}>{item}</ThemedText>
            </View>
          ))}
        </ThemedView>
      ))}

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Go-to links</ThemedText>
        {quickLinks.map((link) => (
          <View key={link.label} style={styles.linkRow}>
            <ThemedText type="defaultSemiBold" style={styles.linkLabel}>
              {link.label}
            </ThemedText>
            <ExternalLink href={link.url}>
              <ThemedText type="link">Open</ThemedText>
            </ExternalLink>
          </View>
        ))}
      </ThemedView>

      <Collapsible title="Keep everyone in sync">
        <ThemedText>
          Start <ThemedText type="defaultSemiBold">npx expo start --tunnel</ThemedText> on your
          laptop, scan the QR code with the Expo Go app, and this Divorce Navigator UI will hot
          reload on your iPhone while you edit files. Live previews mean no TestFlight builds while
          you iterate on copy or flows during mediation.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Share responsibly">
        <ThemedText>
          Use the Support Hub (tap the card on the Plan tab) to share a redacted summary with your
          spouse or attorney. The app keeps a read-only digest so you can prove exactly which notes
          or expenses were synced.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Self-care rituals">
        <ThemedText>
          Schedule buffer time after every court event, capture emotions in the mood tracker, and
          surface them in therapy — the same rigor you apply to documents should be applied to your
          wellbeing.
        </ThemedText>
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerIcon: {
    alignSelf: 'flex-end',
    marginTop: 24,
    marginRight: -30,
  },
  hero: {
    borderRadius: 20,
    padding: 20,
    gap: 10,
    marginBottom: 20,
  },
  heroCopy: {
    fontSize: 16,
    opacity: 0.75,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    gap: 12,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardSummary: {
    fontSize: 16,
    opacity: 0.9,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  bulletDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
  },
  linkRow: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  linkLabel: {
    flex: 1,
    marginRight: 12,
  },
});
