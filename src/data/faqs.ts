/**
 * FAQ knowledge centre.
 * `status` is internal metadata (never rendered):
 *   'sourced'  – answer restates what hapicare.com publishes or is general industry knowledge.
 *   'confirm'  – answer deliberately defers to the HapiCare team; needs a product-owner answer
 *                before it can be made more specific (see docs/content-claims.md).
 */
export type FaqCategory =
  | 'platform'
  | 'terminology'
  | 'onboarding'
  | 'records'
  | 'policy'
  | 'education'
  | 'integrations'
  | 'screening'
  | 'payer'
  | 'implementation'
  | 'pricing';

export const faqCategories: { id: FaqCategory; label: string }[] = [
  { id: 'platform', label: 'HapiCare & the platform' },
  { id: 'terminology', label: 'Credentialing & privileging terms' },
  { id: 'onboarding', label: 'Onboarding & workflow' },
  { id: 'records', label: 'Documents, verification & records' },
  { id: 'policy', label: 'Policies & attestations' },
  { id: 'education', label: 'Education, training & CME' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'screening', label: 'Screening & monitoring' },
  { id: 'payer', label: 'CAQH & payer enrollment' },
  { id: 'implementation', label: 'Security, implementation & support' },
  { id: 'pricing', label: 'Pricing & demos' },
];

export interface Faq {
  id: string;
  category: FaqCategory;
  q: string;
  a: string;
  /** Internal links shown under the answer. */
  links?: { label: string; to: string }[];
  status: 'sourced' | 'confirm';
  /** Shown in the homepage preview. */
  featured?: boolean;
}

