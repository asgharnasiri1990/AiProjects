export type Lang = "fa" | "en";

export type IconName =
  | "scale"
  | "heart"
  | "shield"
  | "building"
  | "home"
  | "globe"
  | "calendar"
  | "check"
  | "clock"
  | "phone"
  | "mail"
  | "pin"
  | "file"
  | "user"
  | "lock"
  | "arrow"
  | "star"
  | "chat";

export type Speciality = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  points: string[];
  icon: IconName;
  /** Index shown as 01..06 */
  order: string;
};

export type Lawyer = {
  slug: string;
  name: string;
  role: string;
  field: string;
  bio: string;
  image: string;
  years: string;
  cases: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  field: string;
  year: string;
  summary: string;
  detail: string;
  result: string;
  image: string;
};

export type Step = {
  title: string;
  text: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type StatusKey = "confirmed" | "pending" | "done" | "cancelled" | "active" | "closed";

export type DemoCase = {
  no: string;
  title: string;
  court: string;
  status: StatusKey;
  statusLabel: string;
  progress: number;
  updated: string;
  steps: { label: string; state: "done" | "now" | "next" }[];
};

export type ContactItem = {
  label: string;
  value: string;
  kind: "address" | "phone" | "email" | "hours";
};

export type Dict = {
  meta: {
    title: string;
    description: string;
    pages: Record<"specialties" | "team" | "cases" | "about" | "contact" | "booking" | "panel", string>;
  };
  brand: {
    name: string;
    latin: string;
    slogan: string;
  };
  nav: {
    home: string;
    specialties: string;
    team: string;
    cases: string;
    about: string;
    contact: string;
  };
  actions: {
    book: string;
    bookConsult: string;
    viewSpecialties: string;
    login: string;
    panel: string;
    logout: string;
    more: string;
    allCases: string;
    details: string;
    send: string;
    cancel: string;
    save: string;
    back: string;
    next: string;
    call: string;
  };
  hero: {
    eyebrow: string;
    titleTop: string;
    titleEm: string;
    titleBottom: string;
    lead: string;
    meta: string[];
    badgeValue: string;
    badgeLabel: string;
  };
  stats: Stat[];
  booking: {
    label: string;
    title: string;
    lead: string;
    points: string[];
    stepLawyer: string;
    stepDay: string;
    stepTime: string;
    stepMode: string;
    modeLabels: { inPerson: string; online: string; phone: string };
    taken: string;
    confirm: string;
    confirmLogin: string;
    summaryEmpty: string;
    pageLead: string;
    successTitle: string;
    successLead: string;
    goPanel: string;
    bookAnother: string;
    slotsHint: string;
  };
  specialties: {
    label: string;
    title: string;
    note: string;
    ctaDetail: string;
    pageLead: string;
    detail: {
      approach: string;
      scope: string;
      faqLabel: string;
      cta: string;
    };
    items: Speciality[];
  };
  about: {
    label: string;
    title: string;
    paragraphs: string[];
    checklist: string[];
    processLabel: string;
    processTitle: string;
    steps: Step[];
  };
  team: {
    label: string;
    title: string;
    note: string;
    yearsLabel: string;
    casesLabel: string;
    cta: string;
    members: Lawyer[];
  };
  cases: {
    label: string;
    title: string;
    note: string;
    disclaimer: string;
    resultLabel: string;
    items: CaseStudy[];
  };
  quote: {
    text: string;
    cite: string;
  };
  contact: {
    label: string;
    title: string;
    lead: string;
    items: ContactItem[];
    form: {
      title: string;
      note: string;
      name: string;
      namePh: string;
      phone: string;
      phonePh: string;
      subject: string;
      message: string;
      messagePh: string;
      submit: string;
      success: string;
    };
  };
  footer: {
    about: string;
    quick: string;
    fields: string;
    reach: string;
    rights: string;
    demo: string;
  };
  auth: {
    title: string;
    lead: string;
    phoneLabel: string;
    sendCode: string;
    hint: string;
    step2Title: string;
    step2Lead: string;
    login: string;
    editPhone: string;
    resend: string;
    welcome: string;
    welcomeLead: string;
    goPanel: string;
    invalidPhone: string;
    invalidCode: string;
    missingName: string;
    nameLabel: string;
    namePh: string;
  };
  panel: {
    greeting: string;
    subtitle: string;
    tabs: { summary: string; appointments: string; cases: string; profile: string };
    loggedOut: string;
    loggedOutCta: string;
    kpiUpcoming: string;
    kpiActive: string;
    kpiDone: string;
    kpiOfCases: string;
    kpiSinceStart: string;
    nextLabel: string;
    remind: string;
    reminded: string;
    upcoming: string;
    past: string;
    noAppointments: string;
    progress: string;
    lastUpdate: string;
    caseLabel: string;
    profile: string;
    profileNote: string;
    fields: {
      name: string;
      family: string;
      phone: string;
      nationalId: string;
      email: string;
      city: string;
      address: string;
    };
    phoneLocked: string;
    security: string;
    logoutAll: string;
    logoutAllBtn: string;
    logoutAllNote: string;
    deleteAccount: string;
    deleteBtn: string;
    deleteNote: string;
    saved: string;
    cancelled: string;
    cancelConfirm: string;
    demoCases: DemoCase[];
  };
  chat: {
    fab: string;
    title: string;
    online: string;
    greeting: string;
    intro: string;
    quick: string[];
    replies: string[];
    book: string;
    placeholder: string;
  };
  status: Record<StatusKey, string>;
  weekdays: string[];
};
