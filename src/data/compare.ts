/**
 * Data for the single /compare page.
 *
 * Rows = what HapiCare offers (sources: hapicare.com, the Credentialing Operations Suite diagram and
 * integration list supplied by the HapiCare team on 26 Oct 2026).
 *
 * Competitor cells:
 *   { yes: true, note? }  stated in that vendor's reviewed public materials (sources in competitors.ts)
 *   absent                 NOT confirmed in reviewed public materials. Shown in red. This never means
 *                          "the vendor does not offer it"; it means we did not find it on the pages reviewed.
 * `extras` lists things the competitor states that are outside HapiCare's list, so the comparison is fair.
 */
export interface Feature {
  id: string;
  label: string;
  hc: string; // which HapiCare product delivers it
}

export const featureGroups: { name: string; features: Feature[] }[] = [
  {
    name: 'Credentialing & onboarding',
    features: [
      { id: 'onboarding', label: 'Provider onboarding & applications', hc: 'CAPSmart' },
      { id: 'checklists', label: 'Configurable checklists & task routing', hc: 'CAPSmart' },
      { id: 'privileging', label: 'Department, committee & board approval routing', hc: 'CAPSmart' },
      { id: 'vault', label: 'Secure document vault', hc: 'Document Vault' },
      { id: 'monitoring', label: 'License & expiration tracking with reminders', hc: 'CAPSmart' },
      { id: 'integrity', label: 'Continuous credential integrity checks', hc: 'Integrity Monitoring' },
      { id: 'portal', label: 'Individual provider portal', hc: 'Provider Portal' },
      { id: 'caqh', label: 'CAQH integration', hc: 'CAPSmart' },
    ],
  },
  {
    name: 'Policies, directives & education',
    features: [
      { id: 'policy', label: 'Policies & procedures with attestations', hc: 'P&P Manager' },
      { id: 'directives', label: 'Medical directive attestations', hc: 'MDManager' },
      { id: 'lms', label: 'Learning management & CME', hc: 'EduSmart' },
    ],
  },
  {
    name: 'Operations',
    features: [
      { id: 'events', label: 'Event & grand rounds management', hc: 'Event & Grand Rounds Manager' },
      { id: 'contracts', label: 'Contract lifecycle management', hc: 'Contract Manager' },
      { id: 'scheduling', label: 'Time & scheduling connectivity', hc: 'TimeSmart' },
      { id: 'hr', label: 'HR system connectivity', hc: 'Integrations' },
      { id: 'dashboards', label: 'Operational dashboards & reporting', hc: 'Platform' },
    ],
  },
];

export type Offer = Partial<Record<string, { note?: string }>>;

export interface VendorOffer {
  offers: Offer;
  extras: string[];
}

/** Keyed by competitor slug in competitors.ts. Reviewed 22 Oct 2026. */
export const vendorOffers: Record<string, VendorOffer> = {
  'hapicare-vs-medallion': {
    offers: {
      onboarding: { note: 'Credentialing' },
      privileging: {},
      monitoring: { note: 'Recredentialing alerts' },
      dashboards: {},
    },
    extras: ['Payer enrollment', 'CVO credentialing', 'Delegated credentialing', 'Cross-state licensing', 'Payer contract management'],
  },
  'hapicare-vs-md-staff': {
    offers: {
      onboarding: {},
      privileging: { note: 'Incl. E-Priv' },
      monitoring: { note: 'License monitoring' },
      dashboards: { note: 'Reports' },
    },
    extras: ['Peer review (OPPE/FPPE)', 'Managed care & enrollment', 'Virtual committee', 'CVO'],
  },
  'hapicare-vs-symplr': {
    offers: {
      onboarding: {},
      privileging: {},
      monitoring: { note: 'In symplr Payer' },
      contracts: { note: 'Provider contracting' },
      scheduling: { note: 'Via symplr Directory' },
    },
    extras: ['Payer enrollment', 'CVO services', 'Provider directory', 'Payer-side network tools'],
  },
  'hapicare-vs-credentialstream': {
    offers: {
      onboarding: {},
      privileging: { note: 'Online chair review' },
      portal: { note: 'Self-service applications' },
      lms: { note: 'Separate HealthStream product' },
      hr: { note: 'HRIS APIs' },
      dashboards: { note: 'HealthStream Insights' },
    },
    extras: ['Enrollment', 'CVO via HealthStream', 'Epic integration', 'HITRUST r2 (stated)'],
  },
  'hapicare-vs-medtrainer': {
    offers: {
      onboarding: {},
      privileging: {},
      vault: { note: 'Document management' },
      integrity: { note: 'Exclusions monitoring' },
      policy: {},
      lms: {},
      contracts: {},
      hr: { note: 'Workday, UKG' },
      dashboards: { note: 'Training reporting' },
    },
    extras: ['Incident reporting', 'Accreditation support', 'Managed credentialing services', 'Enrollment', 'Course library'],
  },
  'hapicare-vs-qgenda': {
    offers: {
      onboarding: {},
      checklists: { note: 'Configurable workflows' },
      privileging: {},
      monitoring: {},
      portal: { note: 'Provider self-service' },
      scheduling: {},
      dashboards: {},
    },
    extras: ['Payer enrollment', 'Roster management'],
  },
  'hapicare-vs-modio-health': {
    offers: {
      onboarding: { note: 'Credential records' },
      vault: { note: 'Document storage' },
      monitoring: {},
      lms: { note: 'CME credit tracking' },
      dashboards: { note: 'Reports' },
      caqh: { note: 'Re-attestation tracking' },
    },
    extras: [ 'Payer enrollment tracking', 'Prefilled e-sign forms'],
  },
  'hapicare-vs-verisys': {
    offers: {
      integrity: { note: 'FACIS screening' },
      monitoring: { note: 'Ongoing monitoring' },
    },
    extras: ['FACIS sanctions & disciplinary database', 'Search levels by provider type'],
  },
};