export const faqs: Faq[] = [
  {
    id: 'what-is-hapicare',
    category: 'platform',
    featured: true,
    status: 'sourced',
    q: 'What is HapiCare?',
    a: 'HapiCare is an AI-native platform for medical staff operations. Nine connected modules cover credentialing and onboarding (CAPSmart), policies and attestations (P&P Manager), learning and CME (EduSmart), medical directives (MDManager), a secure Document Vault, a Provider Portal, an Event & Grand Rounds Manager, Integrity Monitoring and a Contract Manager. It is a software platform, not a credentialing service bureau.',
    links: [{ label: 'Platform overview', to: '/platform' }],
  },
  {
    id: 'who-is-it-for',
    category: 'platform',
    featured: true,
    status: 'sourced',
    q: 'Who is HapiCare designed for?',
    a: 'HapiCare is designed for hospitals, health systems and healthcare networks — in particular the medical staff office (the team that coordinates provider applications, credentialing, privileging and medical staff governance), along with department leaders, committees and compliance staff who take part in those workflows.',
    links: [
      { label: 'For medical staff offices', to: '/solutions/medical-staff-offices' },
      { label: 'For hospitals & health systems', to: '/solutions/hospitals-health-systems' },
    ],
  },
  {
    id: 'credentialing-vs-privileging',
    category: 'terminology',
    featured: true,
    status: 'sourced',
    q: 'What is the difference between credentialing and privileging?',
    a: 'Credentialing is the process of collecting and verifying evidence of a provider’s qualifications — licensure, education, training, certifications and professional history. Privileging is the separate decision about which specific clinical services a provider may perform at a particular facility, usually recommended by a department and committee and approved by the governing body. A provider is typically credentialed before privileges are granted.',
    links: [{ label: 'Read: Credentialing vs. privileging', to: '/resources/credentialing-vs-privileging' }],
  },
  {
    id: 'psv-definition',
    category: 'terminology',
    status: 'sourced',
    q: 'What is primary source verification (PSV)?',
    a: 'Primary source verification means confirming a credential directly with the organization that issued it or another designated authoritative source — for example a state licensing board for a license — rather than relying on a copy supplied by the provider.',
  },
  {
    id: 'mso-meaning',
    category: 'terminology',
    status: 'sourced',
    q: 'What does “MSO” mean on this site?',
    a: 'On this site, “medical staff office” refers to the hospital function that coordinates provider applications, credentialing, privileging and medical staff governance. The same abbreviation is sometimes used for “management services organization”, which is a different type of business.',
  },
  {
    id: 'onboarding-support',
    category: 'onboarding',
    featured: true,
    status: 'sourced',
    q: 'How does HapiCare support medical staff onboarding?',
    a: 'CAPSmart organizes applicant intake, document collection, configurable checklists and task routing between the medical staff office, departments, committees and the board. Each step has an owner and a visible status, and dashboards show where applications stand. After approval, policy attestations and training can be assigned from the same platform.',
    links: [{ label: 'CAPSmart', to: '/platform/capsmart' }],
  },
  {
    id: 'what-is-capsmart',
    category: 'onboarding',
    status: 'sourced',
    q: 'What does CAPSmart do?',
    a: 'CAPSmart is HapiCare’s onboarding and task-management module. It handles automated applicant onboarding, configurable checklists and task workflows, so the people involved in a provider’s application are working from the same status.',
    links: [{ label: 'CAPSmart', to: '/platform/capsmart' }],
  },
  {
    id: 'cross-department',
    category: 'onboarding',
    status: 'sourced',
    q: 'Can HapiCare connect credentialing-related workflows across departments?',
    a: 'Yes. Workflows can route tasks between the medical staff office, clinical departments, committees and the board, and the modules share the same provider context. The exact routing is configured to match your bylaws and processes.',
  },
  {
    id: 'documents',
    category: 'records',
    status: 'sourced',
    q: 'What kinds of documents or provider information can be managed?',
    a: 'HapiCare provides a centralized document vault for professional documents. The checks HapiCare lists include licenses, DEA and controlled-substance registrations, board certifications, education and training, work history, sanctions and exclusions, immunizations, occupational health records and privileging attestations. Required items are configurable to your policies.',
  },
  {
    id: 'psv-sources',
    category: 'records',
    status: 'confirm',
    q: 'Which primary source verification workflows and sources are supported?',
    a: 'HapiCare tracks verification for the document types above, and which verifications are automated depends on configuration and source. Because source coverage matters for accreditation and bylaws, ask the HapiCare team to confirm exactly which sources are automated, which are recorded manually, and how evidence is stored for your organization.',
  },
  {
    id: 'audit-trail',
    category: 'records',
    status: 'confirm',
    q: 'How are provider records, decisions and acknowledgements tracked?',
    a: 'Each module records status against the provider or staff member — checklist items in CAPSmart, policy attestations in P&P Manager, course completion in EduSmart and directive attestations in MDManager — and dashboards report on them. Ask the HapiCare team to walk through the audit history and reporting available for your review and accreditation needs.',
  },
  {
    id: 'pp-manager',
    category: 'policy',
    featured: true,
    status: 'sourced',
    q: 'How does P&P Manager support policies and acknowledgements?',
    a: 'P&P Manager keeps policies and procedures in a central library, distributes each version to the staff it applies to, collects attestations and tracks completion by department or role so outstanding acknowledgements are easy to follow up.',
    links: [{ label: 'P&P Manager', to: '/platform/policy-compliance' }],
  },
  {
    id: 'mdmanager',
    category: 'policy',
    status: 'sourced',
    q: 'What is MDManager used for?',
    a: 'MDManager is a workspace for medical directive attestations. Directive owners assign each directive to the staff it covers, track attestation status and keep a record of completion.',
    links: [{ label: 'MDManager', to: '/platform/mdmanager' }],
  },
  {
    id: 'edusmart',
    category: 'education',
    status: 'sourced',
    q: 'What can teams manage in EduSmart?',
    a: 'EduSmart is a built-in learning management system for medical staff. Teams can create courses, assign them to individuals, roles or onboarding cohorts, track progress and completion, and manage continuing medical education (CME) records.',
    links: [{ label: 'EduSmart', to: '/platform/edusmart' }],
  },
  {
    id: 'integrations-available',
    category: 'integrations',
    status: 'confirm',
    q: 'What integrations are currently available?',
    a: 'HapiCare is designed to connect with the systems around medical staff operations. The list of available integrations depends on your systems and is not yet published on this site — ask the HapiCare team which integrations are live today, which are on the roadmap, and how data moves between systems.',
    links: [{ label: 'Integrations', to: '/integrations' }],
  },
  {
    id: 'caqh',
    category: 'payer',
    status: 'sourced',
    q: 'Does HapiCare integrate with CAQH?',
    a: 'CAPSmart provides integration with entities registered with CAQH. This is key to facilitating payer enrollment for your credentialed providers. Instead of manually downloading profiles and copy-pasting demographic information, an API creates a continuous data layer that accelerates provider onboarding, enrollment and primary source verification (PSV).',
    links: [{ label: 'Read: Credentialing vs. payer enrollment', to: '/resources/credentialing-vs-payer-enrollment' }],
  },
  {
    id: 'payer-enrollment',
    category: 'payer',
    status: 'confirm',
    q: 'Does HapiCare support payer enrollment across multiple insurance payers?',
    a: 'Payer enrollment, enrolling providers with individual health plans and government programs, is a distinct process from hospital credentialing. CAPSmart’s CAQH integration supplies the provider data that payer enrollment depends on, so credentialed providers can move into enrollment without re-keying their information. Talk to the HapiCare team about the payers and enrollment steps that matter to you.',
    links: [{ label: 'Read: Credentialing vs. payer enrollment', to: '/resources/credentialing-vs-payer-enrollment' }],
  },
  {
    id: 'integrityshield',
    category: 'screening',
    status: 'confirm',
    q: 'How does HapiCare work with IntegrityShield?',
    a: 'IntegrityShield is a separate screening and monitoring product. The scope of any connection between HapiCare and IntegrityShield — which checks are included, which system raises and reviews alerts, and where evidence is stored — should be confirmed with the HapiCare team for your organization.',
  },
  {
    id: 'sanctions-monitoring',
    category: 'screening',
    status: 'confirm',
    q: 'What sanctions and exclusions monitoring is included, and what is supplied by a partner?',
    a: 'HapiCare lists sanctions and exclusions checks (for example OIG and SAM, and Medicare/Medicaid sources) among the checks it supports. Which lists are checked, how often, and whether a check is performed natively or by a partner service should be confirmed with the HapiCare team, along with how potential matches are reviewed and documented.',
    links: [{ label: 'Read: Questions to ask about sanctions screening', to: '/resources/sanctions-exclusions-screening-questions' }],
  },
  {
    id: 'expirations',
    category: 'screening',
    status: 'sourced',
    q: 'Does HapiCare help with expiring licenses and renewals?',
    a: 'HapiCare describes automated license tracking, expiration monitoring and reminders for renewals as part of reducing manual follow-up. Ask the team how alerts are configured for your organization.',
  },
  {
    id: 'networks',
    category: 'implementation',
    status: 'confirm',
    q: 'Does HapiCare support hospital networks and multiple locations?',
    a: 'HapiCare is designed for hospitals, medical staff offices and healthcare networks. How facilities, departments and privileges are modelled across multiple locations depends on your structure — walk through it with the HapiCare team during a demo.',
  },
  {
    id: 'implementation',
    category: 'implementation',
    status: 'confirm',
    q: 'How is implementation handled?',
    a: 'Implementation typically involves configuring checklists, workflows, roles, policies and courses to match your processes, and migrating existing records where needed. Timelines depend on scope; the HapiCare team can outline a plan for your organization.',
  },
  {
    id: 'security',
    category: 'implementation',
    status: 'confirm',
    q: 'How does HapiCare handle security and privacy?',
    a: 'Provider records contain sensitive information, so security should be part of every evaluation. Ask the HapiCare team for current security documentation, including hosting, access controls, encryption, audit logging and any third-party assessments, and review it with your IT and compliance teams.',
  },
  {
    id: 'cost',
    category: 'pricing',
    featured: true,
    status: 'sourced',
    q: 'How is HapiCare priced?',
    a: 'CAPSmart and its integrated modules are all offered on a subscription plan. Pricing is based on the number of providers actively being managed by the medical staff office per month. Contact the HapiCare team for a quote.',
    links: [{ label: 'Contact sales', to: '/request-demo' }],
  },
  {
    id: 'demo',
    category: 'pricing',
    featured: true,
    status: 'sourced',
    q: 'Can I request a demo?',
    a: 'Yes. Request a demo and tell us which workflows matter most — onboarding, policy attestations, education or medical directives — so the session focuses on your use case.',
    links: [{ label: 'Request a demo', to: '/request-demo' }],
  },
];
