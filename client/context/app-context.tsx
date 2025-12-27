import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import * as Localization from 'expo-localization';
import * as Location from 'expo-location';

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

export type RegulationNote = {
  title: string;
  summary: string;
  reference: string;
  link?: string;
};

export type ProcessMilestone = {
  title: string;
  detail: string;
  timeframe: string;
};

type LoginParams = {
  role: Role;
  name: string;
  accessCode: string;
};

type StateDataset = {
  label?: string;
  legalContacts?: Consultant[];
  therapyContacts?: Consultant[];
  regulations?: RegulationNote[];
  process?: ProcessMilestone[];
};

type CountryDataset = {
  label: string;
  legalContacts: Consultant[];
  therapyContacts: Consultant[];
  regulations: RegulationNote[];
  process: ProcessMilestone[];
  states?: Record<string, StateDataset>;
};

const COUNTRY_DATA = {
  US: {
    label: 'United States',
    legalContacts: [
      {
        id: 'casey-morgan',
        name: 'Casey Morgan',
        title: 'Family Law Partner',
        org: 'Morgan & West LLP',
        phone: '(202) 555-0118',
        email: 'casey@morganwest.com',
        specialty: 'Nationwide filings',
        notes: 'Coordinates multi-state filings, discovery, and jurisdiction strategy.',
      },
      {
        id: 'elena-ruiz',
        name: 'Elena Ruiz',
        title: 'Mediator / JD',
        org: 'CoResolve',
        phone: '(312) 555-2290',
        email: 'eruiz@coresolve.com',
        specialty: 'Virtual mediation',
        notes: 'Hosts bilingual Zoom sessions and prepares memorandums of understanding.',
      },
      {
        id: 'devon-price',
        name: 'Devon Price',
        title: 'Forensic CPA',
        org: 'LedgerWorks',
        phone: '(404) 555-7770',
        email: 'dprice@ledgerworks.com',
        specialty: 'Asset tracing',
        notes: 'Builds lifestyle analyses and QDRO-ready breakdowns for any U.S. jurisdiction.',
      },
    ],
    therapyContacts: [
      {
        id: 'riley-patel',
        name: 'Riley Patel, LMFT',
        title: 'Family Therapist',
        org: 'Compass Collective',
        phone: '(303) 555-1455',
        email: 'riley@compasscollective.org',
        specialty: 'Co-parent scripts',
        notes: 'Drafts email templates and handoff routines for high-conflict schedules.',
      },
      {
        id: 'logan-reese',
        name: 'Logan Reese',
        title: 'Financial Therapy Coach',
        org: 'Northwood Advisory',
        phone: '(917) 555-9920',
        email: 'logan@northwood.money',
        specialty: 'Budget calm',
        notes: 'Turns stressful reimbursement lists into calm, shared budgets.',
      },
      {
        id: 'harper-quinn',
        name: 'Harper Quinn',
        title: 'Child Specialist',
        org: 'Harbor & Hill',
        phone: '(206) 555-6612',
        email: 'harper@harborandhill.org',
        specialty: 'Child interviews',
        notes: 'Preps kids for judge/CASA interviews and summarizes emotional signals.',
      },
    ],
    regulations: [
      {
        title: 'Financial affidavit deadlines',
        summary: 'Most states require sworn financial statements within 30–45 days of service.',
        reference: 'Uniform Family Court Rules',
      },
      {
        title: 'Parenting seminar certificates',
        summary: 'Courts frequently demand proof of a co-parenting class before final orders.',
        reference: 'State-by-state parenting class mandates',
      },
      {
        title: 'QDRO prerequisites',
        summary: 'Judges expect draft QDRO language attached before signing final decrees.',
        reference: 'US Department of Labor – QDRO rules',
      },
    ],
    process: [
      {
        title: 'File petition + summons',
        detail: 'Open the case, get a number, and issue automatic restraining orders where applicable.',
        timeframe: 'Week 1',
      },
      {
        title: 'Serve + start disclosures',
        detail: 'Personal service followed by preliminary financial info exchanges.',
        timeframe: 'Weeks 1-6',
      },
      {
        title: 'Temporary orders + ADR',
        detail: 'Request temporary support/custody and schedule mediation/settlement conferences.',
        timeframe: 'Months 2-3',
      },
      {
        title: 'Finalize or set trial',
        detail: 'Submit settlement for judgment or lock the trial date with updated statements.',
        timeframe: 'Months 4+',
      },
    ],
    states: {
      CA: {
        label: 'California, USA',
        legalContacts: [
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
        ],
        therapyContacts: [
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
        ],
        regulations: [
          {
            title: 'Preliminary financial disclosures',
            summary: 'Serve FL-140 + FL-150 within 60 days of filing and update before mediation.',
            reference: 'California Courts',
            link: 'https://courts.ca.gov/documents/fl140.pdf',
          },
          {
            title: 'Mandatory settlement conference',
            summary: 'Santa Clara County requires an MSC before trial; submit Form ADR-109 five days prior.',
            reference: 'Superior Court of California',
          },
          {
            title: 'Parenting class proof',
            summary: 'Local Rule 12 mandates proof of completion before final custody orders.',
            reference: 'Local Family Rule 12',
          },
        ],
        process: [
          {
            title: 'Day 0: Petition + Summons',
            detail: 'File FL-100/FL-110 and serve personally or via a neutral adult.',
            timeframe: 'Week 1',
          },
          {
            title: 'Exchange disclosures',
            detail: 'Swap FL-140, FL-150, and financial statements before first mediation.',
            timeframe: 'Within 60 days',
          },
          {
            title: 'Mediation + parenting plan',
            detail: 'Use the Parenting Plan workshop output for your first ADR session.',
            timeframe: 'Month 2',
          },
          {
            title: 'Case management conference',
            detail: 'Appear prepared with an updated status report (CM-110) and any stipulations.',
            timeframe: 'Month 3',
          },
        ],
      },
    },
  },
  CA: {
    label: 'Canada',
    legalContacts: [
      {
        id: 'sasha-bains',
        name: 'Sasha Bains',
        title: 'Barrister & Solicitor',
        org: 'Northbridge Law',
        phone: '(604) 555-0909',
        email: 'sbains@northbridge.ca',
        specialty: 'Federal support guidelines',
        notes: 'Navigates Form 15 motions and cross-province parenting agreements.',
      },
      {
        id: 'malik-jones',
        name: 'Malik Jones',
        title: 'Mediator (FDRP)',
        org: 'Parallel Pathways',
        phone: '(780) 555-6622',
        email: 'malik@parallelpathways.ca',
        specialty: 'Cross-provincial ADR',
        notes: 'Hosts bilingual mediations and drafts minutes of settlement.',
      },
    ],
    therapyContacts: [
      {
        id: 'claire-morin',
        name: 'Claire Morin, RP',
        title: 'Registered Psychotherapist',
        org: 'Prairie Calm',
        phone: '(431) 555-7741',
        email: 'claire@prairiecalm.ca',
        specialty: 'Emotion check-ins',
        notes: 'Provides recorded reflections to share with collaborative lawyers.',
      },
      {
        id: 'tyler-ng',
        name: 'Tyler Ng',
        title: 'Financial Therapy Coach',
        org: 'Ledger North',
        phone: '(506) 555-4400',
        email: 'tyler@ledgernorth.ca',
        specialty: 'Budget coaching',
        notes: 'Helps both parties align on shared child expenses and RESP funding.',
      },
    ],
    regulations: [
      {
        title: 'Federal child support guidelines',
        summary: 'Use official tables for the payor’s income and province before mediation.',
        reference: 'Justice Canada',
        link: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-97-175/index.html',
      },
      {
        title: 'Financial disclosure (Form 13)',
        summary: 'Courts expect Form 13/13.1 plus supporting documents before conferences.',
        reference: 'Family Law Rules',
      },
      {
        title: 'Mandatory Information Program',
        summary: 'Most provinces require parties to complete the MIP session.',
        reference: 'Ontario Superior Court / Provincial equivalents',
      },
    ],
    process: [
      {
        title: 'Application + Continuing Record',
        detail: 'Assemble the Continuing Record spine and serve the Application package.',
        timeframe: 'Week 1',
      },
      {
        title: 'Case conference prep',
        detail: 'File Case Conference Briefs with financial statements and parenting proposals.',
        timeframe: 'Month 2',
      },
      {
        title: 'Settlement conference',
        detail: 'Exchange Offers to Settle (Form 14A) and update net family property statements.',
        timeframe: 'Months 3-4',
      },
      {
        title: 'Trial prep or consent order',
        detail: 'File trial record or finalize consent minutes for a judge’s endorsement.',
        timeframe: 'Months 5+',
      },
    ],
    states: {
      ON: {
        label: 'Ontario, Canada',
        legalContacts: [
          {
            id: 'amelia-singh',
            name: 'Amelia Singh',
            title: 'Family Lawyer (ON)',
            org: 'Harbour Row LLP',
            phone: '(416) 555-2094',
            email: 'asingh@harbourrow.ca',
            specialty: 'Form 8 filings',
            notes: 'Helps file Form 8 + 36 in the Superior Court of Justice and tracks case conferences.',
          },
          {
            id: 'ian-morrison',
            name: 'Ian Morrison',
            title: 'Mediator (FDRP)',
            org: 'Maple Mediation',
            phone: '(647) 555-7112',
            email: 'ian@maplemediation.ca',
            specialty: 'Parenting coordination',
            notes: 'Runs virtual JCC prep so you arrive with settlement ranges and cost summaries.',
          },
        ],
        therapyContacts: [
          {
            id: 'naomi-green',
            name: 'Naomi Green, RP',
            title: 'Registered Psychotherapist',
            org: 'North Shore Wellness',
            phone: '(905) 555-8841',
            email: 'naomi@northshorewellness.ca',
            specialty: 'Calming transitions',
            notes: 'Creates handoff scripts that align with your parallel parenting plan.',
          },
          {
            id: 'dylan-hart',
            name: 'Dylan Hart',
            title: 'Financial Therapist',
            org: 'Clarity Studio',
            phone: '(587) 555-3320',
            email: 'dylan@claritystudio.ca',
            specialty: 'Support calculations',
            notes: 'Works with your accountants to model Spousal/Child Support guidelines.',
          },
        ],
        regulations: [
          {
            title: 'Form 13 Financial Statement',
            summary: 'Ontario requires Form 13 (or 13.1) before a case conference with children involved.',
            reference: 'Superior Court of Justice',
            link: 'https://www.ontariocourts.ca/scj/family/forms/',
          },
          {
            title: 'Mandatory Information Program',
            summary: 'Couples must complete the MIP session and file the certificate with the court.',
            reference: 'Family Law Rules 8.1',
          },
          {
            title: 'Child support table lookups',
            summary: 'Guideline Table values based on province/territory are mandatory starting points.',
            reference: 'Federal Child Support Guidelines',
            link: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-97-175/index.html',
          },
        ],
        process: [
          {
            title: 'File Form 8 + Affidavit',
            detail: 'Start the Application (Form 8) with supporting evidence and a Continuing Record spine.',
            timeframe: 'Week 1',
          },
          {
            title: 'Serve & confirm address',
            detail: 'Use Form 6B to prove service; respondent answers within 30 days.',
            timeframe: 'Within 30 days',
          },
          {
            title: 'Case conference',
            detail: 'Book via Form 17; bring updated Form 13 and parenting plan drafts.',
            timeframe: 'Month 2',
          },
          {
            title: 'Settlement conference / trial',
            detail: 'Prepare Offers to Settle (Form 14A) and net family property statements.',
            timeframe: 'Months 4-5',
          },
        ],
      },
    },
  },
  GB: {
    label: 'United Kingdom',
    legalContacts: [
      {
        id: 'freya-clarke',
        name: 'Freya Clarke',
        title: 'Solicitor',
        org: 'Clarke & Rowan',
        phone: '+44 20 7946 8020',
        email: 'freya@clarkerowan.uk',
        specialty: 'Financial remedy',
        notes: 'Handles Form A applications and bundles for the Family Court in England & Wales.',
      },
      {
        id: 'lewis-hall',
        name: 'Lewis Hall',
        title: 'Mediator (FMCA)',
        org: 'Calm Co-Parenting',
        phone: '+44 161 555 2290',
        email: 'lewis@calmcoparenting.uk',
        specialty: 'MIAM + parenting plans',
        notes: 'Runs MIAM sessions and drafts parenting plans that satisfy Cafcass expectations.',
      },
    ],
    therapyContacts: [
      {
        id: 'amelie-grant',
        name: 'Amelie Grant',
        title: 'Child Psychologist',
        org: 'Harbor Minds',
        phone: '+44 121 555 4410',
        email: 'amelie@harborminds.uk',
        specialty: 'Cafcass prep',
        notes: 'Helps children articulate wishes/feelings before Cafcass interviews.',
      },
      {
        id: 'raj-mehta',
        name: 'Raj Mehta',
        title: 'Couples Therapist',
        org: 'London Resilience Clinic',
        phone: '+44 20 3998 1188',
        email: 'raj@lrc.uk',
        specialty: 'High-conflict coaching',
        notes: 'Provides parallel parenting scripts keyed to UK child arrangement orders.',
      },
    ],
    regulations: [
      {
        title: 'MIAM requirement',
        summary: 'Most applications must show MIAM attendance or a valid exemption on Form C100.',
        reference: 'Family Procedure Rules 2010',
        link: 'https://www.gov.uk/government/publications/form-c100-application-under-the-children-act-1989',
      },
      {
        title: 'Financial disclosure (Form E)',
        summary: 'Exchange Form E plus supporting docs before the FDA hearing.',
        reference: 'Family Procedure Rules Part 9',
      },
      {
        title: 'Child arrangements order',
        summary: 'Courts expect evidence of reasonable negotiation before asking for a CAO.',
        reference: 'Children and Families Act 2014',
      },
    ],
    process: [
      {
        title: 'MIAM + C100 filing',
        detail: 'Attend MIAM, obtain certificate, then file C100 (children) or Form A (finances).',
        timeframe: 'Week 1',
      },
      {
        title: 'First hearing (FHDRA/FDA)',
        detail: 'Cafcass safeguarding letter reviewed; directions for Cafcass or Section 7 reports issued.',
        timeframe: 'Weeks 6-8',
      },
      {
        title: 'Dispute resolution appointment',
        detail: 'Judge or legal adviser pushes parties toward agreement before listing a final hearing.',
        timeframe: 'Month 4',
      },
      {
        title: 'Final orders',
        detail: 'Bundle filed per Practice Direction 27A; judge issues child arrangement or financial order.',
        timeframe: 'Month 6+',
      },
    ],
  },
} satisfies Record<string, CountryDataset>;

