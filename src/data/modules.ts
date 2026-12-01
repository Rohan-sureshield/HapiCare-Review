/**
 * The four publicly named HapiCare modules (source: hapicare.com homepage, reviewed 22 Oct 2026).
 * Capability bullets are limited to what the live site describes. Anything beyond that is
 * phrased as "confirm scope" — see docs/content-claims.md.
 */
import type { IconName } from '../components/ui/Icon';

export type ModuleSlug =
  | 'capsmart'
  | 'policy-compliance'
  | 'edusmart'
  | 'mdmanager'
  | 'document-vault'
  | 'provider-portal'
  | 'event-manager'
  | 'integrity-monitoring'
  | 'contract-manager';

export interface ModuleFaq {
  q: string;
  a: string;
}

export interface Module {
  slug: ModuleSlug;
  name: string;
  /** Short descriptor as used on the live site. */
  tagline: string;
  /** Short category label used on the homepage platform showcase. */
  kicker?: string;
  icon: IconName;
  /** One-sentence card summary. */
  summary: string;
  meta: { title: string; description: string };
  hero: { title: string; intro: string };
  problem: { title: string; body: string[] };
  capabilities: { title: string; body: string }[];
  whoItHelps: string[];
  workflow: string;
  scenario: { title: string; steps: string[] };
  connections: { slug: ModuleSlug; text: string }[];
  faqs: ModuleFaq[];
}

