import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { AIChatCard } from '@/components/ai-chat-card';
import { useAppContext } from '@/context/app-context';

export default function QuestionsScreen() {
  const { countryLabel, regulations } = useAppContext();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#EEF2FF', dark: '#111827' }}
      headerImage={null}>
      <ThemedView style={{ borderRadius: 20, padding: 20, gap: 8, marginBottom: 20 }}>
        <ThemedText type="title">Ask anything</ThemedText>
        <ThemedText style={{ opacity: 0.75 }}>
          Chat privately with Divorce Navigator Copilot. Answers factor in {countryLabel} guidance and
          stay in this device.
        </ThemedText>
      </ThemedView>
      <AIChatCard countryLabel={countryLabel} regulations={regulations} />
    </ParallaxScrollView>
  );
}
