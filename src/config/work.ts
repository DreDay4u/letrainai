/**
 * Work shown on /work and the homepage. State only what is true and public:
 * no results or client statements until the owner of that business supplies them.
 */
export const WORK = [
  {
    slug: 'phi-group',
    name: 'PHI Group',
    field: 'Plumbing contractor, DC, Maryland and Virginia',
    status: 'In progress',
    url: 'https://phigroupplumbing.com',
    summary: 'A website, and automation for the field technicians and the office.',
    scope: ['Website with quote requests and service guides', 'Workflows for field technicians', 'In-office workflows'],
    alt: 'PHI Group home page: plumbing for homes across DC, Maryland and Virginia.',
  },
  {
    slug: 'armstrong-tax',
    name: 'ArmStrong Tax & Consulting',
    field: 'Tax practice, Southlake, Texas',
    status: 'Built',
    url: 'https://armstrongtaxconsulting.com',
    summary: 'A website for an owner-led tax practice, built around booking a first call.',
    scope: ['Free 15-minute call booking', 'Pages in English and Spanish', 'Tax news and plain-English articles'],
    alt: 'ArmStrong Tax and Consulting home page with a button to book a free call.',
  },
  {
    slug: 'eulogywalker',
    name: 'EulogyWalker',
    field: 'Online product for families',
    status: 'In progress',
    url: 'https://eulogywalker.com',
    summary: 'A private space where family and friends share memories that become one eulogy.',
    scope: ['Invitations by link and access code', 'One guided question at a time, on any phone', 'Drafting, editing and export'],
    alt: 'EulogyWalker home page: one eulogy, made from everyone who loved them.',
  },
] as const;