export type CountryKey = keyof typeof COUNTRY_DATA;

const ADMIN_ACCESS_CODE = 'ADMIN-ACCESS';
const USER_ACCESS_CODE = 'USER-ACCESS';
const FALLBACK_COUNTRY: CountryKey = 'US';

const REGION_NAME_TO_CODE: Record<string, string> = {
  california: 'CA',
  ontario: 'ON',
};

const resolveCountry = (): CountryKey => {
  const region = Localization.region?.toUpperCase() as CountryKey | undefined;
  if (region && region in COUNTRY_DATA) {
    return region;
  }
  return FALLBACK_COUNTRY;
};

const cloneContacts = (contacts: Consultant[]) => contacts.map((contact) => ({ ...contact }));
const cloneRegulations = (rules: RegulationNote[]) => rules.map((rule) => ({ ...rule }));
const cloneProcess = (steps: ProcessMilestone[]) => steps.map((step) => ({ ...step }));

type DatasetSnapshot = {
  label: string;
  legalContacts: Consultant[];
  therapyContacts: Consultant[];
  regulations: RegulationNote[];
  process: ProcessMilestone[];
};

const buildDataset = (country: CountryKey, subdivision?: string | null): DatasetSnapshot => {
  const base = COUNTRY_DATA[country];
  const state = subdivision ? base.states?.[subdivision] : undefined;
  return {
    label: state?.label ?? base.label,
    legalContacts: cloneContacts(state?.legalContacts ?? base.legalContacts),
    therapyContacts: cloneContacts(state?.therapyContacts ?? base.therapyContacts),
    regulations: cloneRegulations(state?.regulations ?? base.regulations),
    process: cloneProcess(state?.process ?? base.process),
  };
};

