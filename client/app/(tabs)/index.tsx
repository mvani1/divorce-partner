import { useMemo, useState } from 'react';
import { Link } from 'expo-router';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Consultant, ConsultantDraft, useAppContext } from '@/context/app-context';

type TaskStatus = 'open' | 'inProgress' | 'waiting';
type IconName = Parameters<typeof IconSymbol>[0]['name'];

type ChecklistItem = {
  title: string;
  due: string;
  owner: string;
  status: TaskStatus;
};

type TimelineItem = {
  title: string;
  detail: string;
  status: 'done' | 'current' | 'upcoming';
};

type QuickAction = {
  label: string;
  helper: string;
  icon: IconName;
};

type ConsultantPanel = {
  id: 'legal' | 'therapy';
  title: string;
  description: string;
  color: string;
  icon: IconName;
  contacts: Consultant[];
};

const statusCopy: Record<TaskStatus, string> = {
  open: 'Needs action',
  inProgress: 'In progress',
  waiting: 'Waiting',
};

const statusColors: Record<TaskStatus, string> = {
  open: '#F7C948',
  inProgress: '#A78BFA',
  waiting: '#7DD3FC',
};

const checklist: ChecklistItem[] = [
  {
    title: 'Upload 2023 tax returns for both parties',
    due: 'Apr 29',
    owner: 'You',
    status: 'open',
  },
  {
    title: 'Confirm May childcare schedule for mediation',
    due: 'Apr 27',
    owner: 'Jordan Lee',
    status: 'inProgress',
  },
  {
    title: 'Review attorney feedback on preliminary disclosures',
    due: 'Apr 30',
    owner: 'You',
    status: 'waiting',
  },
];

const quickActions: QuickAction[] = [
  {
    label: 'Add document',
    helper: 'Scan or upload a PDF',
    icon: 'doc.text.fill',
  },
  {
    label: 'Log expense',
    helper: 'Track reimbursements',
    icon: 'briefcase.fill',
  },
  {
    label: 'Share update',
    helper: 'Message your team',
    icon: 'message.fill',
  },
  {
    label: 'Book check-in',
    helper: '15-min attorney call',
    icon: 'calendar',
  },
];

const timeline: TimelineItem[] = [
  {
    title: 'Petition filed & served',
    detail: 'Completed Apr 2 • Case #DVR-2041',
    status: 'done',
  },
  {
    title: 'Preliminary financial disclosures',
    detail: 'Due Apr 30 • Waiting on 401(k) statement',
    status: 'current',
  },
  {
    title: 'Parenting plan workshop',
    detail: 'May 6 • Virtual with mediator Priya Patel',
    status: 'upcoming',
  },
  {
    title: 'Case management conference',
    detail: 'May 21 • Santa Clara County',
    status: 'upcoming',
  },
];

const caseProgress = 0.62;

const emptyContact: ConsultantDraft = {
  name: '',
  title: '',
  org: '',
  phone: '',
  email: '',
  specialty: '',
  notes: '',
};

