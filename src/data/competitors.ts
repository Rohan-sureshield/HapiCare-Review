/**
 * Comparison data.
 *
 * Rules (from the brief):
 *  - 'yes'     = stated in the vendor's reviewed public materials (source listed).
 *  - 'nc'      = not confirmed in reviewed public materials. NOT the same as "No".
 *  - 'confirm' = HapiCare capability not yet validated for publication — buyer should confirm.
 *  - No competitor numbers, customer counts or superiority claims are repeated here.
 *
 * `lastReviewed` is when a person on the HapiCare web team last read the listed sources.
 * Update it whenever the sources are re-checked. Do not change it without re-checking.
 */

export type CapStatus = 'yes' | 'nc' | 'confirm';

export type CapabilityId =
  | 'credentialing'
  | 'privileging'
  | 'payer'
  | 'cvo'
  | 'monitoring'
  | 'screening'
  | 'policy'
  | 'lms'
  | 'directives'
  | 'peer'
  | 'scheduling';

export const capabilities: { id: CapabilityId; label: string; hint: string }[] = [
  { id: 'credentialing', label: 'Credentialing workflow', hint: 'Application, document collection and verification tracking' },
  { id: 'privileging', label: 'Privileging support', hint: 'Requesting, reviewing and recording clinical privileges' },
  { id: 'payer', label: 'Payer enrollment', hint: 'Enrolling providers with health plans and programs' },
  { id: 'cvo', label: 'CVO / managed verification services', hint: 'Verification work performed by the vendor’s staff' },
  { id: 'monitoring', label: 'Ongoing monitoring & expirations', hint: 'Alerts for expiring or changed credentials' },
  { id: 'screening', label: 'Sanctions & exclusions screening', hint: 'Checks against exclusion and sanction sources' },
  { id: 'policy', label: 'Policy management & attestations', hint: 'Distributing policies and recording acknowledgement' },
  { id: 'lms', label: 'Staff learning / CME tracking', hint: 'Courses, training completion and CME records' },
  { id: 'directives', label: 'Medical directive attestations', hint: 'Assigning directives and tracking attestation' },
  { id: 'peer', label: 'Peer review (OPPE / FPPE)', hint: 'Professional practice evaluation workflows' },
  { id: 'scheduling', label: 'Workforce scheduling', hint: 'Provider or staff scheduling in the same platform' },
];

/** HapiCare column. Sources: hapicare.com homepage + FAQ, reviewed 22 Oct 2026. */
export const hapicareCaps: Record<CapabilityId, { s: CapStatus; note?: string }> = {
  credentialing: { s: 'yes', note: 'CAPSmart onboarding, checklists, document vault' },
  privileging: { s: 'yes', note: 'Department, committee and board routing' },
  payer: { s: 'confirm', note: 'Not currently listed — confirm with HapiCare' },
  cvo: { s: 'nc', note: 'HapiCare is presented as software, not a managed service' },
  monitoring: { s: 'yes', note: 'License tracking and expiration monitoring' },
  screening: { s: 'confirm', note: 'Listed among supported checks; confirm sources and who performs them' },
  policy: { s: 'yes', note: 'P&P Manager' },
  lms: { s: 'yes', note: 'EduSmart' },
  directives: { s: 'yes', note: 'MDManager' },
  peer: { s: 'confirm', note: 'Not currently listed — confirm with HapiCare' },
  scheduling: { s: 'confirm', note: 'Mentioned in HapiCare’s description; no published module' },
};

export interface Competitor {
  slug: string;
  name: string;
  /** e.g. "symplr Provider" — what is being compared. */
  product: string;
  scope: 'platform' | 'screening';
  meta: { title: string; description: string };
  oneLiner: string;
  positioning: string[];
  focus: string[];
  caps: Partial<Record<CapabilityId, { s: CapStatus; note?: string }>>;
  considerThem: string[];
  considerHapiCare: string[];
  questions: string[];
  sources: { label: string; url: string }[];
  lastReviewed: string;
  related: string[];
}

