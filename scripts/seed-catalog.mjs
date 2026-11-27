export const staff = {
  delivery: [
    ['Dimas Pratama', 'Head of Delivery'], ['Sarah Wilson', 'Delivery Program Manager'],
    ['Alicia Santos', 'Client Delivery Manager'], ['Rafi Nugroho', 'Implementation Manager'],
    ['Hannah Reid', 'Delivery Coordinator'], ['Farah Alatas', 'Process Analyst'],
    ['Victor Lau', 'Release Coordinator'], ['Beatriz Costa', 'Implementation Specialist'],
    ['Ethan Cole', 'Service Delivery Analyst'], ['Nadia Rahman', 'Client Operations Lead'],
  ],
  product: [
    ['Alex Morgan', 'Frontend Engineer'], ['James Miller', 'Backend Engineer'],
    ['Priya Menon', 'Product Manager'], ['Siti Wibowo', 'Mobile Engineer'],
    ['Daniel Kim', 'Platform Engineer'], ['Amelia Brooks', 'QA Engineer'],
    ['Arjun Mehta', 'Integration Engineer'], ['Noah Bennett', 'Site Reliability Engineer'],
    ['Putri Lestari', 'Accessibility Engineer'], ['Linh Tran', 'Software Engineer'],
  ],
  studio: [
    ['Olivia Chen', 'Brand Design Lead'], ['Maya Suryani', 'Product Designer'],
    ['Avery Hughes', 'Content Strategist'], ['Keiko Tanaka', 'UX Researcher'],
    ['Isabel Torres', 'Motion Designer'], ['Gabriel Silva', 'Campaign Producer'],
    ['Yusuf Mahendra', 'Creative Technologist'], ['Clara Voss', 'Design Operations Specialist'],
    ['Anya Petrova', 'Marketing Analyst'], ['Nina Hartono', 'Localization Specialist'],
  ],
  operations: [
    ['Chloe Martin', 'Support Operations Lead'], ['Bima Aditya', 'Regional Operations Manager'],
    ['Mei Zhang', 'Knowledge Base Editor'], ['Jamal Thompson', 'Support Enablement Specialist'],
    ['Rosa Martinez', 'Vendor Manager'], ['Hafiz Ismail', 'Service Desk Analyst'],
    ['Samira Haddad', 'Partner Success Manager'], ['Grace Osei', 'Workforce Planner'],
    ['Tom Sullivan', 'Customer Experience Analyst'], ['Aziz Firdaus', 'Marketplace Operations Lead'],
  ],
  finance: [
    ['Aisha Lim', 'Finance Operations Lead'], ['Nikhil Shah', 'Financial Systems Analyst'],
    ['Emily Foster', 'Revenue Operations Manager'], ['Chen Wei', 'Data Engineer'],
    ['Leo Park', 'Commercial Analyst'], ['Vania Kusuma', 'Accounts Payable Specialist'],
    ['Sofia Rossi', 'Financial Controller'], ['Adrian Tan', 'Reporting Analyst'],
    ['Intan Permata', 'Compliance Analyst'], ['Robin Fisher', 'Payroll Operations Specialist'],
  ],
};

