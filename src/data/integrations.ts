/**
 * Interconnections shown on /integrations, as directed by the HapiCare team (26 Oct 2026).
 * Data flows describe the intended connection at a conceptual level; confirm specifics
 * per customer environment (see docs/content-claims.md, I-1 … I-7).
 */
import type { IconName } from '../components/ui/Icon';

export interface Connection {
  id: string;
  name: string;
  kind: string;
  icon: IconName;
  blurb: string;
  flows: { from: string; to: string; what: string }[];
}

export const connections: Connection[] = [
  {
    id: 'hr',
    name: 'HR systems',
    kind: 'Enterprise system',
    icon: 'users',
    blurb: 'Start onboarding from the hire and keep status in step with HR.',
    flows: [
      { from: 'HR', to: 'CAPSmart', what: 'A new hire or provider record starts an application' },
      { from: 'HR', to: 'CAPSmart', what: 'Department, role and start date shape the checklist' },
      { from: 'CAPSmart', to: 'HR', what: 'Appointment status shared back once approved' },
    ],
  },
  {
    id: 'edusmart',
    name: 'EduSmart',
    kind: 'HapiCare module',
    icon: 'graduation',
    blurb: 'Training and CME follow the provider, not a separate system.',
    flows: [
      { from: 'CAPSmart', to: 'EduSmart', what: 'Orientation assigned when a provider is approved' },
      { from: 'EduSmart', to: 'Provider file', what: 'Completions and CME recorded on the file' },
      { from: 'P&P Manager', to: 'EduSmart', what: 'A policy change can trigger refresher training' },
    ],
  },
  {
    id: 'pnp',
    name: 'P&P Manager',
    kind: 'HapiCare module',
    icon: 'scroll',
    blurb: 'Policies reach the right roles; attestations land on the file.',
    flows: [
      { from: 'P&P Manager', to: 'Staff', what: 'New versions sent to the roles they apply to' },
      { from: 'Staff', to: 'P&P Manager', what: 'Attestations recorded against each version' },
      { from: 'P&P Manager', to: 'Provider file', what: 'Acknowledgements visible at reappointment' },
    ],
  },
  {
    id: 'integrityshield',
    name: 'IntegrityShield',
    kind: 'SureShield product',
    icon: 'shield',
    blurb: 'Continuous integrity screening alongside the credentialing workflow.',
    flows: [
      { from: 'HapiCare', to: 'IntegrityShield', what: 'Provider details shared for continuous screening' },
      { from: 'IntegrityShield', to: 'HapiCare', what: 'Potential matches routed to staff for review' },
      { from: 'HapiCare', to: 'Provider file', what: 'Review outcome recorded with the provider' },
    ],
  },
  {
    id: 'timesmart',
    name: 'TimeSmart',
    kind: 'HapiCare product',
    icon: 'clock',
    blurb: 'Credential status available where time and schedules are managed.',
    flows: [
      { from: 'HapiCare', to: 'TimeSmart', what: 'Credential and privilege status shared with scheduling' },
      { from: 'HapiCare', to: 'TimeSmart', what: 'Expiring credentials flagged before shifts are affected' },
    ],
  },
  {
    id: 'contracts',
    name: 'Contract Manager',
    kind: 'HapiCare module',
    icon: 'contract',
    blurb: 'Agreements and their key dates kept with the provider.',
    flows: [
      { from: 'Contract Manager', to: 'Provider file', what: 'Agreements and key dates linked to the provider' },
      { from: 'Contract Manager', to: 'HapiCare', what: 'Renewal dates trigger reminders' },
      { from: 'Contract Manager', to: 'Document vault', what: 'Signed agreements stored securely' },
    ],
  },
  {
    id: 'mdmanager',
    name: 'Medical Directives Manager',
    kind: 'HapiCare module',
    icon: 'pen',
    blurb: 'Directives reach the right staff and attestations land on the file.',
    flows: [
      { from: 'CAPSmart', to: 'MD Manager', what: 'Directives for the provider’s role assigned at onboarding' },
      { from: 'MD Manager', to: 'Provider Portal', what: 'Staff read and attest where they already work' },
      { from: 'MD Manager', to: 'Provider file', what: 'Attestations recorded for each directive version' },
    ],
  },
  {
    id: 'vault',
    name: 'Document Vault',
    kind: 'HapiCare module',
    icon: 'lock',
    blurb: 'Documents uploaded once, reused by every workflow.',
    flows: [
      { from: 'Provider Portal', to: 'Document Vault', what: 'Provider uploads go straight to secure storage' },
      { from: 'Document Vault', to: 'CAPSmart', what: 'Checklists use documents already on file' },
      { from: 'Document Vault', to: 'HapiCare', what: 'Expiry dates trigger renewal requests' },
    ],
  },
  {
    id: 'events',
    name: 'Event & Grand Rounds Manager',
    kind: 'HapiCare module',
    icon: 'calendar',
    blurb: 'Attendance and CME credit recorded without retyping sign-in sheets.',
    flows: [
      { from: 'Events', to: 'EduSmart', what: 'CME credit added to each attendee’s education record' },
      { from: 'Events', to: 'Provider file', what: 'Attendance available at reappointment' },
      { from: 'Events', to: 'Provider Portal', what: 'Providers see their events and credits' },
    ],
  },
];
