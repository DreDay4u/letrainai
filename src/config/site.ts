/** The few facts the whole site repeats. Change them here, not in pages. */
export const SITE = {
  name: 'LeTrain AI',
  email: 'hello@letrainai.com',
  location: 'Capitol Heights, MD',
  cta: { href: '/consultation', label: 'Request a consultation' },
} as const;

/** The three things the firm does. Offers live in src/content/services/. */
export const PRACTICES = [
  {
    name: 'Production',
    summary: 'The work your business puts out, produced the same way every time.',
    items: ['Websites and customer-facing systems', 'Documents, quotes and reports', 'Standard procedures your team can follow'],
  },
  {
    name: 'Automation',
    summary: 'The repetitive steps between your tools, taken off your people.',
    items: ['Workflows across the software you already use', 'Lead capture, replies and follow-up', 'Data entry and hand-offs'],
  },
  {
    name: 'Scale',
    summary: 'A plan for taking on more work without adding the same amount of overhead.',
    items: ['Review of how work moves today', 'A prioritized roadmap', 'Monthly numbers and adjustments'],
  },
] as const;

export const STEPS = [
  { title: 'Assess', text: 'We go through how work moves today and where time and revenue are lost.' },
  { title: 'Design', text: 'You get a written scope: what changes, what it costs and what it should do.' },
  { title: 'Build', text: 'We build on the tools you already have where we can. You approve before anything goes live.' },
  { title: 'Operate', text: 'We run it, check it and report the numbers each month.' },
] as const;