const REVIEWED = '2026-10-22';

export const competitors: Competitor[] = [
  {
    slug: 'hapicare-vs-medallion',
    name: 'Medallion',
    product: 'Medallion',
    scope: 'platform',
    meta: {
      title: 'HapiCare vs Medallion — Credentialing & Medical Staff Software Compared',
      description:
        'How HapiCare and Medallion are positioned: Medallion’s credentialing, enrollment and CVO services versus HapiCare’s connected medical staff operations platform. Sources and demo questions included.',
    },
    oneLiner: 'Credentialing, payer enrollment and provider operations, combining software with credentialing services.',
    positioning: [
      'Medallion presents itself as a provider-operations platform spanning provider enrollment, CVO credentialing, delegated credentialing, privileging, cross-state licensing, monitoring and payer contract management. Its site describes AI agents for payer follow-up with human credentialing specialists reviewing exceptions, and states that it has acquired Andros.',
      'Its public materials speak to provider groups, payers, health systems, revenue-cycle organizations and digital health companies — organizations where enrolling providers with payers and keeping a large provider network credentialed is central to revenue.',
      'HapiCare is positioned differently: as software for the hospital medical staff office, connecting onboarding and credentialing workflows with policy attestations, staff education, CME and medical directives. The two overlap most on credentialing and privileging, and differ most on payer enrollment and managed services (Medallion) versus policy, education and directive workflows (HapiCare).',
    ],
    focus: [
      'Payer enrollment and payer follow-up',
      'CVO credentialing and delegated credentialing',
      'Cross-state licensing',
      'Provider data, monitoring and recredentialing alerts',
    ],
    caps: {
      credentialing: { s: 'yes' },
      privileging: { s: 'yes' },
      payer: { s: 'yes' },
      cvo: { s: 'yes' },
      monitoring: { s: 'yes' },
      screening: { s: 'nc' },
      policy: { s: 'nc' },
      lms: { s: 'nc' },
      directives: { s: 'nc' },
      peer: { s: 'nc' },
      scheduling: { s: 'nc' },
    },
    considerThem: [
      'Payer enrollment across many health plans is your primary bottleneck.',
      'You want a vendor’s team to take on credentialing or licensing work, not only provide software.',
      'You operate a multi-state provider group or digital health network.',
    ],
    considerHapiCare: [
      'Your priority is the hospital medical staff office: applications, checklists and committee routing.',
      'You also need policy attestations, staff education/CME and medical directives in the same platform.',
      'You want your own team to run the workflow in software built around medical staff operations.',
    ],
    questions: [
      'Which parts of credentialing are performed by your staff versus our team, and how is that work audited?',
      'How are hospital privileging workflows (department, committee, board) configured?',
      'How do we see the status of payer enrollments and credentialing files in one view?',
      'What happens to our data and in-flight files if we change service levels?',
    ],
    sources: [{ label: 'Medallion — homepage', url: 'https://www.medallion.co/' }],
    lastReviewed: REVIEWED,
    related: ['hapicare-vs-modio-health', 'hapicare-vs-qgenda'],
  },
  {
    slug: 'hapicare-vs-md-staff',
    name: 'MD-Staff',
    product: 'MD-Staff',
    scope: 'platform',
    meta: {
      title: 'HapiCare vs MD-Staff — Medical Staff Credentialing Software Compared',
      description:
        'Compare HapiCare and MD-Staff for medical staff services: credentialing, privileging, peer review, policy attestations, education and directives. Sources and evaluation questions included.',
    },
    oneLiner: 'A long-standing medical staff services platform covering credentialing, privileging, peer review and enrollment.',
    positioning: [
      'MD-Staff describes an AI-assisted provider lifecycle platform covering onboarding, credentialing, privileging, enrollment and continuous monitoring. Its public materials name several modules, including MD-Stat for peer review (OPPE, FPPE and proctoring), E-Priv for online privilege distribution, Virtual Committee for file review, and a Managed Care & Enrollment solution.',
      'Like HapiCare, MD-Staff is built for the medical staff services team in hospitals and health systems, so the two compete most directly on credentialing and privileging workflows.',
      'The main differences in the reviewed materials are breadth in opposite directions: MD-Staff emphasizes peer review, privileging distribution and enrollment, while HapiCare pairs credentialing workflow with policy attestations, a built-in LMS with CME management, and medical directive attestations.',
    ],
    focus: [
      'Credentialing and primary source verification automation',
      'Privileging, including online privilege distribution',
      'Peer review: OPPE, FPPE, proctoring and case review',
      'Committee review and managed care enrollment',
    ],
    caps: {
      credentialing: { s: 'yes' },
      privileging: { s: 'yes' },
      payer: { s: 'yes', note: 'Managed Care & Enrollment' },
      cvo: { s: 'yes', note: 'Listed as a solution' },
      monitoring: { s: 'yes' },
      screening: { s: 'nc' },
      policy: { s: 'nc' },
      lms: { s: 'nc' },
      directives: { s: 'nc' },
      peer: { s: 'yes', note: 'MD-Stat' },
      scheduling: { s: 'nc' },
    },
    considerThem: [
      'Peer review (OPPE/FPPE) is a core requirement you want in the same system.',
      'You need mature privilege-delineation and distribution tooling.',
      'You want managed care enrollment from the same vendor.',
    ],
    considerHapiCare: [
      'You want onboarding, policy attestations, education/CME and directives in one connected platform.',
      'Your team is consolidating separate policy and learning tools.',
      'You value a focused, modern interface for medical staff office coordinators.',
    ],
    questions: [
      'Which verification sources are automated, and how is evidence stored for surveyors?',
      'How are policies, required training and directives handled alongside the credential file?',
      'What does migration from our current system involve, and who does the work?',
      'How are committee agendas and decisions recorded?',
    ],
    sources: [{ label: 'MD-Staff — homepage', url: 'https://www.mdstaff.com/' }],
    lastReviewed: REVIEWED,
    related: ['hapicare-vs-symplr', 'hapicare-vs-credentialstream'],
  },
  {
    slug: 'hapicare-vs-symplr',
    name: 'symplr',
    product: 'symplr Provider',
    scope: 'platform',
    meta: {
      title: 'HapiCare vs symplr Provider — Provider Data & Credentialing Compared',
      description:
        'How HapiCare compares with symplr’s provider data management suite (symplr Provider, CVO, Directory): scope, fit and questions to ask in a demo.',
    },
    oneLiner: 'An enterprise provider data management suite spanning software, CVO services, payer tools and directory.',
    positioning: [
      'symplr presents provider data management as a suite: symplr Provider (verification, credentialing, payer enrollment, privileging and contracting), symplr CVO for verification and enrollment services, symplr Payer for health plans, and symplr Directory as a hub for provider data used in EHRs, websites and revenue cycle systems.',
      'The emphasis is on entering provider data once and reusing it across credentialing, enrollment, performance improvement, EHR, claims and directory use cases — an enterprise data story aimed at both provider organizations and payers.',
      'HapiCare’s scope is narrower and centered on the medical staff office: onboarding and credentialing workflow, privileging routing, policy attestations, staff education and medical directives. Organizations evaluating symplr are often weighing enterprise-wide data consolidation; those evaluating HapiCare are often looking for a focused medical staff operations platform.',
    ],
    focus: [
      'Enterprise provider data reused across systems',
      'Credentialing, enrollment, privileging and contracting',
      'CVO services and payer-side workflows',
      'Provider directory data',
    ],
    caps: {
      credentialing: { s: 'yes' },
      privileging: { s: 'yes' },
      payer: { s: 'yes' },
      cvo: { s: 'yes', note: 'symplr CVO' },
      monitoring: { s: 'yes', note: 'Listed for symplr Payer' },
      screening: { s: 'nc' },
      policy: { s: 'nc', note: 'Not on the reviewed provider-data page' },
      lms: { s: 'nc', note: 'Not on the reviewed provider-data page' },
      directives: { s: 'nc' },
      peer: { s: 'nc' },
      scheduling: { s: 'nc' },
    },
    considerThem: [
      'You are consolidating provider data across credentialing, enrollment, directory and EHR use cases.',
      'You need payer-side credentialing and network tools as well as provider-side workflows.',
      'You want CVO services from the same vendor.',
    ],
    considerHapiCare: [
      'You want a platform focused on the medical staff office rather than an enterprise data suite.',
      'Policy attestations, education/CME and medical directives belong in your scope.',
      'You prefer a smaller footprint to configure and maintain.',
    ],
    questions: [
      'Which symplr products would we need for our scope, and how are they licensed together?',
      'How are policy acknowledgements and staff training tied to the provider record?',
      'What implementation effort is required for a single hospital versus a system?',
      'How does data flow between credentialing and our EHR?',
    ],
    sources: [{ label: 'symplr — Provider data management', url: 'https://www.symplr.com/solutions/provider-data-management' }],
    lastReviewed: REVIEWED,
    related: ['hapicare-vs-credentialstream', 'hapicare-vs-md-staff'],
  },
  {
    slug: 'hapicare-vs-credentialstream',
    name: 'CredentialStream',
    product: 'CredentialStream by HealthStream',
    scope: 'platform',
    meta: {
      title: 'HapiCare vs CredentialStream (HealthStream) — Credentialing Software Compared',
      description:
        'Compare HapiCare with HealthStream’s CredentialStream for credentialing, enrollment and privileging, plus how each handles policy, education and directives.',
    },
    oneLiner: 'HealthStream’s credentialing, enrollment and privileging platform, connected to the wider HealthStream ecosystem.',
    positioning: [
      'CredentialStream is HealthStream’s provider credentialing, enrollment and privileging platform. Its public page highlights self-service applications for initial appointment and reappointment, automated approvals, a centralized online review process for department chairs, and APIs connecting to Epic, HRIS systems, HealthStream’s MyLearning and HealthStream CVO.',
      'The page also cites HITRUST r2 certification and benchmarking through HealthStream Insights — signals aimed at enterprise health systems already using, or considering, other HealthStream products.',
      'HapiCare overlaps on credentialing and privileging workflow. The difference in approach is that HapiCare includes policy attestations, a learning module with CME management and medical directive attestations within its own platform, whereas CredentialStream connects to separate HealthStream products for adjacent needs such as learning.',
    ],
    focus: [
      'Credentialing, enrollment and privileging',
      'Self-service applications and online chair review',
      'Integration with Epic, HRIS and HealthStream products',
      'Benchmarking and security certification',
    ],
    caps: {
      credentialing: { s: 'yes' },
      privileging: { s: 'yes' },
      payer: { s: 'yes', note: 'Enrollment' },
      cvo: { s: 'yes', note: 'Via HealthStream CVO' },
      monitoring: { s: 'nc' },
      screening: { s: 'nc' },
      policy: { s: 'nc' },
      lms: { s: 'nc', note: 'Integrates with HealthStream MyLearning' },
      directives: { s: 'nc' },
      peer: { s: 'nc' },
      scheduling: { s: 'nc' },
    },
    considerThem: [
      'Your organization already standardizes on HealthStream products.',
      'Epic and HRIS integration through published APIs is a gating requirement.',
      'Enterprise benchmarking against peer organizations matters to your leadership.',
    ],
    considerHapiCare: [
      'You want policy, education/CME and directives inside the same platform rather than across products.',
      'Your focus is the day-to-day workflow of the medical staff office.',
      'You are not tied to a single enterprise vendor ecosystem.',
    ],
    questions: [
      'Which adjacent capabilities require additional HealthStream products?',
      'How are policy attestations and medical directives handled?',
      'What security documentation can you share, and what does it cover?',
      'How do department chairs review and sign off on files?',
    ],
    sources: [{ label: 'HealthStream — CredentialStream', url: 'https://www.healthstream.com/lp/credentialing/credentialstream' }],
    lastReviewed: REVIEWED,
    related: ['hapicare-vs-symplr', 'hapicare-vs-md-staff'],
  },
  {
    slug: 'hapicare-vs-medtrainer',
    name: 'MedTrainer',
    product: 'MedTrainer',
    scope: 'platform',
    meta: {
      title: 'HapiCare vs MedTrainer — Credentialing, Compliance & Learning Compared',
      description:
        'HapiCare and MedTrainer both combine credentialing with compliance and learning. Compare scope, audience and the questions to ask each vendor.',
    },
    oneLiner: 'An all-in-one compliance, learning and credentialing platform across many care settings.',
    positioning: [
      'MedTrainer is the closest match to HapiCare’s “one platform” idea: its public materials combine a learning management system, credentialing (with enrollment, privileging, exclusions monitoring and managed credentialing services), document and policy management, accreditation support and incident reporting.',
      'MedTrainer addresses a broad range of care settings — ambulatory surgery centers, physician offices, urgent care, behavioral health, home health, dental, long-term care and hospitals — and a broad set of roles from compliance and HR to credentialing.',
      'HapiCare is narrower and more specific: it is built around the hospital medical staff office and the medical staff lifecycle, and includes a dedicated module for medical directive attestations. Buyers comparing the two are usually deciding between a broad compliance suite and a medical-staff-specific platform.',
    ],
    focus: [
      'Required staff training and continuing education across care settings',
      'Credentialing with enrollment, privileging and managed services',
      'Policy, document and accreditation management',
      'Incident reporting',
    ],
    caps: {
      credentialing: { s: 'yes' },
      privileging: { s: 'yes' },
      payer: { s: 'yes', note: 'Enrollment' },
      cvo: { s: 'yes', note: 'Managed credentialing services' },
      monitoring: { s: 'yes' },
      screening: { s: 'yes', note: 'Exclusions monitoring' },
      policy: { s: 'yes' },
      lms: { s: 'yes' },
      directives: { s: 'nc' },
      peer: { s: 'nc' },
      scheduling: { s: 'nc' },
    },
    considerThem: [
      'You need compliance training, incident reporting and credentialing across many outpatient sites.',
      'Your buyer is compliance or HR rather than the medical staff office.',
      'You want an off-the-shelf course library for required training.',
    ],
    considerHapiCare: [
      'Your workflows center on hospital medical staff: committees, departments and privileging.',
      'Medical directive attestations need a dedicated, trackable workflow.',
      'You want education and policy tied to the medical staff record rather than general workforce compliance.',
    ],
    questions: [
      'How are hospital committee and board approvals modelled in credentialing?',
      'How are medical directives assigned and attested?',
      'Which training content is included versus created by us?',
      'How are policy acknowledgements reported by department?',
    ],
    sources: [{ label: 'MedTrainer — homepage', url: 'https://medtrainer.com/' }],
    lastReviewed: REVIEWED,
    related: ['hapicare-vs-qgenda', 'hapicare-vs-modio-health'],
  },
  {
    slug: 'hapicare-vs-qgenda',
    name: 'QGenda',
    product: 'QGenda Credentialing',
    scope: 'platform',
    meta: {
      title: 'HapiCare vs QGenda Credentialing — Workforce & Credentialing Software Compared',
      description:
        'Compare QGenda Credentialing, part of a workforce management platform with scheduling, against HapiCare’s medical staff operations platform.',
    },
    oneLiner: 'Credentialing and enrollment as part of a broader healthcare workforce and scheduling platform.',
    positioning: [
      'QGenda Credentialing describes an end-to-end workflow covering initial application, primary source verification, privileging, committee review, recredentialing, enrollment and ongoing monitoring, with a separate payer enrollment product for rosters and applications.',
      'Its distinguishing context is workforce management: credentialing sits in the same platform and login as QGenda’s provider scheduling and other workforce tools, which matters to organizations that want credential status visible where shifts are scheduled.',
      'HapiCare’s adjacent workflows are different: policy attestations, staff education and CME, and medical directives. The choice often comes down to whether credentialing should sit next to scheduling or next to policy and education.',
    ],
    focus: [
      'Credentialing, privileging and recredentialing',
      'Payer enrollment and roster management',
      'Single login with provider scheduling and workforce tools',
      'Analytics on timelines and team performance',
    ],
    caps: {
      credentialing: { s: 'yes' },
      privileging: { s: 'yes' },
      payer: { s: 'yes' },
      cvo: { s: 'nc' },
      monitoring: { s: 'yes' },
      screening: { s: 'nc' },
      policy: { s: 'nc' },
      lms: { s: 'nc' },
      directives: { s: 'nc' },
      peer: { s: 'nc' },
      scheduling: { s: 'yes' },
    },
    considerThem: [
      'You already use, or plan to use, QGenda for provider scheduling.',
      'Payer enrollment and roster management are in scope now.',
      'Workforce and credentialing analytics in one place are a priority.',
    ],
    considerHapiCare: [
      'Policy attestations, staff education/CME and directives are part of your requirement.',
      'You want a platform scoped to the medical staff office.',
      'Scheduling is handled elsewhere and doesn’t need to sit with credentialing.',
    ],
    questions: [
      'Which capabilities are included in credentialing versus separate products?',
      'How are policies and required training tracked for credentialed providers?',
      'How does credential status surface in scheduling?',
      'What does recredentialing look like for a large department?',
    ],
    sources: [{ label: 'QGenda — Credentialing', url: 'https://www.qgenda.com/credentialing/' }],
    lastReviewed: REVIEWED,
    related: ['hapicare-vs-medallion', 'hapicare-vs-medtrainer'],
  },
  {
    slug: 'hapicare-vs-modio-health',
    name: 'Modio Health',
    product: 'Modio Health OneView',
    scope: 'platform',
    meta: {
      title: 'HapiCare vs Modio Health OneView — Credential Management Compared',
      description:
        'Compare Modio Health OneView’s provider credential and licensure tracking with HapiCare’s medical staff workflow, policy, education and directive modules.',
    },
    oneLiner: 'A cloud platform for storing and tracking provider credentials, licensure and renewal dates.',
    positioning: [
      'Modio Health’s OneView is described as a cloud platform for storing and managing a team’s credentials and licensure in one place, with primary-source-verified status, reports and alerts for upcoming expirations, CAQH re-attestation tracking, document storage, CME credit tracking and prefilled forms providers can e-sign.',
      'The emphasis is on knowing what is current and what is about to expire across a provider roster — useful for practices and groups that manage many licenses and payer re-attestations.',
      'HapiCare focuses on the workflow around a hospital medical staff office: routing applications through departments and committees, and connecting approved providers to policies, training and directives. The products overlap on credential records and expirations; they differ in workflow depth versus tracking breadth.',
    ],
    focus: [
      'Central credential and licensure records',
      'Expiration alerts and reports',
      'CAQH re-attestation and payer enrollment tracking',
      'CME credit tracking and prefilled forms',
    ],
    caps: {
      credentialing: { s: 'yes', note: 'Credential records and tracking' },
      privileging: { s: 'nc' },
      payer: { s: 'yes', note: 'Tracking of enrollment processes' },
      cvo: { s: 'nc' },
      monitoring: { s: 'yes' },
      screening: { s: 'nc' },
      policy: { s: 'nc' },
      lms: { s: 'yes', note: 'CME credit tracking' },
      directives: { s: 'nc' },
      peer: { s: 'nc' },
      scheduling: { s: 'nc' },
    },
    considerThem: [
      'You mainly need a single view of licenses, certifications and expiry dates.',
      'CAQH re-attestation tracking is a regular pain point.',
      'You are a practice or group rather than a hospital medical staff office.',
    ],
    considerHapiCare: [
      'You need workflow: tasks, checklists and routing through departments and committees.',
      'Policy attestations and medical directives are in scope.',
      'You want course assignment as well as CME records.',
    ],
    questions: [
      'How are department and committee approvals handled, if at all?',
      'Which verifications are primary-source and how often are they refreshed?',
      'How are tasks assigned and tracked across the medical staff office?',
      'What reporting is available for surveys and audits?',
    ],
    sources: [{ label: 'Modio Health — homepage', url: 'https://www.modiohealth.com/' }],
    lastReviewed: REVIEWED,
    related: ['hapicare-vs-medallion', 'hapicare-vs-medtrainer'],
  },
  {
    slug: 'hapicare-vs-verisys',
    name: 'Verisys',
    product: 'Verisys FACIS',
    scope: 'screening',
    meta: {
      title: 'HapiCare vs Verisys FACIS — Workflow Platform vs Sanctions Data',
      description:
        'Verisys FACIS is a sanctions, exclusions and disciplinary-action database; HapiCare is a medical staff workflow platform. How they differ and where screening fits in your evaluation.',
    },
    oneLiner: 'A healthcare sanctions, exclusions and disciplinary-action database with ongoing monitoring.',
    positioning: [
      'This is not a like-for-like comparison. Verisys FACIS is a proprietary database of healthcare sanctions, exclusions, disciplinary actions and debarments compiled from federal, state and licensing-board sources, offered at different search levels and with ongoing monitoring and alerts.',
      'HapiCare is a workflow platform for medical staff operations. Sanctions and exclusions checks are one input to credentialing — not the whole process — and HapiCare lists them among the checks it supports. Exactly which sources HapiCare covers, and whether a check is native or provided by a partner, should be confirmed with the HapiCare team.',
      'Many organizations use a screening data provider alongside a credentialing workflow platform. The useful question is how screening results reach the credential file, who reviews potential matches, and where that review is documented.',
    ],
    focus: [
      'Sanctions, exclusions and disciplinary-action data',
      'Search levels for entities, staff and licensed professionals',
      'Ongoing monitoring with alerts',
      'Customers across plans, hospitals, pharmacies and government',
    ],
    caps: {
      credentialing: { s: 'nc', note: 'Not on the reviewed FACIS pages' },
      privileging: { s: 'nc' },
      payer: { s: 'nc' },
      cvo: { s: 'nc', note: 'Not on the reviewed FACIS pages' },
      monitoring: { s: 'yes' },
      screening: { s: 'yes' },
      policy: { s: 'nc' },
      lms: { s: 'nc' },
      directives: { s: 'nc' },
      peer: { s: 'nc' },
      scheduling: { s: 'nc' },
    },
    considerThem: [
      'You need broad sanctions and disciplinary-action data coverage as a data service.',
      'You screen vendors, contractors and non-licensed staff as well as providers.',
      'You already have a credentialing workflow system and need data to feed it.',
    ],
    considerHapiCare: [
      'Your gap is the workflow: applications, checklists, routing, policies, training and directives.',
      'You want screening outcomes recorded alongside the rest of the provider’s file.',
      'You are evaluating how screening data and medical staff workflow should fit together.',
    ],
    questions: [
      'Which sources are checked, how often are they refreshed, and how is that documented?',
      'How are potential matches reviewed, and by whom?',
      'How do screening results reach the credential file?',
      'What evidence is retained for audits?',
    ],
    sources: [{ label: 'Verisys — FACIS', url: 'https://verisys.com/solutions/facis/' }],
    lastReviewed: REVIEWED,
    related: ['hapicare-vs-medtrainer', 'hapicare-vs-md-staff'],
  },
];

export const competitorBySlug = (slug: string) => competitors.find((c) => c.slug === slug);
