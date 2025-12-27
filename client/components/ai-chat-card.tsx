import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { RegulationNote } from '@/context/app-context';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

type AIChatCardProps = {
  countryLabel: string;
  regulations: RegulationNote[];
};

const API_URL = 'https://api.openai.com/v1/chat/completions';
const MODEL = 'gpt-4o-mini';

export function AIChatCard({ countryLabel, regulations }: AIChatCardProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [escalationQueued, setEscalationQueued] = useState(false);

  const apiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
  const supportPhone = process.env.EXPO_PUBLIC_SUPPORT_PHONE ?? '(888) 555-0110';
  const supportEmail = process.env.EXPO_PUBLIC_SUPPORT_EMAIL;
  const normalizedPhone = supportPhone.replace(/[^+\d]/g, '');

  const regulationSummary = useMemo(() => {
    if (!regulations.length) return 'No regulation data available.';
    return regulations
      .slice(0, 3)
      .map((rule, index) => `${index + 1}. ${rule.title}: ${rule.summary}`)
      .join(' ');
  }, [regulations]);

  const systemPrompt = useMemo(
    () =>
      `You are Divorce Navigator Copilot, an empathetic chat partner for people managing a divorce plan. Always stay concise (<=120 words), actionable, and calm. When giving suggestions, align them with the user's jurisdiction (${countryLabel}). Key rules to keep in mind: ${regulationSummary}. If the user asks for legal advice, add a reminder to consult their attorney.`,
    [countryLabel, regulationSummary],
  );

  const ensureAgentHandoff = () => {
    if (escalationQueued) return;
    setEscalationQueued(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `agent-${Date.now()}`,
        role: 'assistant',
        text: `I'm looping in a human specialist now. You can call us at ${supportPhone} or wait for a callback within 15 minutes.`,
      },
    ]);
  };

  const triggerAgentCall = () => {
    ensureAgentHandoff();
    if (normalizedPhone.length > 0) {
      Linking.openURL(`tel:${normalizedPhone}`).catch(() => {
        setError('Unable to open the phone dialer right now.');
      });
    } else if (supportEmail) {
      Linking.openURL(`mailto:${supportEmail}`).catch(() => {
        setError('Unable to open your email client right now.');
      });
    }
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    if (!apiKey) {
      setError(
        'Missing OpenAI API key. Set EXPO_PUBLIC_OPENAI_API_KEY in your env before chatting.',
      );
      return;
    }

    setError(null);
    const newMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, newMessage]);
    const needsAgent = /not satisfied|unsatisfied|not happy|unhappy|human agent|live agent|talk to a person|representative/i.test(
      trimmed.toLowerCase(),
    );

    if (needsAgent) {
      ensureAgentHandoff();
      setIsLoading(false);
      setInput('');
      return;
    }

    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: MODEL,
          temperature: 0.4,
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages.map((msg) => ({ role: msg.role, content: msg.text })),
            { role: 'user', content: trimmed },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`API error ${response.status}`);
      }
      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content?.trim();
      if (!content) {
        throw new Error('No response from model');
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: content,
        },
      ]);
    } catch (err) {
      const fallback =
        err instanceof Error ? err.message : 'Unable to fetch AI response right now.';
      setError(fallback);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: 'I had trouble reaching the assistant. Please try again shortly.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemedView style={styles.card}>
      <ThemedText type="subtitle">Ask Divorce Navigator Copilot</ThemedText>
      <ThemedText style={styles.caption}>
        AI assistant grounded in {countryLabel} guidance.
      </ThemedText>

      <View style={styles.messages}>
        {messages.length === 0 && (
          <ThemedText style={styles.placeholder}>
            Example: “What should I prepare before mediation next week?”
          </ThemedText>
        )}
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.bubble,
              msg.role === 'assistant' ? styles.assistantBubble : styles.userBubble,
            ]}>
            <ThemedText style={styles.bubbleAuthor}>
              {msg.role === 'assistant' ? 'Copilot' : 'You'}
            </ThemedText>
            <ThemedText>{msg.text}</ThemedText>
          </View>
        ))}
      </View>

      {escalationQueued && (
        <View style={styles.agentBanner}>
          <ThemedText type="defaultSemiBold">We&apos;re connecting you to an agent.</ThemedText>
          <ThemedText style={styles.caption}>
            Tap below if you’d like to call right away or reply with details for the specialist.
          </ThemedText>
          <TouchableOpacity style={styles.agentButton} onPress={triggerAgentCall}>
            <ThemedText style={styles.agentButtonLabel}>Call {supportPhone}</ThemedText>
          </TouchableOpacity>
          {supportEmail && (
            <TouchableOpacity
              style={[styles.agentButton, styles.agentEmailButton]}
              onPress={() => {
                ensureAgentHandoff();
                Linking.openURL(`mailto:${supportEmail}`).catch(() => {
                  setError('Unable to open your email client right now.');
                });
              }}>
              <ThemedText style={styles.agentEmailLabel}>Email {supportEmail}</ThemedText>
            </TouchableOpacity>
          )}
        </View>
      )}

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ask a question..."
          value={input}
          onChangeText={setInput}
          editable={!isLoading}
          multiline
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend} disabled={isLoading}>
          {isLoading ? <ActivityIndicator color="#fff" /> : <ThemedText style={styles.sendText}>Send</ThemedText>}
        </TouchableOpacity>
      </View>
      {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    gap: 12,
    marginBottom: 20,
  },
  caption: {
    opacity: 0.75,
  },
  messages: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.08)',
    padding: 12,
    gap: 8,
    minHeight: 110,
  },
  placeholder: {
    opacity: 0.6,
    fontSize: 14,
  },
  bubble: {
    borderRadius: 12,
    padding: 10,
    gap: 6,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.04)',
  },
  bubbleAuthor: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.7,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.12)',
    padding: 10,
    backgroundColor: '#fff',
  },
  sendButton: {
    borderRadius: 12,
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: {
    color: '#fff',
    fontWeight: '600',
  },
  errorText: {
    color: '#DC2626',
  },
  agentBanner: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(37,99,235,0.3)',
    padding: 14,
    gap: 10,
    backgroundColor: 'rgba(37, 99, 235, 0.08)',
  },
  agentButton: {
    borderRadius: 12,
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    alignItems: 'center',
  },
  agentButtonLabel: {
    color: '#fff',
    fontWeight: '600',
  },
  agentEmailButton: {
    backgroundColor: '#fff',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(37,99,235,0.4)',
  },
  agentEmailLabel: {
    color: '#2563EB',
    fontWeight: '600',
  },
});