const mapRegionToSubdivision = (
  country: CountryKey,
  place: Location.LocationGeocodedAddress
): string | null => {
  const dataset = COUNTRY_DATA[country];
  if (!dataset.states) return null;
  const regionCode = ((place as Record<string, unknown>).regionCode as string | undefined)?.toUpperCase();
  if (regionCode && dataset.states[regionCode]) {
    return regionCode;
  }
  const name = place.region ?? place.subregion;
  if (name) {
    const mapped = REGION_NAME_TO_CODE[name.trim().toLowerCase()];
    if (mapped && dataset.states[mapped]) {
      return mapped;
    }
  }
  return null;
};

type AppContextValue = {
  user: { name: string; role: Role } | null;
  login: (params: LoginParams) => void;
  logout: () => void;
  legalContacts: Consultant[];
  therapyContacts: Consultant[];
  country: CountryKey;
  countryLabel: string;
  regulations: RegulationNote[];
  processGuide: ProcessMilestone[];
  addContact: (panel: 'legal' | 'therapy', contact: ConsultantDraft) => void;
  updateContact: (
    panel: 'legal' | 'therapy',
    contactId: string,
    updates: ConsultantDraft
  ) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState<CountryKey>(resolveCountry());
  const [subdivision, setSubdivision] = useState<string | null>(null);
  const snapshot = buildDataset(country, subdivision);
  const [countryLabel, setCountryLabel] = useState(snapshot.label);
  const [legalContacts, setLegalContacts] = useState<Consultant[]>(snapshot.legalContacts);
  const [therapyContacts, setTherapyContacts] = useState<Consultant[]>(snapshot.therapyContacts);
  const [regulations, setRegulations] = useState<RegulationNote[]>(snapshot.regulations);
  const [processGuide, setProcessGuide] = useState<ProcessMilestone[]>(snapshot.process);
  const [user, setUser] = useState<{ name: string; role: Role } | null>(null);

  useEffect(() => {
    const next = buildDataset(country, subdivision);
    setCountryLabel(next.label);
    setLegalContacts(next.legalContacts);
    setTherapyContacts(next.therapyContacts);
    setRegulations(next.regulations);
    setProcessGuide(next.process);
  }, [country, subdivision]);

  useEffect(() => {
    let cancelled = false;

    const detectRegion = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== Location.PermissionStatus.GRANTED) {
          return;
        }
        const position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Low,
        });
        const placemarks = await Location.reverseGeocodeAsync(position.coords);
        if (!placemarks.length || cancelled) {
          return;
        }
        const place = placemarks[0];
        const isoCountry = place.isoCountryCode?.toUpperCase() as CountryKey | undefined;
        if (isoCountry && isoCountry in COUNTRY_DATA && isoCountry !== country) {
          setCountry(isoCountry);
        }
        const normalizedSubdivision = mapRegionToSubdivision(
          (isoCountry && isoCountry in COUNTRY_DATA ? isoCountry : country),
          place
        );
        if (normalizedSubdivision && normalizedSubdivision !== subdivision) {
          setSubdivision(normalizedSubdivision);
        }
      } catch (error) {
        console.warn('Location lookup failed', error);
      }
    };

    detectRegion();

    return () => {
      cancelled = true;
    };
  }, []);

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
        country,
        countryLabel,
        regulations,
        processGuide,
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