export const modules: Module[] = [
  {
    slug: 'capsmart',
    name: 'CAPSmart',
    tagline: 'Automated onboarding & task management',
    kicker: 'Credentialing',
    icon: 'clipboard',
    summary:
      'Applicant onboarding, checklists and task workflows that keep the medical staff office, departments and committees working from the same status.',
    meta: {
      title: 'CAPSmart — Provider Onboarding & Credentialing Workflow Software',
      description:
        'CAPSmart organizes provider applications, document collection, checklists and task routing so medical staff offices can see what is complete, what is outstanding and who owns it.',
    },
    hero: {
      title:
        'Provider onboarding, organized from initial application to approval, including reappointments and continuous upkeep for compliance.',
      intro:
        'CAPSmart brings applicant intake, document collection, checklists and task routing into one workflow, so every stakeholder can see where a file stands and what it is waiting on.',
    },
    problem: {
      title: 'Where onboarding usually slows down',
      body: [
        'A single initial appointment can involve the applicant, the medical staff office, a department chair, a credentials committee and the board. When requests live in email threads and status lives in a spreadsheet, the file waits while people look for the next step.',
        'The work itself is rarely the problem. The hand-offs are: knowing which documents are still missing, who has the file, and what is due next.',
      ],
    },
    capabilities: [
      {
        title: 'Applicant intake and document collection',
        body: 'Collect applicant information and supporting documents through a structured workflow instead of scattered emails and attachments.',
      },
      {
        title: 'Configurable checklists',
        body: 'Define the items each application type needs (for example, new applicants, locums or permanent staff) and track completion item by item.',
      },
      {
        title: 'Task routing and ownership',
        body: 'Assign tasks to the medical staff office, departments and committees so each step has a clear owner and a visible status.',
      },
      {
        title: 'Document verification tracking',
        body: 'Record verification status alongside each document in a centralized vault. Which verification sources are automated depends on configuration — confirm scope in a demo.',
      },
      {
        title: 'Operational dashboards',
        body: 'See applications by stage, outstanding items and workload across the team, and report on them.',
      },
    ],
    whoItHelps: [
      'Medical staff office and credentialing coordinators',
      'Department chairs and reviewers',
      'Credentials committee and board support staff',
    ],
    workflow: 'Application intake → document collection → verification tracking → department and committee review → approval.',
    scenario: {
      title: 'A new hospitalist joins the medical staff',
      steps: [
        'The coordinator opens an initial-appointment application from the hospitalist template; the checklist is created automatically.',
        'The applicant uploads licenses, certifications and work history. Missing items stay visible on the checklist rather than in an inbox.',
        'Verification status is recorded against each document as it is completed.',
        'The file routes to the department chair, then to the credentials committee, each with a defined task and status.',
        'Once approved, policy attestations (P&P Manager) and orientation courses (EduSmart) can be assigned from the same record.',
      ],
    },
    connections: [
      { slug: 'policy-compliance', text: 'Assign required policy attestations once a provider is approved.' },
      { slug: 'edusmart', text: 'Enroll new staff in orientation and required training.' },
      { slug: 'mdmanager', text: 'Route medical directives that apply to the provider’s role.' },
    ],
    faqs: [
      {
        q: 'Does CAPSmart replace our credentials committee process?',
        a: 'No. CAPSmart organizes the workflow around your committee — routing files, tracking tasks and recording status. Credentialing and privileging decisions remain with your organization’s authorized reviewers.',
      },
      {
        q: 'Can different application types have different checklists?',
        a: 'Yes. Checklists are configurable, so new applicants, locums and permanent staff can each have their own required items. Your team defines what is required based on your bylaws and policies.',
      },
      {
        q: 'Which primary sources does CAPSmart verify automatically?',
        a: 'HapiCare lists support for checks such as licenses, DEA registrations, board certifications, education and training, work history and sanctions and exclusions. Which of these are automated, and against which sources, depends on configuration — confirm the exact scope for your organization in a demo.',
      },
    ],
  },
  {
    slug: 'policy-compliance',
    name: 'P&P Manager',
    tagline: 'Policy, procedure & compliance workflows',
    icon: 'scroll',
    summary:
      'Centralize policies and procedures, distribute them to the right staff, collect attestations and track completion across departments.',
    meta: {
      title: 'P&P Manager — Hospital Policy Management & Attestation Software',
      description:
        'P&P Manager centralizes hospital policies and procedures, distributes them to the right roles, collects attestations and tracks acknowledgement progress for audit preparation.',
    },
    hero: {
      title: 'Policies people can find, read and acknowledge.',
      intro:
        'P&P Manager gives policies and procedures a single home, sends each version to the staff it applies to, and keeps a record of who has acknowledged it.',
    },
    problem: {
      title: 'Why policy acknowledgement is hard to prove',
      body: [
        'Policies change. When the latest version sits in a shared drive and acknowledgements are collected by email or paper, it is difficult to answer a simple audit question: who has read the current version?',
        'Medical staff offices also need to know which policies apply to which roles, and to follow up with the people who have not attested yet.',
      ],
    },
    capabilities: [
      {
        title: 'Central policy library',
        body: 'Keep current policies and procedures in one place, organized by owner, department and role.',
      },
      {
        title: 'Versioned distribution',
        body: 'Publish a new version and distribute it to the staff it applies to, rather than to everyone.',
      },
      {
        title: 'Attestations',
        body: 'Collect attestations and record who acknowledged which version.',
      },
      {
        title: 'Compliance tracking',
        body: 'Track acknowledgement progress by department or role and follow up on what is outstanding.',
      },
    ],
    whoItHelps: ['Medical staff office leaders', 'Policy owners and compliance staff', 'Department managers'],
    workflow: 'Draft or upload → approve → distribute to audience → collect attestations → track and report.',
    scenario: {
      title: 'An updated hand-hygiene policy is released',
      steps: [
        'The policy owner publishes version 3 to the policy library.',
        'It is distributed to clinical staff in the affected departments.',
        'Each person reads and attests; the attestation is recorded against version 3.',
        'The department view shows who is outstanding so managers can follow up before an audit.',
      ],
    },
    connections: [
      { slug: 'capsmart', text: 'Add required attestations to a new provider’s onboarding.' },
      { slug: 'edusmart', text: 'Pair a policy change with a short training course.' },
      { slug: 'mdmanager', text: 'Manage medical directives alongside related policies.' },
    ],
    faqs: [
      {
        q: 'Can policies be targeted to specific roles or departments?',
        a: 'Yes. Policies can be distributed to the audience they apply to, and acknowledgement progress can be tracked by department or role.',
      },
      {
        q: 'Does P&P Manager make us compliant with accreditation standards?',
        a: 'No software can make an organization compliant on its own. P&P Manager helps you keep current policies organized and keep a record of acknowledgements, which supports your own compliance and audit preparation.',
      },
    ],
  },
  {
    slug: 'edusmart',
    name: 'EduSmart',
    tagline: 'Built-in learning management & CME',
    icon: 'graduation',
    summary:
      'Create, assign and track courses for medical staff training and onboarding, and manage continuing medical education records.',
    meta: {
      title: 'EduSmart — Medical Staff Learning Management & CME Tracking',
      description:
        'EduSmart is HapiCare’s learning management module for medical staff: create and assign courses, track onboarding training and manage CME records alongside provider records.',
    },
    hero: {
      title: 'Required medical staff education, tracked next to the provider record.',
      intro:
        'EduSmart lets you create and assign courses, follow completion, and manage continuing medical education (CME) — without exporting training data from a separate system.',
    },
    problem: {
      title: 'Training records that live somewhere else',
      body: [
        'Orientation, required training and CME are often tracked in a learning system that has no connection to the medical staff record. Someone ends up reconciling the two before reappointment or an audit.',
        'Keeping education next to onboarding and policy workflows makes it easier to see whether a provider has completed what applies to them.',
      ],
    },
    capabilities: [
      { title: 'Course creation', body: 'Create courses for orientation, required training and organization-specific topics.' },
      { title: 'Assignment', body: 'Assign courses to individuals, roles or onboarding cohorts.' },
      { title: 'Progress and completion tracking', body: 'Follow progress and completion and see what is overdue.' },
      { title: 'CME management', body: 'Manage continuing medical education records for medical staff.' },
    ],
    whoItHelps: ['Medical staff office and education coordinators', 'Department leaders', 'Providers completing training'],
    workflow: 'Create course → assign to audience → track progress → record completion and CME.',
    scenario: {
      title: 'Orientation for a new cohort of providers',
      steps: [
        'An education coordinator assigns the orientation path to everyone approved this month.',
        'Providers work through the modules; progress is visible to the coordinator.',
        'Completion is recorded, and overdue items are easy to follow up.',
        'CME activity is kept with the provider’s education record for later review.',
      ],
    },
    connections: [
      { slug: 'capsmart', text: 'Enroll new providers in orientation as part of onboarding.' },
      { slug: 'policy-compliance', text: 'Attach training to new or changed policies.' },
      { slug: 'mdmanager', text: 'Support directive changes with short refresher courses.' },
    ],
    faqs: [
      {
        q: 'Can we upload our own training content?',
        a: 'EduSmart is designed for creating and assigning your own courses. Ask the HapiCare team about supported content formats for your materials.',
      },
      {
        q: 'Does EduSmart award CME credit?',
        a: 'EduSmart helps you manage CME records. Whether a given activity carries accredited CME credit depends on the accredited provider of that activity, not on the software.',
      },
    ],
  },
  {
    slug: 'mdmanager',
    name: 'MDManager',
    tagline: 'Medical directive attestation manager',
    icon: 'pen',
    summary:
      'Assign medical directives to the staff they apply to, track who has attested, and keep the record in a purpose-built attestation workspace.',
    meta: {
      title: 'MDManager — Medical Directive Attestation Management',
      description:
        'MDManager helps healthcare organizations assign medical directives to the right staff, track attestation status and keep a record of completion in one workspace.',
    },
    hero: {
      title: 'Medical directives, assigned and attested in one place.',
      intro:
        'MDManager is a dedicated workspace for medical directives: assign each directive to the staff it covers, track attestation, and keep a clear record of completion.',
    },
    problem: {
      title: 'Directives need a clear record',
      body: [
        'Medical directives authorize defined clinical activities for specific staff groups. Organizations need to know that the right people have read and attested to the current version.',
        'Handled through paper sign-off sheets or general-purpose forms, that record is easy to lose and hard to report on.',
      ],
    },
    capabilities: [
      { title: 'Directive assignment', body: 'Assign each medical directive to the roles or individuals it applies to.' },
      { title: 'Attestation tracking', body: 'Track attestation status in real time as staff complete it.' },
      { title: 'Completion records', body: 'Keep a record of who attested to which directive for review and reporting.' },
    ],
    whoItHelps: ['Medical directors and directive owners', 'Medical staff office', 'Nursing and allied health leaders'],
    workflow: 'Publish directive → assign audience → staff review and attest → track completion.',
    scenario: {
      title: 'A revised directive for an emergency department',
      steps: [
        'The directive owner publishes the revised directive and assigns it to the ED nursing and physician groups it covers.',
        'Each assignee reviews and attests in the workspace.',
        'The owner sees completion by group and follows up with anyone outstanding.',
      ],
    },
    connections: [
      { slug: 'policy-compliance', text: 'Keep directives alongside related policies and procedures.' },
      { slug: 'edusmart', text: 'Add refresher training when a directive changes.' },
      { slug: 'capsmart', text: 'Include applicable directives in onboarding.' },
    ],
    faqs: [
      {
        q: 'What is a medical directive?',
        a: 'A medical directive is a written order, approved by an authorized prescriber, that allows defined staff to carry out specified clinical activities under stated conditions. Exact definitions and requirements vary by jurisdiction and organization.',
      },
      {
        q: 'Who can see attestation status?',
        a: 'Directive owners and authorized administrators can track status. Role-based access is configured for your organization — confirm specifics with the HapiCare team.',
      },
    ],
  },
  {
    slug: 'document-vault',
    name: 'Document Vault',
    tagline: 'Secure provider document storage',
    kicker: 'Documents',
    icon: 'lock',
    summary:
      'One secure home for every professional document, with its verification status and expiry date, reused across onboarding, reappointment and contracts.',
    meta: {
      title: 'Document Vault — Secure Provider Document Management',
      description:
        'HapiCare Document Vault stores licenses, certifications and other provider documents in one secure place, with verification status and expiry dates, ready for every workflow.',
    },
    hero: {
      title: 'Every provider document, stored once and always current.',
      intro:
        'Document Vault keeps licenses, certifications and other professional documents in one secure place, with verification status and expiry dates alongside each one.',
    },
    problem: {
      title: 'Documents everywhere, none of them certain',
      body: [
        'Provider documents arrive as email attachments, sit in shared drives and get re-requested for every new process. When a survey asks for the current copy, someone has to go looking.',
      ],
    },
    capabilities: [
      { title: 'Central secure storage', body: 'Keep each provider’s professional documents in one place, with access limited to the people who need it.' },
      { title: 'Verification status', body: 'See whether each document has been verified, by whom and when.' },
      { title: 'Expiry tracking', body: 'Expiry dates are tracked so renewals are requested before documents lapse.' },
      { title: 'Collected once, reused', body: 'Documents uploaded once are available to onboarding, reappointment and contract workflows.' },
    ],
    whoItHelps: ['Medical staff office and credentialing coordinators', 'Providers uploading their documents', 'Compliance and audit reviewers'],
    workflow: 'Upload → verify → store → track expiry → request renewal.',
    scenario: {
      title: 'A license renewal, handled before it lapses',
      steps: [
        'A provider’s state license is due to expire in 60 days; the vault flags it.',
        'The provider is asked, through the Provider Portal, to upload the renewed license.',
        'The new document is verified and replaces the old one; the history is kept.',
        'Every workflow that uses the license now sees the current copy.',
      ],
    },
    connections: [
      { slug: 'capsmart', text: 'Checklists draw on documents already in the vault.' },
      { slug: 'provider-portal', text: 'Providers upload and renew their own documents.' },
      { slug: 'contract-manager', text: 'Signed agreements are stored securely.' },
    ],
    faqs: [
      {
        q: 'What kinds of documents can be stored?',
        a: 'Professional documents such as licenses, DEA registrations, board certifications, education and training records, immunization and occupational health records. Required document types are configured to your policies.',
      },
      {
        q: 'Who can see a provider’s documents?',
        a: 'Access is role-based and configured for your organization. Ask the HapiCare team for current security documentation.',
      },
    ],
  },
  {
    slug: 'provider-portal',
    name: 'Provider Portal',
    tagline: 'Individual provider self-service',
    kicker: 'Provider portal',
    icon: 'user',
    summary:
      'Each provider sees exactly what is required of them — documents to upload, policies and directives to attest, courses to complete — in one place.',
    meta: {
      title: 'Provider Portal — Self-Service for Credentialing, Attestations & Training',
      description:
        'The HapiCare Provider Portal gives each provider one place to upload documents, attest to policies and directives, and complete required training.',
    },
    hero: {
      title: 'One place for providers to see and finish what is required of them.',
      intro:
        'The Provider Portal shows each provider their outstanding items — documents, attestations and courses — so they can complete them without a chain of reminder emails.',
    },
    problem: {
      title: 'Providers chased item by item',
      body: [
        'Providers receive separate requests from different teams: a document here, a policy sign-off there, a course somewhere else. Each one becomes a follow-up for the medical staff office.',
      ],
    },
    capabilities: [
      { title: 'Personal task list', body: 'Each provider sees what is outstanding across documents, attestations and training.' },
      { title: 'Document upload', body: 'Providers upload documents straight into the Document Vault.' },
      { title: 'Attestations', body: 'Policies and medical directives are read and attested in the same place.' },
      { title: 'Training and CME', body: 'Assigned courses and CME records are available from the portal.' },
    ],
    whoItHelps: ['Physicians and advanced practice providers', 'Medical staff office coordinators', 'Department leaders'],
    workflow: 'Notify → provider signs in → completes items → status updates for the office.',
    scenario: {
      title: 'A new hospitalist’s first week',
      steps: [
        'Dr. Morgan signs in and sees six items to complete before her start date.',
        'She uploads her DEA certificate and it goes straight to the vault for verification.',
        'She reads and attests to the code of conduct and the ED sepsis directive.',
        'She starts orientation; the office sees her progress without sending a reminder.',
      ],
    },
    connections: [
      { slug: 'document-vault', text: 'Uploads land in the vault for verification.' },
      { slug: 'policy-compliance', text: 'Policy attestations completed by the provider.' },
      { slug: 'edusmart', text: 'Assigned courses and CME in one place.' },
    ],
    faqs: [
      {
        q: 'Do providers need to install anything?',
        a: 'Ask the HapiCare team about supported browsers and devices for the Provider Portal.',
      },
      {
        q: 'Can locum and per-diem providers use the portal?',
        a: 'The portal is designed for the providers your organization manages, including locums. Confirm setup for your provider types with the HapiCare team.',
      },
    ],
  },
  {
    slug: 'event-manager',
    name: 'Event & Grand Rounds Manager',
    tagline: 'Event management & attendance',
    kicker: 'Events',
    icon: 'calendar',
    summary:
      'Plan grand rounds and medical staff events, record attendance, and send CME credit to each attendee’s education record.',
    meta: {
      title: 'Event & Grand Rounds Manager — Medical Staff Events & CME Attendance',
      description:
        'Plan grand rounds and medical staff events in HapiCare, record attendance and send CME credit to each attendee’s education record in EduSmart.',
    },
    hero: {
      title: 'Grand rounds and events, with attendance and CME recorded automatically.',
      intro:
        'Schedule medical staff events, record who attended, and add CME credit to each attendee’s record, without retyping a sign-in sheet.',
    },
    problem: {
      title: 'Sign-in sheets and retyped spreadsheets',
      body: [
        'Attendance at grand rounds and medical staff meetings is often captured on paper, typed into a spreadsheet and then matched to CME records by hand.',
      ],
    },
    capabilities: [
      { title: 'Event scheduling', body: 'Set up grand rounds, committee meetings and other medical staff events.' },
      { title: 'Attendance capture', body: 'Record who attended each event against their provider record.' },
      { title: 'CME credit', body: 'Send credit for eligible events to each attendee’s EduSmart record.' },
      { title: 'Attendance reporting', body: 'Report on participation by department, provider or event.' },
    ],
    whoItHelps: ['Medical staff office and education coordinators', 'Department chairs', 'Providers attending events'],
    workflow: 'Schedule → invite → record attendance → award CME → report.',
    scenario: {
      title: 'Thursday morning grand rounds',
      steps: [
        'Medicine grand rounds is scheduled with 1.0 CME credit and the department is invited.',
        'Attendees check in as they arrive; attendance builds in real time.',
        'After the session, credit is added to each attendee’s EduSmart record.',
        'The department chair reviews participation for the quarter.',
      ],
    },
    connections: [
      { slug: 'edusmart', text: 'CME credit lands on each attendee’s education record.' },
      { slug: 'provider-portal', text: 'Providers see their events and credits.' },
      { slug: 'capsmart', text: 'Participation available at reappointment.' },
    ],
    faqs: [
      {
        q: 'Does this award accredited CME credit?',
        a: 'The software records attendance and credit. Whether an activity carries accredited CME credit depends on the accredited provider of that activity.',
      },
      {
        q: 'How is attendance captured?',
        a: 'Attendance is recorded against each provider’s record. Ask the HapiCare team about the check-in options available for your events.',
      },
    ],
  },
  {
    slug: 'integrity-monitoring',
    name: 'Integrity Monitoring',
    tagline: 'Continuous credential integrity checks',
    kicker: 'Integrity monitoring',
    icon: 'shield',
    summary:
      'Continuous checks on licenses, sanctions and exclusions, powered by IntegrityShield, with potential issues routed to your team for review.',
    meta: {
      title: 'Integrity Monitoring — Continuous Credential, Sanctions & Exclusion Checks',
      description:
        'HapiCare Integrity Monitoring, powered by IntegrityShield, runs continuous credential integrity checks and routes potential issues to the medical staff office for review.',
    },
    hero: {
      title: 'Continuous credential integrity checks, between every appointment.',
      intro:
        'Integrity Monitoring, powered by IntegrityShield, keeps checking licenses, sanctions and exclusions after a provider is appointed, and routes anything that needs attention to your team.',
    },
    problem: {
      title: 'Checked at appointment, then not again',
      body: [
        'Licenses lapse and exclusion lists change between appointment and reappointment. Checking each source by hand, provider by provider, is slow and easy to miss.',
      ],
    },
    capabilities: [
      { title: 'Continuous checks', body: 'Credentials and sanctions sources are rechecked on a schedule rather than once a cycle.' },
      { title: 'Review workflow', body: 'Potential matches are routed to authorized staff to review and decide.' },
      { title: 'Recorded outcomes', body: 'Each review outcome is recorded with the provider’s file.' },
      { title: 'Powered by IntegrityShield', body: 'Screening is provided by SureShield’s IntegrityShield. Confirm sources and frequency for your organization.' },
    ],
    whoItHelps: ['Medical staff office', 'Compliance and risk teams', 'Medical staff leadership'],
    workflow: 'Check sources → flag potential issue → staff review → record outcome.',
    scenario: {
      title: 'A potential match, reviewed the same day',
      steps: [
        'Overnight checks run across the active provider roster.',
        'One name returns a potential match on an exclusion source.',
        'A coordinator compares identifiers and confirms it is a different person.',
        'The outcome is recorded on the provider’s file, ready for the next survey.',
      ],
    },
    connections: [
      { slug: 'capsmart', text: 'Results inform credentialing and reappointment.' },
      { slug: 'document-vault', text: 'Evidence of each check kept with the provider.' },
      { slug: 'contract-manager', text: 'Status visible before agreements renew.' },
    ],
    faqs: [
      {
        q: 'Which sources are checked?',
        a: 'HapiCare lists sanctions and exclusion checks such as OIG and SAM, along with license checks. Confirm the exact sources and how often they are checked for your organization.',
      },
      {
        q: 'How does this relate to IntegrityShield?',
        a: 'Integrity Monitoring is powered by IntegrityShield, SureShield’s screening product. The HapiCare team can explain which system raises alerts and where evidence is stored.',
      },
    ],
  },
  {
    slug: 'contract-manager',
    name: 'Contract Manager',
    tagline: 'Contract lifecycle management',
    kicker: 'Contracts',
    icon: 'contract',
    summary:
      'Provider agreements from draft to signature to renewal, with key dates tracked and signed copies kept with the provider.',
    meta: {
      title: 'Contract Manager — Provider Contract Lifecycle Management',
      description:
        'HapiCare Contract Manager tracks provider agreements from draft to signature to renewal, with key dates and signed copies kept alongside the provider’s file.',
    },
    hero: {
      title: 'Provider agreements, from draft to renewal, kept with the provider.',
      intro:
        'Contract Manager tracks each provider agreement through review and signature, keeps the signed copy in the vault, and reminds you before renewal dates arrive.',
    },
    problem: {
      title: 'Renewal dates found too late',
      body: [
        'Signed agreements live in shared drives and email, and renewal dates live in someone’s calendar. When a term ends unnoticed, it becomes a scramble.',
      ],
    },
    capabilities: [
      { title: 'Agreement lifecycle', body: 'Track each agreement from draft through review, signature and active term.' },
      { title: 'Key dates', body: 'Effective, notice and end dates tracked with reminders.' },
      { title: 'Signed copies in the vault', body: 'Executed agreements stored securely with the provider’s documents.' },
      { title: 'Linked to the provider', body: 'Contract status visible alongside credentialing and privileges.' },
    ],
    whoItHelps: ['Medical staff office', 'Contracting and legal teams', 'Department and practice leaders'],
    workflow: 'Draft → review → sign → active → renewal.',
    scenario: {
      title: 'A hospitalist agreement comes up for renewal',
      steps: [
        'The agreement’s renewal notice date is 90 days away; a reminder goes to the owner.',
        'The owner checks the provider’s credentialing and integrity status in one view.',
        'A renewal is drafted, reviewed and signed.',
        'The new signed copy is stored in the vault and the next dates are set.',
      ],
    },
    connections: [
      { slug: 'document-vault', text: 'Signed agreements stored securely.' },
      { slug: 'capsmart', text: 'Contract status alongside the credential file.' },
      { slug: 'integrity-monitoring', text: 'Integrity status checked before renewal.' },
    ],
    faqs: [
      {
        q: 'Does Contract Manager handle e-signature?',
        a: 'Ask the HapiCare team how signatures are captured for your agreements and which tools are supported.',
      },
      {
        q: 'What kinds of agreements can be tracked?',
        a: 'Provider agreements such as employment, professional services and locum agreements. Confirm the agreement types and fields for your organization.',
      },
    ],
  },
];

export const moduleBySlug = (slug: string) => modules.find((m) => m.slug === slug);
