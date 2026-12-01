/**
 * Resource articles. Content is plain data so non-developers can edit it.
 * Inline links use markdown style: [label](/path).
 *
 * `review` is internal metadata (never rendered). All starter articles are drafts that need
 * a subject-matter review before publication. No author or publish date is shown until one
 * is approved — add `published` (ISO date) and `author` when that happens.
 */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'callout'; title: string; text: string }
  | { t: 'compare'; left: { title: string; items: string[] }; right: { title: string; items: string[] } };

export interface Article {
  slug: string;
  title: string;
  category: 'Fundamentals' | 'Workflow' | 'Buying guide' | 'Screening';
  summary: string;
  readMinutes: number;
  review: 'needs-sme-review' | 'approved';
  published?: string;
  author?: string;
  keyTakeaways: string[];
  body: Block[];
  related: string[];
}

export const articles: Article[] = [
  {
    slug: 'credentialing-vs-privileging',
    title: 'Credentialing vs. privileging: what is the difference?',
    category: 'Fundamentals',
    summary:
      'Two connected processes that are easy to blur together. Credentialing asks whether a provider is qualified; privileging asks what they may do here.',
    readMinutes: 6,
    review: 'needs-sme-review',
    keyTakeaways: [
      'Credentialing verifies qualifications; privileging authorizes specific clinical services at a specific facility.',
      'Privileging decisions are made by the organization’s medical staff and governing body, not by software.',
      'Both depend on accurate, current records — which is where workflow software helps.',
    ],
    body: [
      { t: 'p', text: 'In a hospital, “credentialing and privileging” are often said in one breath. They are closely linked, but they answer different questions, involve different decision-makers and produce different records. Getting the distinction right helps when designing workflows, preparing for surveys and evaluating software.' },
      { t: 'h2', text: 'What credentialing is' },
      { t: 'p', text: 'Credentialing is the process of collecting and verifying evidence that a provider is qualified. It typically covers licensure, education and training, board certification, controlled-substance registration, professional work history, malpractice history and checks against sanctions and exclusions sources.' },
      { t: 'p', text: 'Many of these items are confirmed through primary source verification (PSV): checking the credential with the organization that issued it — a state licensing board, a certifying board, a training program — rather than relying on a copy supplied by the applicant.' },
      { t: 'h2', text: 'What privileging is' },
      { t: 'p', text: 'Privileging is the decision about which specific clinical services a provider may perform at a particular facility. A cardiologist may be credentialed by a hospital and still need separate privileges for, say, diagnostic catheterization — each supported by evidence of training and current competence.' },
      { t: 'p', text: 'Privileges are usually requested by the provider against a list of procedures, reviewed by the department chair, recommended by the credentials committee and medical executive committee, and granted by the governing body. Organizations also monitor ongoing performance and evaluate newly granted privileges, often called OPPE and FPPE.' },
      { t: 'compare', left: { title: 'Credentialing', items: ['Asks: is this person qualified?', 'Evidence: licenses, education, training, certifications, history', 'Often relies on primary source verification', 'Repeated at reappointment'] }, right: { title: 'Privileging', items: ['Asks: what may this person do here?', 'Evidence: training and current competence for specific services', 'Reviewed by department, committee and governing body', 'Specific to a facility and renewed periodically'] } },
      { t: 'h2', text: 'A simple example' },
      { t: 'p', text: 'Imagine a fictional community hospital appointing a new general surgeon. The medical staff office collects the application, verifies the surgeon’s license, training and board certification, and checks sanctions sources — that is credentialing. The surgeon also requests privileges for a set of procedures. The chief of surgery reviews the request against training and case logs, the credentials committee recommends, and the board approves a defined list — that is privileging. Six months later, a focused review of the newly granted privileges confirms performance.' },
      { t: 'h2', text: 'Where workflow software helps' },
      { t: 'p', text: 'Software does not make credentialing or privileging decisions. It can make the work around those decisions clearer: collecting documents in one place, tracking which verifications are complete, routing files to the right reviewer, and keeping a record of who decided what and when.' },
      { t: 'p', text: 'In HapiCare, [CAPSmart](/platform/capsmart) organizes applications, checklists and task routing between the medical staff office, departments and committees, so a file’s status is visible to everyone who needs it.' },
      { t: 'callout', title: 'A note on standards', text: 'Accreditation bodies, state rules and your own medical staff bylaws define the specific requirements for credentialing and privileging. This article is a general explanation, not legal or accreditation guidance.' },
    ],
    related: ['medical-staff-office-workflow', 'credentialing-vs-payer-enrollment'],
  },
  {
    slug: 'medical-staff-office-workflow',
    title: 'The medical staff office workflow: from application to ongoing oversight',
    category: 'Workflow',
    summary:
      'A stage-by-stage look at how a provider moves through the medical staff office, and where hand-offs tend to slow things down.',
    readMinutes: 7,
    review: 'needs-sme-review',
    keyTakeaways: [
      'Most delays come from hand-offs between people, not from any single task.',
      'Every stage needs an owner, a definition of done and a visible status.',
      'Credentialing does not end at approval — policies, education and expirations continue.',
    ],
    body: [
      { t: 'p', text: 'Every hospital runs its medical staff office a little differently, shaped by bylaws, accreditation requirements, size and history. The broad stages, though, are similar. Here is a general view of the lifecycle and the questions worth asking at each stage.' },
      { t: 'h2', text: '1. Application intake' },
      { t: 'p', text: 'A provider requests appointment, often through a pre-application followed by a full application. The office needs to know which application type applies — new appointment, locum tenens, reappointment — because each can carry different requirements.' },
      { t: 'ul', items: ['Is there one place where applications start?', 'Does each application type have a defined checklist?', 'Can the applicant see what is still missing?'] },
      { t: 'h2', text: '2. Collection and verification' },
      { t: 'p', text: 'The office gathers documents and verifies credentials, frequently with primary sources. This stage is where files wait the longest, usually for a missing document or an outside response.' },
      { t: 'ul', items: ['Is verification status recorded against each item, with evidence?', 'Are follow-ups scheduled rather than remembered?', 'Can the team see which files are blocked and why?'] },
      { t: 'h2', text: '3. Review and privileging decisions' },
      { t: 'p', text: 'A complete file moves to the department chair, then to the credentials committee, the medical executive committee and the governing body. Privilege requests are reviewed alongside it.' },
      { t: 'ul', items: ['Does each reviewer get a clear task with a due date?', 'Are committee decisions recorded against the file?', 'Can leaders see the pipeline before each meeting?'] },
      { t: 'h2', text: '4. Policies, directives and education' },
      { t: 'p', text: 'Approval is not the end. New providers usually need to acknowledge policies, attest to applicable medical directives and complete orientation or required training. These steps are often tracked in separate systems, which is where gaps appear.' },
      { t: 'p', text: 'HapiCare connects these steps to the same provider context through [P&P Manager](/platform/policy-compliance), [MDManager](/platform/mdmanager) and [EduSmart](/platform/edusmart).' },
      { t: 'h2', text: '5. Ongoing oversight and reappointment' },
      { t: 'p', text: 'Licenses and certifications expire, sanctions lists change, and reappointment comes around on a fixed cycle. Ongoing oversight means tracking expirations, rechecking sources as required, monitoring performance and preparing the reappointment file well before it is due.' },
      { t: 'callout', title: 'What automation can and cannot do', text: 'Automation is most useful for reminders, checklists, routing and record-keeping. Judgement about qualifications and privileges stays with your medical staff leaders.' },
    ],
    related: ['credentialing-vs-privileging', 'connected-records'],
  },
  {
    slug: 'credentialing-vs-payer-enrollment',
    title: 'Provider credentialing vs. payer enrollment: why they are different',
    category: 'Fundamentals',
    summary:
      'Being credentialed by a hospital does not mean a provider is enrolled with health plans. Here is how the two processes differ.',
    readMinutes: 6,
    review: 'needs-sme-review',
    keyTakeaways: [
      'Hospital credentialing qualifies a provider to practice at a facility; payer enrollment qualifies them to bill a plan.',
      'Each payer has its own application and timeline, even when data is shared through CAQH.',
      'When evaluating software, confirm exactly which of these processes it supports.',
    ],
    body: [
      { t: 'p', text: 'Hospital credentialing and payer enrollment draw on much of the same information — licenses, education, work history, malpractice coverage — so they are often confused. They serve different purposes and are run by different parties.' },
      { t: 'h2', text: 'Hospital credentialing' },
      { t: 'p', text: 'A hospital credentials a provider so its medical staff can decide whether to appoint them and which privileges to grant. The process is governed by the hospital’s bylaws and accreditation requirements, and the decision belongs to the hospital.' },
      { t: 'h2', text: 'Payer enrollment' },
      { t: 'p', text: 'Payer enrollment (sometimes called payer credentialing) is how a provider becomes a participating provider with a specific health plan or government program, so services can be billed and reimbursed. Each plan runs its own credentialing and contracting process and sets its own timelines.' },
      { t: 'p', text: 'A provider can be fully appointed at a hospital and still be waiting to be enrolled with several payers — which is why the two are tracked separately.' },
      { t: 'h2', text: 'Where CAQH fits' },
      { t: 'p', text: 'CAQH operates widely used infrastructure in the US for collecting provider data once and sharing it with participating health plans. Providers maintain and periodically re-attest their profile. That reduces repeated data entry, but it does not complete enrollment: each payer still reviews, decides and contracts on its own terms.' },
      { t: 'compare', left: { title: 'Hospital credentialing', items: ['Run by the hospital’s medical staff office', 'Leads to appointment and privileges', 'Governed by bylaws and accreditation', 'One decision per facility'] }, right: { title: 'Payer enrollment', items: ['Run with each health plan or program', 'Leads to network participation and billing', 'Governed by payer rules and contracts', 'One process per payer'] } },
      { t: 'h2', text: 'What to ask software vendors' },
      { t: 'ul', items: ['Does the product support hospital credentialing, payer enrollment, or both?', 'If enrollment is supported, which payers, and is the work done by software or by the vendor’s staff?', 'Is CAQH data read, written, or only tracked?', 'Where does enrollment status appear relative to the credential file?'] },
      { t: 'callout', title: 'How HapiCare helps', text: 'CAPSmart provides integration with entities registered with CAQH, so provider data flows into onboarding and supports payer enrollment for credentialed providers, without downloading profiles and re-keying them. Ask the team about the payers that matter to you.' },
    ],
    related: ['credentialing-vs-privileging', 'evaluate-credentialing-software'],
  },
  {
    slug: 'evaluate-credentialing-software',
    title: 'How to evaluate medical staff credentialing software',
    category: 'Buying guide',
    summary:
      'A neutral checklist of the areas to cover — and the questions to ask every vendor — when choosing software for the medical staff office.',
    readMinutes: 8,
    review: 'needs-sme-review',
    keyTakeaways: [
      'Start from your workflow and bylaws, not from a feature list.',
      'Ask every vendor the same questions and request a demo on your own scenarios.',
      'Separate what is software, what is a service and what is on a roadmap.',
    ],
    body: [
      { t: 'p', text: 'Credentialing software is a long-term decision: it holds sensitive provider records and shapes daily work in the medical staff office. A structured evaluation helps compare vendors fairly. The areas below apply to any vendor, including HapiCare.' },
      { t: 'h2', text: 'Workflow coverage' },
      { t: 'p', text: 'Map the stages you need: application intake, verification, department and committee review, privileging, reappointment, ongoing monitoring — and adjacent work such as policy attestations, training and medical directives. Ask the vendor to show each stage with your application types.' },
      { t: 'h2', text: 'Verification' },
      { t: 'ul', items: ['Which primary sources are automated, and which are manual?', 'How is evidence captured and stored for surveyors?', 'How are verifications refreshed for expiring items?'] },
      { t: 'h2', text: 'Governance and decisions' },
      { t: 'p', text: 'Your bylaws define who reviews and approves. The software should model those roles and record decisions clearly, without forcing a different process on your committees.' },
      { t: 'h2', text: 'Integrations' },
      { t: 'p', text: 'List the systems that need to exchange data: HR, EHR, learning, screening, scheduling, payer enrollment. For each, ask whether the integration is live today, how data moves, and who maintains it. Distinguish integrations from service partnerships and roadmap items.' },
      { t: 'h2', text: 'Reporting and audit readiness' },
      { t: 'p', text: 'Ask to see the reports you would pull before a committee meeting and before a survey. Check how history is kept for changes and decisions.' },
      { t: 'h2', text: 'Usability' },
      { t: 'p', text: 'Coordinators will use the system all day; applicants and reviewers occasionally. Watch how many steps common tasks take, and whether status is clear at a glance.' },
      { t: 'h2', text: 'Implementation, security and support' },
      { t: 'ul', items: ['Who configures the system and migrates existing records?', 'What security documentation is available, and what does it cover?', 'What support is included, and through which channels?'] },
      { t: 'h2', text: 'Questions to ask every vendor' },
      { t: 'ol', items: ['Show us an initial appointment for one of our application types, end to end.', 'Which parts of this demo are available today, and which are planned?', 'What is done by your software, and what by your staff?', 'How would we report on outstanding items before a committee meeting?', 'What would we need to provide during implementation?'] },
      { t: 'p', text: 'Our [FAQs](/resources/faqs) answer the scope questions buyers ask most often, including integrations and pricing.' },
    ],
    related: ['credentialing-vs-payer-enrollment', 'medical-staff-office-workflow'],
  },
  {
    slug: 'connected-records',
    title: 'Keeping provider credentials, policies and education records connected',
    category: 'Workflow',
    summary:
      'Credential files, policy acknowledgements and training records often live in different systems. Here is why that matters and how to close the gaps.',
    readMinutes: 5,
    review: 'needs-sme-review',
    keyTakeaways: [
      'Separate systems mean someone reconciles records by hand before audits and reappointment.',
      'Connecting records starts with agreeing what “complete” means for each role.',
      'A shared provider context makes outstanding items visible earlier.',
    ],
    body: [
      { t: 'p', text: 'Ask a medical staff office whether a provider is ready to practice, and the answer may depend on three or four systems: the credential file, the policy library, the learning platform and a folder of signed directives. Each may be accurate on its own. Together they rarely agree without manual work.' },
      { t: 'h2', text: 'Where fragmentation shows up' },
      { t: 'ul', items: ['Policy updates are acknowledged by email or paper, so proof is hard to compile.', 'Orientation and required training are tracked in a learning system with no link to the medical staff record.', 'Directive sign-offs live in binders or shared drives.', 'Reappointment preparation starts with a reconciliation exercise.'] },
      { t: 'h2', text: 'Start with a definition of complete' },
      { t: 'p', text: 'For each role — a new hospitalist, a locum, an advanced practice provider — list what must be true before they practice and what must stay true afterwards: credentials verified, privileges granted, policies acknowledged, directives attested, training completed. That definition becomes the checklist.' },
      { t: 'h2', text: 'Connect the work to the person' },
      { t: 'p', text: 'When each obligation is tracked against the same provider, outstanding items surface on their own instead of during an audit. In HapiCare, [CAPSmart](/platform/capsmart), [P&P Manager](/platform/policy-compliance), [EduSmart](/platform/edusmart) and [MDManager](/platform/mdmanager) work from that shared context.' },
      { t: 'h2', text: 'Keep it maintainable' },
      { t: 'p', text: 'Fewer handoffs between systems means fewer places for data to drift. Whatever tools you use, assign an owner to each obligation and review the definition of complete when policies or bylaws change.' },
    ],
    related: ['medical-staff-office-workflow', 'evaluate-credentialing-software'],
  },
  {
    slug: 'sanctions-exclusions-screening-questions',
    title: 'What to ask about continuous sanctions and exclusions screening',
    category: 'Screening',
    summary:
      'Screening someone against an exclusion list is not the same as verifying their credentials. Questions to ask any screening provider or platform.',
    readMinutes: 6,
    review: 'needs-sme-review',
    keyTakeaways: [
      'Exclusion screening and credential verification answer different questions.',
      'Matching quality and human review matter as much as list coverage.',
      'Decide where screening evidence lives before you buy.',
    ],
    body: [
      { t: 'p', text: 'Healthcare organizations commonly check providers, staff and vendors against federal and state sanctions and exclusion sources — for example the HHS-OIG List of Excluded Individuals/Entities (LEIE) and the federal System for Award Management (SAM). Many also check on an ongoing basis rather than only at hire or appointment.' },
      { t: 'h2', text: 'Screening is not verification' },
      { t: 'p', text: 'Credential verification confirms that a license or certification is real and current. Exclusion screening checks whether a person or entity appears on a list of those barred from participating in certain programs. A provider can hold a valid license and still be excluded — or vice versa — so both checks are typically needed.' },
      { t: 'h2', text: 'Questions about coverage' },
      { t: 'ul', items: ['Which federal, state and other sources are included?', 'How soon after a source updates is it rechecked?', 'Are new and updated records screened immediately?'] },
      { t: 'h2', text: 'Questions about matching and review' },
      { t: 'ul', items: ['Which identifiers are used to match (name, date of birth, NPI, license number)?', 'How are potential matches presented, and how are false positives handled?', 'Who reviews a potential match, and how is the decision recorded?'] },
      { t: 'h2', text: 'Questions about evidence and ownership' },
      { t: 'ul', items: ['What evidence of each check is retained, and for how long?', 'Where do results appear — in the screening tool, the credential file, or both?', 'Who owns alert handling: the medical staff office, compliance, HR?'] },
      { t: 'callout', title: 'In a combined platform', text: 'If screening is provided through a partner service, ask which system owns each step — the check, the alert, the review and the audit trail. For HapiCare, confirm the current scope of sanctions and exclusions checks with the HapiCare team.' },
    ],
    related: ['credentialing-vs-privileging', 'evaluate-credentialing-software'],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
