// Site-wide settings and the list of course domains.
export const SITE = {
  name: 'CISSP Master',
  url: 'https://cisspmaster.com',
  // Keep true until the site is ready to launch. Flips robots meta and robots.txt.
  noindex: true,
  updated: '2026-12-11',
  updatedLabel: 'December 2026',
};

// Domain names and weights from the ISC2 CISSP exam outline effective April 15, 2024.
// Verify against isc2.org before launch.
export const DOMAINS = [
  { n: 1, weight: 16, slug: 'domain-1-security-and-risk-management', name: 'Security and Risk Management', short: 'Security & Risk Management', ready: true },
  { n: 2, weight: 10, slug: 'domain-2-asset-security', name: 'Asset Security', short: 'Asset Security', ready: false },
  { n: 3, weight: 13, slug: 'domain-3-security-architecture-and-engineering', name: 'Security Architecture and Engineering', short: 'Architecture & Engineering', ready: false },
  { n: 4, weight: 13, slug: 'domain-4-communication-and-network-security', name: 'Communication and Network Security', short: 'Network Security', ready: false },
  { n: 5, weight: 13, slug: 'domain-5-identity-and-access-management', name: 'Identity and Access Management (IAM)', short: 'Identity & Access', ready: false },
  { n: 6, weight: 12, slug: 'domain-6-security-assessment-and-testing', name: 'Security Assessment and Testing', short: 'Assessment & Testing', ready: false },
  { n: 7, weight: 13, slug: 'domain-7-security-operations', name: 'Security Operations', short: 'Security Operations', ready: false },
  { n: 8, weight: 10, slug: 'domain-8-software-development-security', name: 'Software Development Security', short: 'Software Dev Security', ready: false },
];

// Training providers a visitor can choose to share their details with on the request form.
export const VENDORS = [
  { id: 'training-camp', name: 'Training Camp', url: 'https://trainingcamp.com/' },
  { id: 'career-camps', name: 'Career Camps', url: 'https://careercamps.com/' },
  { id: 'examnav', name: 'ExamNav', url: 'https://examnav.com/' },
  { id: 'intrinsec', name: 'Intrinsec Security', url: 'https://intrinsecsecurity.com/' },
];

// Supporting guides (src/articles/<slug>.mjs). Shown on the home page and in the footer.
export const GUIDES = [
  { slug: 'cissp-study-plan', title: 'CISSP study plan', blurb: 'A 12 week plan, plus an 8 week version for experienced people.' },
  { slug: 'cissp-exam-cost-and-requirements', title: 'CISSP exam cost and requirements', blurb: 'The exam fee, experience rules, endorsement and what it costs to keep.' },
  { slug: 'cissp-masterclass-vs-bootcamp', title: 'CISSP masterclass vs bootcamp', blurb: 'Self paced, live online or in person. Which one fits how you learn.' },
  { slug: 'is-a-cissp-masterclass-worth-it', title: 'Is a CISSP masterclass worth it?', blurb: 'What a good one covers, red flags, and free versus paid.' },
];
