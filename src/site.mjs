// Site-wide settings and the list of course domains.
export const SITE = {
  name: 'CISSP Master',
  url: 'https://cisspmaster.com',
  // Keep true until the site is ready to launch. Flips robots meta and robots.txt.
  noindex: false,
  updated: '2026-12-14',
  updatedLabel: 'December 2026',
};

// Domain names and weights from the ISC2 CISSP exam outline effective April 15, 2024
// (checked on isc2.org, December 2026). w2027 and name2027 are from the outline that
// takes effect April 15, 2027, as published by ISC2 on November 24, 2026.
export const OUTLINE = {
  current: 'April 15, 2024',
  next: 'April 15, 2027',
  lastDay: 'April 14, 2027',
  url: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline',
  news: 'https://www.isc2.org/insights/2026/11/cissp-exam-outline-update',
};

export const DOMAINS = [
  { n: 1, weight: 16, w2027: 13.6, name2027: 'Security Governance and Risk Management', slug: 'domain-1-security-and-risk-management', name: 'Security and Risk Management', short: 'Security & Risk Management', ready: true },
  { n: 2, weight: 10, w2027: 12, slug: 'domain-2-asset-security', name: 'Asset Security', short: 'Asset Security', ready: false },
  { n: 3, weight: 13, w2027: 12.8, slug: 'domain-3-security-architecture-and-engineering', name: 'Security Architecture and Engineering', short: 'Architecture & Engineering', ready: false },
  { n: 4, weight: 13, w2027: 12.8, slug: 'domain-4-communication-and-network-security', name: 'Communication and Network Security', short: 'Network Security', ready: false },
  { n: 5, weight: 13, w2027: 13.6, slug: 'domain-5-identity-and-access-management', name: 'Identity and Access Management (IAM)', short: 'Identity & Access', ready: false },
  { n: 6, weight: 12, w2027: 11.2, slug: 'domain-6-security-assessment-and-testing', name: 'Security Assessment and Testing', short: 'Assessment & Testing', ready: false },
  { n: 7, weight: 13, w2027: 12.8, slug: 'domain-7-security-operations', name: 'Security Operations', short: 'Security Operations', ready: false },
  { n: 8, weight: 10, w2027: 11.2, slug: 'domain-8-software-development-security', name: 'Software Development Security', short: 'Software Dev Security', ready: false },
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
  { slug: 'cissp-practice-questions', title: 'CISSP practice questions', blurb: '250 exam level questions with full explanations, plus a sample from every domain.' },
  { slug: 'how-to-think-like-a-manager-cissp', title: 'Think like a manager', blurb: 'How to read CISSP questions the way ISC2 writes them.' },
  { slug: 'how-hard-is-the-cissp-exam', title: 'How hard is the CISSP?', blurb: 'What makes it hard, how the adaptive exam works and how to know you’re ready.' },
  { slug: 'cissp-exam-cost-and-requirements', title: 'CISSP exam cost and requirements', blurb: 'The exam fee, experience rules, endorsement and what it costs to keep.' },
  { slug: 'cissp-2027-exam-outline-changes', title: 'CISSP 2027 outline changes', blurb: 'The new domain weights from April 15, 2027 and which outline to study.' },
  { slug: 'cissp-masterclass-vs-bootcamp', title: 'CISSP masterclass vs bootcamp', blurb: 'Self paced, live online or in person. Which one fits how you learn.' },
  { slug: 'is-a-cissp-masterclass-worth-it', title: 'Is a CISSP masterclass worth it?', blurb: 'What a good one covers, red flags, and free versus paid.' },
  { slug: 'cissp-glossary', title: 'CISSP glossary', blurb: 'Key CISSP terms and acronyms in plain language, linked to the lessons.' },
];

// Primary sources shown at the end of each domain's Key Concepts tab.
export const SOURCES = {
  1: [
    ['ISC2 Code of Ethics', 'https://www.isc2.org/ethics'],
    ['NIST Cybersecurity Framework', 'https://www.nist.gov/cyberframework'],
    ['NIST SP 800-37 Rev. 2, Risk Management Framework', 'https://csrc.nist.gov/pubs/sp/800/37/r2/final'],
    ['NIST SP 800-30 Rev. 1, Guide for Conducting Risk Assessments', 'https://csrc.nist.gov/pubs/sp/800/30/r1/final'],
    ['EU General Data Protection Regulation (official text)', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'],
  ],
  2: [
    ['NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization', 'https://csrc.nist.gov/pubs/sp/800/88/r2/final'],
    ['FIPS 199, Security Categorization', 'https://csrc.nist.gov/pubs/fips/199/final'],
    ['EU General Data Protection Regulation (official text)', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'],
  ],
  3: [
    ['FIPS 197, Advanced Encryption Standard', 'https://csrc.nist.gov/pubs/fips/197/final'],
    ['FIPS 203, ML-KEM post-quantum standard', 'https://csrc.nist.gov/pubs/fips/203/final'],
    ['NIST SP 800-207, Zero Trust Architecture', 'https://csrc.nist.gov/pubs/sp/800/207/final'],
    ['Common Criteria portal', 'https://www.commoncriteriaportal.org/'],
  ],
  4: [
    ['IANA service names and port numbers', 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml'],
    ['RFC 4301, Security Architecture for IP (IPsec)', 'https://www.rfc-editor.org/rfc/rfc4301'],
    ['RFC 8446, TLS 1.3', 'https://www.rfc-editor.org/rfc/rfc8446'],
    ['NIST SP 800-207, Zero Trust Architecture', 'https://csrc.nist.gov/pubs/sp/800/207/final'],
  ],
  5: [
    ['NIST SP 800-63-4, Digital Identity Guidelines', 'https://pages.nist.gov/800-63-4/'],
    ['RFC 6749, OAuth 2.0', 'https://www.rfc-editor.org/rfc/rfc6749'],
    ['OpenID Connect Core 1.0', 'https://openid.net/specs/openid-connect-core-1_0.html'],
    ['RFC 4120, Kerberos V5', 'https://www.rfc-editor.org/rfc/rfc4120'],
  ],
  6: [
    ['NIST SP 800-115, Technical Guide to Information Security Testing', 'https://csrc.nist.gov/pubs/sp/800/115/final'],
    ['FIRST Common Vulnerability Scoring System (CVSS)', 'https://www.first.org/cvss/'],
    ['CVE Program', 'https://www.cve.org/'],
  ],
  7: [
    ['NIST SP 800-61 Rev. 3, Incident Response', 'https://csrc.nist.gov/pubs/sp/800/61/r3/final'],
    ['NIST SP 800-34 Rev. 1, Contingency Planning Guide', 'https://csrc.nist.gov/pubs/sp/800/34/r1/final'],
    ['NIST SP 800-86, Integrating Forensic Techniques into Incident Response', 'https://csrc.nist.gov/pubs/sp/800/86/final'],
  ],
  8: [
    ['OWASP Top 10', 'https://owasp.org/www-project-top-ten/'],
    ['OWASP Application Security Verification Standard', 'https://owasp.org/www-project-application-security-verification-standard/'],
    ['OWASP SAMM', 'https://owaspsamm.org/'],
    ['NIST SP 800-218, Secure Software Development Framework', 'https://csrc.nist.gov/pubs/sp/800/218/final'],
    ['CISA software bill of materials (SBOM)', 'https://www.cisa.gov/sbom'],
  ],
};
