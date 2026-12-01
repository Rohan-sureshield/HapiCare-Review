import type { IconName } from '../components/ui/Icon';
import type { ModuleSlug } from './modules';

export interface Solution {
  slug: string;
  /** Which live illustration represents this audience. */
  visual: 'lifecycle' | 'dashboard' | 'roster';
  /** Three short proof points for the homepage tabs. */
  points: string[];
  name: string;
  icon: IconName;
  meta: { title: string; description: string };
  hero: { kicker: string; title: string; intro: string };
  pains: { title: string; body: string }[];
  dayInLife: { time: string; text: string }[];
  outcomes: { title: string; body: string }[];
  modules: { slug: ModuleSlug; why: string }[];
  faqIds: string[];
}

export const solutions: Solution[] = [
  {
    slug: 'medical-staff-offices',
    visual: 'lifecycle',
    points: ['Every file has one status and one owner per step', 'Reminders and expirations tracked for you', 'Attestations and training next to the credential file'],
    name: 'Medical staff offices',
    icon: 'clipboard',
    meta: {
      title: 'Medical Staff Office Software — Onboarding, Credentialing & Attestations',
      description:
        'HapiCare gives medical staff office teams one place to run provider onboarding, checklists, committee routing, policy attestations, training and medical directives.',
    },
    hero: {
      kicker: 'For medical staff offices',
      title: 'Less chasing. Clearer files. A calmer committee week.',
      intro:
        'Medical staff professionals coordinate dozens of people around every file. HapiCare gives the office one workspace for applications, tasks, attestations and training — so you spend less time finding status and more time moving files forward.',
    },
    pains: [
      { title: 'Status lives in your head', body: 'When the tracker is a spreadsheet and the evidence is in email, only the person who owns the file knows where it stands.' },
      { title: 'Reminders are manual', body: 'Missing documents, outstanding reviews and expiring licenses all depend on someone remembering to follow up.' },
      { title: 'Approval isn’t the finish line', body: 'Policies, directives and orientation are tracked somewhere else, so “ready to practice” is hard to confirm.' },
    ],
    dayInLife: [
      { time: 'Morning', text: 'Open the dashboard: three files waiting on documents, two with the department chair, one ready for committee.' },
      { time: 'Midday', text: 'A new locum application starts from its template; the checklist and tasks are created automatically.' },
      { time: 'Afternoon', text: 'Prepare the credentials committee packet from files marked complete, without rebuilding a spreadsheet.' },
      { time: 'Ongoing', text: 'Newly approved providers receive their policy attestations and orientation courses from the same record.' },
    ],
    outcomes: [
      { title: 'One status for every file', body: 'Everyone involved sees the same checklist and owner for each step.' },
      { title: 'Follow-ups that happen on schedule', body: 'Reminders and expirations are tracked by the system rather than by memory.' },
      { title: 'A complete picture after approval', body: 'Attestations and training sit next to the credential file.' },
    ],
    modules: [
      { slug: 'capsmart', why: 'Applications, checklists, task routing and dashboards.' },
      { slug: 'policy-compliance', why: 'Policy distribution and attestations for medical staff.' },
      { slug: 'edusmart', why: 'Orientation, required training and CME records.' },
      { slug: 'mdmanager', why: 'Directive assignment and attestation tracking.' },
    ],
    faqIds: ['onboarding-support', 'documents', 'psv-sources', 'audit-trail', 'mso-meaning'],
  },
  {
    slug: 'hospitals-health-systems',
    visual: 'dashboard',
    points: ['Onboarding pipeline by department and stage', 'Policy acknowledgement progress after every change', 'One place to pull status before a survey'],
    name: 'Hospitals & health systems',
    icon: 'building',
    meta: {
      title: 'Medical Staff Operations Software for Hospitals & Health Systems',
      description:
        'For hospital and health-system leaders: how HapiCare connects credentialing workflow, policy governance, staff education and medical directives across departments and facilities.',
    },
    hero: {
      kicker: 'For hospitals & health systems',
      title: 'Visibility across the medical staff, from one platform.',
      intro:
        'Leaders need to know that providers are appointed on time, that policies and directives are acknowledged, and that training is complete — without asking each department for a report. HapiCare connects those workflows so the picture is current.',
    },
    pains: [
      { title: 'Onboarding delays affect access', body: 'Files waiting on hand-offs can delay a provider’s start date and the services that depend on them.' },
      { title: 'Tool sprawl', body: 'Separate systems for credentialing, policies, learning and directives each need contracts, upkeep and reconciliation.' },
      { title: 'Audit preparation is a project', body: 'Proving who acknowledged what often means assembling evidence from several places.' },
    ],
    dayInLife: [
      { time: 'Weekly', text: 'Review onboarding pipeline by department and stage.' },
      { time: 'Policy change', text: 'See acknowledgement progress by department after a policy update.' },
      { time: 'Before survey', text: 'Pull current status for credential files, attestations and training from one place.' },
      { time: 'Planning', text: 'Use workload and turnaround reporting to plan staffing for the medical staff office.' },
    ],
    outcomes: [
      { title: 'Fewer systems to maintain', body: 'Four connected modules instead of separate point tools.' },
      { title: 'Current, shared reporting', body: 'Dashboards across onboarding, policies, education and directives.' },
      { title: 'Consistent process', body: 'Configurable workflows applied the same way across departments.' },
    ],
    modules: [
      { slug: 'capsmart', why: 'Pipeline visibility for appointments across departments.' },
      { slug: 'policy-compliance', why: 'Policy governance with acknowledgement tracking.' },
      { slug: 'edusmart', why: 'Organization-wide medical staff education records.' },
      { slug: 'mdmanager', why: 'A defensible record of directive attestations.' },
    ],
    faqIds: ['what-is-hapicare', 'networks', 'integrations-available', 'implementation', 'security'],
  },
  {
    slug: 'provider-management-organizations',
    visual: 'roster',
    points: ['One roster across every facility you serve', 'Documents collected once, reused per facility', 'Expiring credentials flagged before they lapse'],
    name: 'Provider management organizations',
    icon: 'users',
    meta: {
      title: 'Provider Management Organizations — Credentialing Across Facilities',
      description:
        'For organizations that manage providers across several facilities: one provider roster, a shared document vault, facility-specific checklists and expiration tracking in HapiCare.',
    },
    hero: {
      kicker: 'For provider management organizations',
      title: 'One roster. Every facility. Nothing expiring unnoticed.',
      intro:
        'When you place and manage providers across several hospitals or sites, each facility has its own requirements. HapiCare keeps one record per provider and tracks what each facility needs.',
    },
    pains: [
      { title: 'The same documents, again', body: 'Each facility asks for the same licenses and certificates in its own format.' },
      { title: 'Status scattered by site', body: 'Knowing who is cleared where means checking several trackers.' },
      { title: 'Renewals across a roster', body: 'One lapsed credential can take a provider off the schedule at every site.' },
    ],
    dayInLife: [
      { time: 'Morning', text: 'Roster view: two credentials expiring in 60 days, one provider in progress at Riverside.' },
      { time: 'New placement', text: 'Start a facility checklist from the provider’s existing vault documents.' },
      { time: 'Per facility', text: 'Assign that site’s policies, directives and orientation from the same record.' },
      { time: 'Ongoing', text: 'Renewal reminders go out before anything lapses, across every facility.' },
    ],
    outcomes: [
      { title: 'One record per provider', body: 'Documents and status kept once, shared across placements.' },
      { title: 'Facility-ready checklists', body: 'Each site’s requirements tracked separately on the same record.' },
      { title: 'Roster-wide renewals', body: 'Expirations surface across the whole roster, not site by site.' },
    ],
    modules: [
      { slug: 'capsmart', why: 'Roster, per-facility checklists and expirations.' },
      { slug: 'policy-compliance', why: 'Each facility’s policies, attested by the right people.' },
      { slug: 'edusmart', why: 'Site orientation and CME records per provider.' },
      { slug: 'mdmanager', why: 'Facility directives assigned and attested.' },
    ],
    faqIds: ['networks', 'documents', 'payer-enrollment', 'integrations-available', 'cost'],
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);