export default function PlanScreen() {
  const colorScheme = useColorScheme();
  const accent = Colors[colorScheme ?? 'light'].tint;
  const {
    user,
    logout,
    legalContacts,
    therapyContacts,
    addContact,
    updateContact,
    countryLabel,
    regulations,
    processGuide,
  } = useAppContext();
  const [expandedContact, setExpandedContact] = useState<string | null>(null);
  const [activeForm, setActiveForm] = useState<'legal' | 'therapy' | null>(null);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [draftContact, setDraftContact] = useState<ConsultantDraft>(emptyContact);
  const progressPercent = Math.round(caseProgress * 100);
  const isAdmin = user?.role === 'admin';
  const consultantPanels = useMemo<ConsultantPanel[]>(
    () => [
      {
        id: 'legal',
        title: 'Legal consultation panel',
        description: 'Tap a name to copy their preferred contact details before a filing or mediation.',
        color: '#2563EB',
        icon: 'briefcase.fill',
        contacts: legalContacts,
      },
      {
        id: 'therapy',
        title: 'Therapy & wellbeing panel',
        description: 'Use this list to loop in emotional support without digging through emails.',
        color: '#DB2777',
        icon: 'person.2.fill',
        contacts: therapyContacts,
      },
    ],
    [legalContacts, therapyContacts],
  );
  const isFormValid = draftContact.name.trim().length > 0 && draftContact.phone.trim().length > 0;
  const editingContactName = useMemo(() => {
    const allContacts = [...legalContacts, ...therapyContacts];
    return allContacts.find((contact) => contact.id === editingContactId)?.name ?? '';
  }, [editingContactId, legalContacts, therapyContacts]);

  const resetForm = () => {
    setActiveForm(null);
    setFormMode('add');
    setEditingContactId(null);
    setDraftContact(emptyContact);
  };

  const openForm = (panel: 'legal' | 'therapy') => {
    setExpandedContact(null);
    setFormMode('add');
    setEditingContactId(null);
    setActiveForm(panel);
    setDraftContact(emptyContact);
  };

  const handleSaveContact = () => {
    if (!activeForm) return;
    if (formMode === 'edit' && editingContactId) {
      updateContact(activeForm, editingContactId, draftContact);
    } else {
      addContact(activeForm, draftContact);
    }
    resetForm();
  };

  const updateDraft = (field: keyof ConsultantDraft, value: string) => {
    setDraftContact((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogout = () => {
    logout();
    setExpandedContact(null);
    resetForm();
  };

  const startEditContact = (panel: 'legal' | 'therapy', contact: Consultant) => {
    setExpandedContact(contact.id);
    setActiveForm(panel);
    setFormMode('edit');
    setEditingContactId(contact.id);
    setDraftContact({
      name: contact.name,
      title: contact.title,
      org: contact.org,
      phone: contact.phone,
      email: contact.email,
      specialty: contact.specialty,
      notes: contact.notes,
    });
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#EEF4FF', dark: '#0F1624' }}
      headerImage={
        <IconSymbol
          name="checkmark.seal.fill"
          size={280}
          color="rgba(255,255,255,0.15)"
          style={styles.headerIcon}
        />
      }>
      <ThemedView style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <View>
            <ThemedText type="subtitle">
              {user ? `Hi, ${user.name}` : 'Hi there'}
            </ThemedText>
            <ThemedText style={styles.caption}>
              {user?.role === 'admin' ? 'Admin access · can edit contacts' : 'Viewer access · read only'}
            </ThemedText>
          </View>
          {user && (
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <ThemedText style={styles.logoutLabel}>Log out</ThemedText>
            </TouchableOpacity>
          )}
        </View>
        <ThemedText type="title">Divorce Navigator</ThemedText>
        <ThemedText style={styles.caption}>DVR-2041 • Santa Clara County Superior Court</ThemedText>
        <ThemedText style={styles.caption}>Local guidance · {countryLabel}</ThemedText>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPercent}%`, backgroundColor: accent }]} />
        </View>
        <View style={styles.heroMeta}>
          <View>
            <ThemedText type="subtitle">{progressPercent}%</ThemedText>
            <ThemedText style={styles.caption}>Plan complete</ThemedText>
          </View>
          <View>
            <ThemedText type="subtitle">Next</ThemedText>
            <ThemedText style={styles.caption}>Financial disclosures</ThemedText>
          </View>
          <View>
            <ThemedText type="subtitle">Fri 10:30a</ThemedText>
            <ThemedText style={styles.caption}>Attorney sync</ThemedText>
          </View>
        </View>
      </ThemedView>

      {isAdmin && (
        <View style={styles.topActionRow}>
          <TouchableOpacity style={styles.topActionButton} onPress={() => openForm('legal')}>
            <IconSymbol name="plus.circle.fill" size={18} color="#2563EB" />
            <ThemedText style={[styles.contactChipText, { color: '#2563EB' }]}>
              Add legal contact
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.topActionButton} onPress={() => openForm('therapy')}>
            <IconSymbol name="plus.circle.fill" size={18} color="#DB2777" />
            <ThemedText style={[styles.contactChipText, { color: '#DB2777' }]}>
              Add therapy contact
            </ThemedText>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.sectionHeader}>
        <ThemedText type="subtitle">This week&apos;s focus</ThemedText>
        <ThemedText style={styles.caption}>Auto-saves & syncs live</ThemedText>
      </View>
      <ThemedView style={styles.card}>
        {checklist.map((item, index) => (
          <View
            key={item.title}
            style={[styles.row, index !== checklist.length - 1 && styles.rowDivider]}>
            <View style={styles.rowMain}>
              <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
              <ThemedText style={styles.caption}>
                Due {item.due} • Owner: {item.owner}
              </ThemedText>
            </View>
            <View style={[styles.statusPill, { backgroundColor: statusColors[item.status] }]}>
              <ThemedText style={styles.statusText}>{statusCopy[item.status]}</ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>

      <ThemedView style={[styles.card, styles.quickActionsCard]}>
        <ThemedText type="subtitle">Quick actions</ThemedText>
        <View style={styles.quickGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity key={action.label} style={styles.quickAction} activeOpacity={0.85}>
              <View style={[styles.quickIcon, { backgroundColor: `${accent}22` }]}>
                <IconSymbol name={action.icon} size={22} color={accent} />
              </View>
              <ThemedText type="defaultSemiBold" style={styles.quickLabel}>
                {action.label}
              </ThemedText>
              <ThemedText style={styles.caption}>{action.helper}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Roadmap</ThemedText>
        {timeline.map((item, index) => (
          <View key={item.title} style={styles.timelineRow}>
            <View style={styles.timelineMarker}>
              <View
                style={[
                  styles.timelineBullet,
                  item.status === 'done' && styles.timelineBulletDone,
                  item.status === 'current' && [
                    styles.timelineBulletCurrent,
                    { borderColor: accent },
                  ],
                ]}
              />
              {index !== timeline.length - 1 && (
                <View style={[styles.timelineConnector, { backgroundColor: `${accent}33` }]} />
              )}
            </View>
            <View style={styles.timelineContent}>
              <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
              <ThemedText style={styles.caption}>{item.detail}</ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Regulations in {countryLabel}</ThemedText>
        {regulations.map((rule) => (
          <View key={rule.title} style={styles.regulationRow}>
            <ThemedText type="defaultSemiBold">{rule.title}</ThemedText>
            <ThemedText style={styles.caption}>{rule.summary}</ThemedText>
            <ThemedText style={styles.regulationReference}>{rule.reference}</ThemedText>
          </View>
        ))}
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Process guide</ThemedText>
        {processGuide.map((milestone) => (
          <View key={milestone.title} style={styles.processRow}>
            <View style={styles.processMeta}>
              <ThemedText type="defaultSemiBold">{milestone.title}</ThemedText>
              <ThemedText style={styles.caption}>{milestone.detail}</ThemedText>
            </View>
            <View style={styles.processBadge}>
              <ThemedText style={styles.processBadgeText}>{milestone.timeframe}</ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>

      {consultantPanels.map((panel) => (
        <ThemedView key={panel.id} style={styles.card}>
          <View style={styles.panelHeader}>
            <View style={styles.panelHeaderText}>
              <ThemedText type="subtitle">{panel.title}</ThemedText>
              <ThemedText style={styles.caption}>{panel.description}</ThemedText>
            </View>
            <View style={[styles.panelBadge, { backgroundColor: `${panel.color}22` }]}>
              <IconSymbol name={panel.icon} size={22} color={panel.color} />
            </View>
          </View>
          {isAdmin &&
            (activeForm === panel.id ? (
              <View style={styles.addContactForm}>
                <ThemedText type="defaultSemiBold">
                  {formMode === 'edit' && editingContactId
                    ? `Update ${editingContactName || 'contact'}`
                    : `Add new ${panel.id === 'legal' ? 'legal' : 'therapy'} contact`}
                </ThemedText>
                <TextInput
                  style={styles.input}
                  placeholder="Full name"
                  placeholderTextColor="rgba(0,0,0,0.4)"
                  value={draftContact.name}
                  onChangeText={(text) => updateDraft('name', text)}
                />
                <View style={styles.doubleInputRow}>
                  <TextInput
                    style={[styles.input, styles.inputHalf]}
                    placeholder="Title / Role"
                    placeholderTextColor="rgba(0,0,0,0.4)"
                    value={draftContact.title}
                    onChangeText={(text) => updateDraft('title', text)}
                  />
                  <TextInput
                    style={[styles.input, styles.inputHalf]}
                    placeholder="Firm / Org"
                    placeholderTextColor="rgba(0,0,0,0.4)"
                    value={draftContact.org}
                    onChangeText={(text) => updateDraft('org', text)}
                  />
                </View>
                <View style={styles.doubleInputRow}>
                  <TextInput
                    style={[styles.input, styles.inputHalf]}
                    placeholder="Phone"
                    placeholderTextColor="rgba(0,0,0,0.4)"
                    value={draftContact.phone}
                    onChangeText={(text) => updateDraft('phone', text)}
                    keyboardType="phone-pad"
                  />
                  <TextInput
                    style={[styles.input, styles.inputHalf]}
                    placeholder="Email"
                    placeholderTextColor="rgba(0,0,0,0.4)"
                    value={draftContact.email}
                    onChangeText={(text) => updateDraft('email', text)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Specialty (e.g. property division)"
                  placeholderTextColor="rgba(0,0,0,0.4)"
                  value={draftContact.specialty}
                  onChangeText={(text) => updateDraft('specialty', text)}
                />
                <TextInput
                  style={[styles.input, styles.notesInput]}
                  placeholder="Notes for when to loop them in"
                  placeholderTextColor="rgba(0,0,0,0.4)"
                  value={draftContact.notes}
                  onChangeText={(text) => updateDraft('notes', text)}
                  multiline
                  numberOfLines={3}
                />
                <View style={styles.formButtons}>
                  <TouchableOpacity style={styles.formButton} onPress={resetForm}>
                    <ThemedText style={styles.formButtonLabel}>Cancel</ThemedText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.formButton,
                      styles.formButtonPrimary,
                      !isFormValid && styles.formButtonDisabled,
                    ]}
                    onPress={handleSaveContact}
                    disabled={!isFormValid}>
                    <ThemedText style={styles.formButtonPrimaryLabel}>
                      {formMode === 'edit' ? 'Update contact' : 'Save contact'}
                    </ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.addContactButton}
                onPress={() => openForm(panel.id)}>
                <IconSymbol name="plus.circle.fill" size={18} color={panel.color} />
                <ThemedText style={[styles.contactChipText, { color: panel.color }]}>
                  Add contact
                </ThemedText>
              </TouchableOpacity>
            ))}

          {panel.contacts.map((contact, index) => {
            const isOpen = expandedContact === contact.id;
            return (
              <View key={contact.id} style={styles.panelRow}>
                <TouchableOpacity
                  style={[
                    styles.contactRow,
                    index !== panel.contacts.length - 1 && !isOpen && styles.rowDivider,
                  ]}
                  onPress={() =>
                    setExpandedContact((current) => (current === contact.id ? null : contact.id))
                  }
                  activeOpacity={0.85}>
                  <View style={styles.contactMeta}>
                    <ThemedText type="defaultSemiBold">{contact.name}</ThemedText>
                    <ThemedText style={styles.caption}>
                      {contact.title} • {contact.org}
                    </ThemedText>
                  </View>
                  <View style={[styles.contactChip, { backgroundColor: `${panel.color}15` }]}>
                    <ThemedText style={[styles.contactChipText, { color: panel.color }]}>
                      {contact.specialty}
                    </ThemedText>
                  </View>
                  <IconSymbol
                    name="chevron.right"
                    size={18}
                    color={panel.color}
                    style={isOpen ? styles.chevronOpen : undefined}
                  />
                </TouchableOpacity>
                {isOpen && (
                  <View
                    style={[
                      styles.contactDetails,
                      { borderColor: `${panel.color}33`, backgroundColor: `${panel.color}08` },
                    ]}>
                    <ThemedText style={styles.caption}>{contact.notes}</ThemedText>
                    <View style={styles.detailGroup}>
                      <ThemedText type="defaultSemiBold">Phone</ThemedText>
                      <ThemedText style={styles.caption}>{contact.phone}</ThemedText>
                    </View>
                    <View style={styles.detailGroup}>
                      <ThemedText type="defaultSemiBold">Email</ThemedText>
                      <ThemedText style={styles.caption}>{contact.email}</ThemedText>
                    </View>
                    {isAdmin && (
                      <TouchableOpacity
                        style={styles.editContactButton}
                        onPress={() => startEditContact(panel.id, contact)}>
                        <IconSymbol name="square.and.pencil" size={16} color={panel.color} />
                        <ThemedText style={[styles.contactChipText, { color: panel.color }]}>
                          Edit contact
                        </ThemedText>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
            );
          })}
        </ThemedView>
      ))}

      <Link href="/modal" asChild>
        <TouchableOpacity style={styles.supportCta} activeOpacity={0.85}>
          <View>
            <ThemedText type="defaultSemiBold">Need to loop in someone new?</ThemedText>
            <ThemedText style={styles.caption}>
              Share live updates, checklists, and progress snapshots from this device.
            </ThemedText>
          </View>
          <IconSymbol name="chevron.right" size={20} color={accent} />
        </TouchableOpacity>
      </Link>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerIcon: {
    alignSelf: 'flex-end',
    marginTop: 24,
    marginRight: -40,
  },
  heroCard: {
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  topActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 16,
    marginBottom: 8,
  },
  topActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.12)',
    paddingVertical: 10,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoutButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.15)',
  },
  logoutLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  caption: {
    fontSize: 14,
    opacity: 0.7,
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.06)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  heroMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionHeader: {
    marginTop: 32,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  rowMain: {
    flex: 1,
    marginRight: 12,
    gap: 4,
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  quickActionsCard: {
    gap: 16,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickAction: {
    flexBasis: '48%',
    borderRadius: 16,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.08)',
    gap: 8,
  },
  quickIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: {
    fontSize: 16,
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  panelHeaderText: {
    flex: 1,
    gap: 4,
  },
  panelBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  panelRow: {
    marginBottom: 8,
  },
  addContactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  addContactForm: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.08)',
    padding: 14,
    gap: 10,
  },
  input: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.15)',
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fff',
  },
  inputHalf: {
    flex: 1,
  },
  doubleInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  notesInput: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  formButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.15)',
  },
  formButtonPrimary: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  formButtonDisabled: {
    opacity: 0.5,
  },
  formButtonLabel: {
    fontSize: 14,
  },
  formButtonPrimaryLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  contactMeta: {
    flex: 1,
    gap: 4,
  },
  contactChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  contactChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  contactDetails: {
    marginTop: 8,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 10,
  },
  detailGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  editContactButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: 999,
  },
  chevronOpen: {
    transform: [
      {
        rotate: '90deg',
      },
    ],
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 14,
  },
  timelineMarker: {
    alignItems: 'center',
  },
  timelineBullet: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.15)',
    backgroundColor: '#fff',
  },
  timelineBulletDone: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  timelineBulletCurrent: {
    backgroundColor: '#fff',
  },
  timelineConnector: {
    width: 2,
    flex: 1,
    marginTop: 4,
    borderRadius: 999,
  },
  timelineContent: {
    flex: 1,
    gap: 4,
  },
  channelPill: {
    backgroundColor: '#4B5563',
  },
  supportCta: {
    borderRadius: 16,
    padding: 18,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  regulationRow: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
    gap: 6,
  },
  regulationReference: {
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.7,
  },
  processRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  processMeta: {
    flex: 1,
    gap: 4,
  },
  processBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
  },
  processBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
  },
});