export const portfolios = [
  {
    key: '01-studio', name: 'Atlas & Row Studio',
    description: 'Product launches, brand work and client delivery for the Atlas & Row studio.',
    teams: ['studio', 'product', 'delivery'],
    projects: [
      ['Website Redesign', 'Active', 'studio', 'Replace the agency site with faster case studies and a clearer path to contact sales.', 'Keep existing campaign URLs resolvable through launch week.', [
        'homepage navigation', 'case study index', 'project inquiry form', 'mobile image delivery', 'legacy redirects', 'keyboard navigation', 'partner landing pages', 'search metadata', 'contact conversion tracking',
      ]],
      ['Mobile App', 'Active', 'product', 'Prepare the next client portal release for teams that approve work from their phones.', 'Preserve signed-off approvals when the device reconnects.', [
        'offline draft recovery', 'approval history', 'push notification preferences', 'first-run onboarding', 'workspace switcher', 'deep links from email', 'session renewal', 'attachment preview', 'release checklist',
      ]],
      ['Brand Identity', 'Active', 'studio', 'Roll out the refreshed Atlas & Row identity across pitches, delivery materials and the public site.', 'Check contrast before issuing the new color tokens.', [
        'primary wordmark', 'slide master', 'invoice typography', 'email signature lockup', 'photo direction', 'motion guidelines', 'partner co-branding kit', 'brand portal index',
      ]],
      ['Q4 Marketing', 'Active', 'studio', 'Launch the year-end outreach program for design and implementation retainers.', 'Use the approved attribution model for partner leads.', [
        'newsletter audience segments', 'year-end benchmark article', 'partner webinar landing page', 'case study email sequence', 'search campaign exclusions', 'event follow-up copy', 'campaign source mapping', 'weekly lead digest',
      ]],
      ['Retail Partner Onboarding', 'Active', 'delivery', 'Move the next group of retail clients through contracting, training and managed launch.', 'The client needs named sign-off before opening a second store.', [
        'store readiness scorecard', 'merchant access matrix', 'training recordings', 'regional point-of-sale checklist', 'returns policy handoff', 'client sandbox walkthrough', 'week-one support rota', 'store opening pack',
      ]],
      ['Design System Adoption', 'On Hold', 'product', 'Migrate customer-facing screens to shared components with accessible defaults.', 'Resume the migration after billing and checkout share the same release window.', [
        'form validation patterns', 'spacing tokens', 'date picker states', 'focus-visible rules', 'table density guidance', 'status badge vocabulary', 'button loading states', 'component release notes',
      ]],
      ['Client Research Panel', 'Planning', 'studio', 'Recruit and retain a panel of client operators for quarterly product research.', 'Recruit at least one operator from a weekend-only shift.', [
        'participant screener', 'language coverage plan', 'interview consent form', 'incentive schedule', 'recruitment quotas', 'interview calendar', 'research repository taxonomy', 'panel renewal cadence',
      ]],
      ['Quarterly Delivery Review', 'Completed', 'delivery', 'Close the quarter with client sign-off, risk handovers and lessons for the next portfolio review.', 'Reconcile milestone changes against the signed statements of work.', [
        'milestone variance', 'client approvals ledger', 'scope change register', 'vendor handover notes', 'resourcing forecast', 'portfolio risk summary', 'retrospective actions', 'executive readout',
      ]],
      ['Interactive Pitch Pilot', 'Cancelled', 'studio', 'Evaluate replacing bespoke pitch decks with a self-guided sales experience.', 'Archive the approved concepts because interactive proposals were removed from the roadmap.', [
        'proposal navigation proof', 'sales discovery script', 'portfolio prototype', 'legal review of examples', 'buyer feedback session', 'mobile viewing audit', 'authoring workflow trial', 'cancellation decision memo',
      ]],
    ],
  },
  {
    key: '02-service', name: 'Service & Fulfillment',
    description: 'Customer support, marketplace operations and last-mile delivery across regional partners.',
    teams: ['operations', 'delivery', 'product'],
    projects: [
      ['Returns Triage', 'Active', 'operations', 'Reduce repeat contacts on store returns and damaged parcels.', 'Keep the exception lane available for high-value items awaiting inspection.', [
        'damage photo intake', 'duplicate return check', 'warehouse scan handoff', 'refund eligibility guide', 'manual review queue', 'return parcel tracking', 'restocking reason codes', 'refund status macros',
      ]],
      ['Peak Dispatch Readiness', 'Active', 'operations', 'Prepare local carriers and field support for seasonal volume across the metro network.', 'Reserve capacity for Saturday afternoon rather than spreading it evenly across the week.', [
        'surge route thresholds', 'carrier pickup schedule', 'driver coverage map', 'late departure alerts', 'parcel backlog recovery', 'cross-dock packing limits', 'dispatch incident channels', 'holiday cutoff messaging',
      ]],
      ['Support Inbox Routing', 'Active', 'product', 'Route urgent or specialist requests to staff who can resolve them on first contact.', 'Keep a manual override for requests with mixed order and billing issues.', [
        'language-aware routing', 'SLA breach alerts', 'duplicate ticket merge', 'priority escalation rule', 'fraud review queue', 'agent handoff notes', 'VIP assignment routing', 'after-hours coverage rules',
      ]],
      ['Vendor Scorecards', 'Active', 'operations', 'Establish a monthly review with contract owners for suppliers whose reliability affects delivery.', 'Use confirmed receipts as the denominator for late-delivery rates.', [
        'supplier response times', 'late delivery reasons', 'packing quality audit', 'monthly review agenda', 'warehouse acceptance rates', 'supplier escalation contacts', 'delivery dispute tracking', 'service-credit evidence',
      ]],
      ['Partner Enablement', 'Planning', 'delivery', 'Prepare implementation teams to train independent partners with different staffing models.', 'Include the compact training path for one-person stores.', [
        'partner onboarding guide', 'support ownership map', 'store access setup', 'manager walkthrough', 'partner certification quiz', 'test order walkthrough', 'launch office hours', 'partner feedback survey',
      ]],
      ['Field Returns Trial', 'On Hold', 'operations', 'Assess whether field drivers can collect returns without affecting outbound commitments.', 'Restart once the carrier can separate pickup and delivery capacity in its feed.', [
        'driver pickup scripts', 'return barcode proof', 'pickup permission rules', 'route exception playbook', 'parcel storage controls', 'collection success baseline', 'customer pickup window', 'field team safety briefing',
      ]],
      ['Knowledge Base Consolidation', 'Completed', 'operations', 'Bring field, partner and support guidance into one maintainable knowledge base.', 'Redirect retired articles used in live support macros.', [
        'article owner inventory', 'returns guidance migration', 'localization glossary', 'search synonym map', 'archived article redirects', 'article lifecycle checklist', 'internal access permissions', 'editor training pack',
      ]],
      ['Address Quality Recovery', 'Completed', 'product', 'Improve matching on addresses flagged by regional carriers and support agents.', 'Use the anonymized carrier sample to validate ambiguous district names.', [
        'postcode normalization', 'missing unit detection', 'geocoding comparison', 'delivery note validation', 'address correction notice', 'manual address review', 'district alias list', 'carrier acceptance report',
      ]],
      ['Overnight Dispatch Proposal', 'Cancelled', 'operations', 'Evaluate an overnight dispatch option before renewing the current carrier contract.', 'Close the trial after the commercial review found insufficient overnight demand.', [
        'overnight order profile', 'building access audit', 'driver availability', 'quiet-hours procedure', 'carrier cost comparison', 'customer delivery survey', 'incident ownership map', 'trial closeout note',
      ]],
    ],
  },
  {
    key: '03-commercial', name: 'Commercial & Finance',
    description: 'Revenue operations, reporting, payment reconciliation and financial controls for the group.',
    teams: ['finance', 'delivery', 'product'],
    projects: [
      ['Monthly Close Automation', 'Active', 'finance', 'Reduce spreadsheet handoffs during month-end close and preserve the evidence required for review.', 'Record differences in the suspense ledger before waving through an otherwise balanced batch.', [
        'close ownership matrix', 'bank file import', 'accrual journal review', 'refund settlement check', 'invoice cutoff controls', 'approval handoff', 'ledger variance dashboard', 'close evidence archive',
      ]],
      ['Channel Margin Reporting', 'Active', 'finance', 'Give commercial leads a consistent view of contribution across direct and partner channels.', 'Treat partner-funded discounts separately from company-funded promotions.', [
        'channel attribution model', 'returns cost allocation', 'shipping subsidy ledger', 'promo deduction mapping', 'partner fee reconciliation', 'regional margin breakdown', 'historical backfill', 'leadership report notes',
      ]],
      ['Subscription Billing Migration', 'Active', 'product', 'Move active subscriptions to the new billing service with account history intact.', 'Verify renewal dates and credits before activating migrated accounts.', [
        'invoice numbering', 'payment retry windows', 'credit memo transfer', 'renewal date alignment', 'seat count reconciliation', 'billing contact import', 'scheduled price changes', 'account migration rollback',
      ]],
      ['Vendor Payment Controls', 'Active', 'finance', 'Strengthen payment approvals for vendors without slowing routine settlements.', 'Require a second reviewer for bank detail changes.', [
        'vendor identity checks', 'bank detail change log', 'duplicate invoice scan', 'approval bands', 'payment batch evidence', 'urgent payment exception', 'statement matching', 'accounts payable training',
      ]],
      ['Annual Budget Inputs', 'Planning', 'finance', 'Collect the assumptions needed for next year’s staffing and supplier budget.', 'Keep exchange-rate assumptions consistent across local and group reporting.', [
        'department cost centers', 'currency assumptions', 'headcount scenario inputs', 'contract renewal calendar', 'supplier inflation estimate', 'software usage forecasts', 'regional payroll inputs', 'approval meeting materials',
      ]],
      ['Partner Commission Rebuild', 'On Hold', 'finance', 'Consolidate commission calculations as part of the partner finance renewal.', 'Resume when the partner council approves the treatment of retroactive tier changes.', [
        'commission tier rules', 'eligible order filters', 'partner dispute intake', 'rebate validation', 'historical commission backfill', 'adjustment approval trail', 'finance calendar alignment', 'partner statement template',
      ]],
      ['Tax Evidence Archive', 'Completed', 'finance', 'Organize tax-support files and confirm who owns outstanding clarification requests.', 'Preserve source references and the fiscal period on every evidence set.', [
        'tax receipt inventory', 'withholding certificates', 'invalid invoice correction', 'VAT evidence notes', 'regional filing schedule', 'archive access review', 'retention policy matrix', 'auditor request handoff',
      ]],
      ['Contract Renewal Register', 'Completed', 'delivery', 'Consolidate renewal dates, contract owners and review lead times for business-critical vendors.', 'Double-check auto-renewal deadlines with the contracts team.', [
        'contract owner mapping', 'renewal threshold alerts', 'commercial terms extraction', 'auto-renewal clause review', 'vendor contact updates', 'legal handover', 'renewal lead-time guidance', 'executive spend summary',
      ]],
      ['Prepaid Credits Experiment', 'Cancelled', 'finance', 'Evaluate selling prepaid credits to high-frequency clients before a commercial rollout.', 'Retain the research after revenue recognition requirements made the pilot impractical.', [
        'prepaid pricing model', 'credit expiry analysis', 'sales feedback interviews', 'invoice presentation', 'accounting treatment', 'unused balance forecast', 'customer credit disclosure', 'commercial decision record',
      ]],
    ],
  },
];
