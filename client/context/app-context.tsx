import { ReactNode, createContext, useContext, useState } from 'react';

export type Role = 'admin' | 'user';

export type Consultant = {
  id: string;
  name: string;
  title: string;
  org: string;
  phone: string;
  email: string;
  specialty: string;
  notes: string;
};

export type ConsultantDraft = Omit<Consultant, 'id'>;

type LoginParams = {
  role: Role;
  name: string;
  accessCode: string;
};

type AppContextValue = {
  user: { name: string; role: Role } | null;
  login: (params: LoginParams) => void;
  logout: () => void;
  legalContacts: Consultant[];
  therapyContacts: Consultant[];
  addContact: (panel: 'legal' | 'therapy', contact: ConsultantDraft) => void;
  updateContact: (
    panel: 'legal' | 'therapy',
    contactId: string,
    updates: ConsultantDraft
  ) => void;
};

const ADMIN_ACCESS_CODE = 'ADMIN-ACCESS';
const USER_ACCESS_CODE = 'USER-ACCESS';

const defaultLegal: Consultant[] = [
  {
    id: 'jordan-lee',
    name: 'Jordan Lee',
    title: 'Lead Attorney',
    org: 'Lee & Rivera LLP',
    phone: '(415) 555-1942',
    email: 'j.lee@leerivera.com',
    specialty: 'Custody & filings',
    notes: 'Primary contact when you need rapid legal briefs, filings, or courtroom prep.',
  },
  {
    id: 'maya-chen',
    name: 'Maya Chen',
    title: 'Associate Counsel',
    org: 'Lee & Rivera LLP',
    phone: '(628) 555-0114',
    email: 'm.chen@leerivera.com',
    specialty: 'Property division',
    notes: 'Runs asset valuation checklists and keeps disclosure packets audit-ready.',
  },
  {
    id: 'priya-patel',
    name: 'Priya Patel',
    title: 'Mediator / JD',
    org: 'Resolve Studio',
    phone: '(408) 555-0871',
    email: 'p.patel@resolve.studio',
    specialty: 'Mediation prep',
    notes: 'Facilitates calm negotiation agendas and drafts Memorandum of Understanding notes.',
  },
];

const defaultTherapy: Consultant[] = [
  {
    id: 'elise-moreno',
    name: 'Dr. Elise Moreno',
    title: 'Family Therapist',
    org: 'Northstar Collective',
    phone: '(669) 555-4421',
    email: 'emoreno@northstarcare.com',
    specialty: 'Co-parent coaching',
    notes: 'Guides both parents through communication rituals before and after handoffs.',
  },
  {
    id: 'sam-wu',
    name: 'Sam Wu',
    title: 'Financial Therapy Coach',
    org: 'Northstar Finance',
    phone: '(650) 555-2238',
    email: 'sam.wu@northstarfinance.com',
    specialty: 'Money & emotions',
    notes: 'Helps translate budgeting stress into actionable agreements you can share with counsel.',
  },
  {
    id: 'alisha-roman',
    name: 'Alisha Roman, LMFT',
    title: 'Child Therapist',
    org: 'Harbor & Pine',
    phone: '(510) 555-6644',
    email: 'alisha@harborpine.co',
    specialty: 'Child wellbeing',
    notes: 'Check-in partner for your kids; sends digestible summaries for legal documentation.',
  },
];

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ name: string; role: Role } | null>(null);
  const [legalContacts, setLegalContacts] = useState<Consultant[]>(defaultLegal);
  const [therapyContacts, setTherapyContacts] = useState<Consultant[]>(defaultTherapy);

  const login = ({ role, name, accessCode }: LoginParams) => {
    const trimmedName = name.trim();
    const validCode = role === 'admin' ? ADMIN_ACCESS_CODE : USER_ACCESS_CODE;

    if (accessCode.trim() !== validCode) {
      throw new Error('Incorrect access code. Double-check and try again.');
    }

    setUser({
      role,
      name: trimmedName || (role === 'admin' ? 'Admin' : 'Case Member'),
    });
  };

  const logout = () => {
    setUser(null);
  };

  const addContact = (panel: 'legal' | 'therapy', contact: ConsultantDraft) => {
    const newContact: Consultant = {
      ...contact,
      id: `${panel}-${Date.now()}`,
    };

    if (panel === 'legal') {
      setLegalContacts((prev) => [...prev, newContact]);
    } else {
      setTherapyContacts((prev) => [...prev, newContact]);
    }
  };

  const updateContact = (panel: 'legal' | 'therapy', contactId: string, updates: ConsultantDraft) => {
    const updater = (contact: Consultant): Consultant =>
      contact.id === contactId ? { ...contact, ...updates, id: contact.id } : contact;

    if (panel === 'legal') {
      setLegalContacts((prev) => prev.map(updater));
    } else {
      setTherapyContacts((prev) => prev.map(updater));
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        legalContacts,
        therapyContacts,
        addContact,
        updateContact,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);

  if (!ctx) {
    throw new Error('useAppContext must be used within AppProvider');
  }

  return ctx;
}

export const ACCESS_CODES = {
  admin: ADMIN_ACCESS_CODE,
  user: USER_ACCESS_CODE,
};
