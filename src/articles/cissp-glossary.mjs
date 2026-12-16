// Supporting article. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
// Every definition below follows the matching domain lesson in src/content/domain-N.mjs.
const SLUGS = {
  1: 'domain-1-security-and-risk-management',
  2: 'domain-2-asset-security',
  3: 'domain-3-security-architecture-and-engineering',
  4: 'domain-4-communication-and-network-security',
  5: 'domain-5-identity-and-access-management',
  6: 'domain-6-security-assessment-and-testing',
  7: 'domain-7-security-operations',
  8: 'domain-8-software-development-security',
};
const D = (n) => `<a href="/${SLUGS[n]}/">Domain ${n}</a>`;

export default {
  slug: 'cissp-glossary',
  metaTitle: 'CISSP Glossary: Key Terms and Acronyms in Plain English',
  description: 'A free CISSP glossary of 180 key terms and acronyms, from ALE, BIA and RPO to Kerberos, SAML and zero trust, each in plain language and linked to its domain.',
  h1: 'CISSP glossary: key terms in plain language',
  pill: 'Glossary',
  lead: `<p class="lead">This CISSP glossary defines 180 of the terms and acronyms that come up most on the Certified Information Systems Security Professional (CISSP) exam, from ALE and BIA to Kerberos, SAML and zero trust. Each one gets a short, plain definition and a link to the free CISSP masterclass lesson that teaches it.</p>`,
  body: `
<p>The definitions follow the way this CISSP masterclass teaches each idea, so you can look a term up here and find the same meaning in the lesson. ISC2 decides what the exam covers, and the current outline lives on the <a href="https://www.isc2.org/certifications/cissp" target="_blank" rel="noopener">ISC2 CISSP certification page</a>. For official US government wording on many of the same terms, NIST keeps a searchable <a href="https://csrc.nist.gov/glossary" target="_blank" rel="noopener">glossary of security terms</a>.</p>
<p>Don’t try to memorize this list cold. The exam rarely asks for a bare definition. It describes a situation and expects you to spot the concept, like a rule that stops people reading above their clearance (Bell-LaPadula) or a backup that leaves the archive bit set (differential). Terms are sorted by their full names, with the acronym in parentheses, and each one links to the domain where it’s taught.</p>

<nav class="toc" aria-label="Glossary letters"><p class="toc-title">Jump to a letter</p><ul class="toc-letters">
<li><a href="#a">A</a></li><li><a href="#b">B</a></li><li><a href="#c">C</a></li><li><a href="#d">D</a></li><li><a href="#e">E</a></li><li><a href="#f">F</a></li><li><a href="#g">G</a></li><li><a href="#h">H</a></li><li><a href="#i">I</a></li><li><a href="#j">J</a></li><li><a href="#k">K</a></li><li><a href="#l">L</a></li><li><a href="#m">M</a></li><li><a href="#n">N</a></li><li><a href="#o">O</a></li><li><a href="#p">P</a></li><li><a href="#q">Q</a></li><li><a href="#r">R</a></li><li><a href="#s">S</a></li><li><a href="#t">T</a></li><li><a href="#u">U</a></li><li><a href="#v">V</a></li><li><a href="#w">W</a></li><li><a href="#x">X</a></li><li><a href="#z">Z</a></li>
</ul></nav>

<h2 id="a">A</h2>
<dl class="glossary">
<dt id="access-review">Access review</dt><dd>A recurring check, also called recertification, where a manager or data owner confirms each person’s access is still needed. It’s the lasting fix for privilege creep. ${D(5)}</dd>
<dt id="accreditation">Accreditation</dt><dd>The formal decision by a senior management official to accept a system’s remaining risk and let it operate. NIST now calls it authorization. ${D(8)}</dd>
<dt id="acid">ACID</dt><dd>The four properties of a reliable database transaction: atomicity, consistency, isolation and durability. ${D(8)}</dd>
<dt id="aes">Advanced Encryption Standard (AES)</dt><dd>The symmetric block cipher behind most bulk encryption, with a 128-bit block and 128, 192 or 256-bit keys. ${D(3)}</dd>
<dt id="aggregation">Aggregation</dt><dd>Combining many pieces of low-sensitivity data until the collection is more sensitive than any single item. ${D(8)}</dd>
<dt id="ale">Annualized loss expectancy (ALE)</dt><dd>The expected yearly loss from one risk, calculated as SLE × ARO. An SLE of $50,000 with an ARO of 0.1 gives $5,000. ${D(1)}</dd>
<dt id="aro">Annualized rate of occurrence (ARO)</dt><dd>How many times a year a threat is expected to happen. Once every 20 years is an ARO of 0.05, not 20. ${D(1)}</dd>
<dt id="anonymization">Anonymization</dt><dd>Removing identifying information so nobody can reasonably re-identify the person. Properly anonymized data falls outside GDPR, unlike pseudonymized data. ${D(2)}</dd>
<dt id="asymmetric-encryption">Asymmetric encryption</dt><dd>Encryption with a related public and private key pair. It solves key distribution and enables signatures but is far slower than symmetric encryption. ${D(3)}</dd>
<dt id="abac">Attribute-based access control (ABAC)</dt><dd>Access decided by attributes of the subject, object, action and environment, such as department, device and time. It’s the most granular model. ${D(5)}</dd>
<dt id="ah">Authentication Header (AH)</dt><dd>The IPsec protocol (IP protocol 51) that gives integrity and authentication but no encryption. It breaks across NAT. ${D(4)}</dd>
<dt id="aaa">Authentication, authorization and accounting (AAA)</dt><dd>Proving an identity, deciding what it may do and recording what it actually did. Accountability needs unique accounts, not shared ones. ${D(5)}</dd>
</dl>

<h2 id="b">B</h2>
<dl class="glossary">
<dt id="baseline">Baseline</dt><dd>A mandatory minimum security configuration for a type of system, such as a hardened server build image. Public sources like the CIS Benchmarks and STIGs are common starting points. ${D(1)}</dd>
<dt id="bell-lapadula">Bell-LaPadula model</dt><dd>A confidentiality model with no read up (simple security property) and no write down (star property). ${D(3)}</dd>
<dt id="best-evidence-rule">Best evidence rule</dt><dd>The rule that an original document is preferred over a copy. A copy needs a good reason and proof it’s accurate. ${D(7)}</dd>
<dt id="biba">Biba model</dt><dd>An integrity model that reverses Bell-LaPadula, with no read down and no write up. ${D(3)}</dd>
<dt id="black-box-testing">Black box, gray box and white box testing</dt><dd>Test types named for how much testers know at the start: zero, partial or full knowledge. White box finds the most flaws per dollar. ${D(6)}</dd>
<dt id="brewer-nash">Brewer-Nash model (Chinese Wall)</dt><dd>A conflict of interest model. Once you open one client’s data, competitors’ data in the same conflict class is blocked. ${D(3)}</dd>
<dt id="buffer-overflow">Buffer overflow</dt><dd>Data written past the end of a memory buffer overwrites nearby memory and can let an attacker run code. Bounds checking is the primary fix. ${D(8)}</dd>
<dt id="bcp">Business continuity planning (BCP)</dt><dd>Planning to keep critical business functions running during and after a disruption. It starts with senior management support, then the team, then the BIA. ${D(1)}</dd>
<dt id="bia">Business impact analysis (BIA)</dt><dd>The analysis that ranks business processes by how critical they are and sets the MTD, RTO and RPO for each. ${D(1)}</dd>
</dl>

<h2 id="c">C</h2>
<dl class="glossary">
<dt id="cmm">Capability Maturity Model (CMM)</dt><dd>A five level model of software process maturity: initial, repeatable, defined, managed and optimizing. ${D(8)}</dd>
<dt id="ca">Certificate authority (CA)</dt><dd>The trusted party that signs X.509 certificates, usually through intermediate CAs below an offline root. ${D(3)}</dd>
<dt id="certification">Certification</dt><dd>The technical evaluation of a system’s security controls against requirements. It produces the evidence that accreditation relies on. ${D(8)}</dd>
<dt id="chain-of-custody">Chain of custody</dt><dd>The record of who collected each piece of evidence, when, how it was stored and every transfer after that. ${D(7)}</dd>
<dt id="change-management">Change management</dt><dd>Requesting, reviewing, approving, testing, implementing and documenting every change, often through a change advisory board. A patch is still a change. ${D(7)}</dd>
<dt id="cia-triad">CIA triad</dt><dd>Confidentiality, integrity and availability, the three core goals of security. Keep data secret, unaltered and there when authorized users need it. ${D(1)}</dd>
<dt id="clark-wilson">Clark-Wilson model</dt><dd>An integrity model where users reach data only through approved programs, enforcing well-formed transactions and separation of duties. ${D(3)}</dd>
<dt id="clearing">Clearing</dt><dd>The NIST SP 800-88 category that stops recovery with ordinary tools, usually by overwriting. The media stays reusable. ${D(2)}</dd>
<dt id="casb">Cloud access security broker (CASB)</dt><dd>A tool between users and cloud services that reveals which cloud apps are in use, including shadow IT, and enforces policy on them. ${D(2)}</dd>
<dt id="cold-site">Cold site</dt><dd>A recovery site with space, power and cooling only. It’s the cheapest option and takes weeks or more. ${D(7)}</dd>
<dt id="common-criteria">Common Criteria</dt><dd>The international framework (ISO/IEC 15408) for evaluating IT product security, using Protection Profiles, Security Targets and EAL ratings. ${D(3)}</dd>
<dt id="cve">Common Vulnerabilities and Exposures (CVE)</dt><dd>Unique identifiers for publicly known vulnerabilities, such as CVE-2021-44228. MITRE runs the program with CISA sponsorship. ${D(6)}</dd>
<dt id="cvss">Common Vulnerability Scoring System (CVSS)</dt><dd>A 0 to 10 severity score for vulnerabilities. In versions 3.x and 4.0, 7.0 to 8.9 is High and 9.0 or above is Critical. ${D(6)}</dd>
<dt id="compensating-control">Compensating control</dt><dd>An alternative control used when the primary one isn’t possible, such as extra monitoring on a system that can’t be patched. ${D(1)}</dd>
<dt id="configuration-management">Configuration management</dt><dd>Building systems from an approved, hardened baseline and catching drift away from it, often tracked in a CMDB. ${D(7)}</dd>
<dt id="control-types">Control types</dt><dd>Controls are administrative, technical or physical by category, and preventive, detective, corrective, deterrent, recovery, compensating or directive by function. ${D(1)}</dd>
<dt id="cpted">Crime prevention through environmental design (CPTED)</dt><dd>Using site layout to discourage crime through natural surveillance, natural access control and territorial reinforcement. ${D(3)}</dd>
<dt id="csrf">Cross-site request forgery (CSRF)</dt><dd>A malicious site makes a logged-in user’s browser send an unwanted request to a trusted site. Anti-CSRF tokens are the primary fix. ${D(8)}</dd>
<dt id="xss">Cross-site scripting (XSS)</dt><dd>Attacker script running in another user’s browser through a trusted site. It comes in stored, reflected and DOM-based types, and output encoding fixes it. ${D(8)}</dd>
<dt id="cer">Crossover error rate (CER)</dt><dd>The point where a biometric system’s false rejection and false acceptance rates are equal. Lower CER means a more accurate system. ${D(5)}</dd>
<dt id="crypto-erase">Cryptographic erase (crypto erase)</dt><dd>Sanitizing a self-encrypting drive by destroying its media encryption key. NIST counts it as purge, and it works on SSDs where degaussing doesn’t. ${D(2)}</dd>
</dl>

<h2 id="d">D</h2>
<dl class="glossary">
<dt id="data-classification">Data classification</dt><dd>Sorting information by how much harm its loss, alteration or unavailability would cause. The data owner decides the level, not IT. ${D(2)}</dd>
<dt id="data-controller">Data controller</dt><dd>Under GDPR, the organization that decides why and how personal data is processed. It acts like a data owner. ${D(2)}</dd>
<dt id="data-custodian">Data custodian</dt><dd>The IT or operations staff who carry out the owner’s decisions day to day, such as running backups and applying access controls. ${D(2)}</dd>
<dt id="des">Data Encryption Standard (DES)</dt><dd>An old symmetric cipher with a 64-bit block and a 56-bit key. Triple DES gives about 112 bits of strength and is now disallowed for encryption. ${D(3)}</dd>
<dt id="dlp">Data loss prevention (DLP)</dt><dd>Tools that inspect content for sensitive data and block or alert when it moves where it shouldn’t. They depend on data being classified first. ${D(2)}</dd>
<dt id="data-owner">Data owner</dt><dd>The senior business manager accountable for data, who classifies it, approves access and accepts residual risk. ${D(2)}</dd>
<dt id="data-processor">Data processor</dt><dd>Under GDPR, the organization that processes personal data for the controller and only on its documented instructions. ${D(2)}</dd>
<dt id="data-remanence">Data remanence</dt><dd>Data left on media after someone tries to delete it. Deleting files or a quick format usually leaves it recoverable. ${D(2)}</dd>
<dt id="data-states">Data states (at rest, in transit, in use)</dt><dd>Data at rest is stored, in transit is moving across a network and in use is being processed in memory. Each needs different controls. ${D(2)}</dd>
<dt id="defense-in-depth">Defense in depth</dt><dd>Layering different controls so one failure doesn’t expose the asset. ${D(3)}</dd>
<dt id="degaussing">Degaussing</dt><dd>Erasing magnetic media with a strong magnetic field, a purge method that usually ruins the drive. It does nothing to SSDs. ${D(2)}</dd>
<dt id="destruction">Destruction</dt><dd>The NIST SP 800-88 category that makes media unusable by shredding, disintegrating, pulverizing, melting or incinerating. It’s the most secure option. ${D(2)}</dd>
<dt id="devsecops">DevSecOps</dt><dd>Building security checks such as SAST, SCA and DAST into an automated CI/CD pipeline, so security becomes everyone’s job. ${D(8)}</dd>
<dt id="differential-backup">Differential backup</dt><dd>Backs up everything changed since the last full backup and leaves the archive bit set. Restore the full plus the latest differential. ${D(7)}</dd>
<dt id="diffie-hellman">Diffie-Hellman</dt><dd>A key agreement protocol that creates a shared secret over an open network. It doesn’t encrypt data or authenticate anyone on its own. ${D(3)}</dd>
<dt id="drm">Digital rights management (DRM)</dt><dd>Protection that travels with a file and enforces rules like no printing or forwarding, even outside your network. ${D(2)}</dd>
<dt id="digital-signature">Digital signature</dt><dd>A hash encrypted with the sender’s private key and checked with their public key. It gives integrity, authentication and nonrepudiation. ${D(3)}</dd>
<dt id="drp">Disaster recovery plan (DRP)</dt><dd>The plan for restoring IT systems and facilities after a disruption. It’s narrower than BCP. ${D(7)}</dd>
<dt id="dac">Discretionary access control (DAC)</dt><dd>A model where the data owner decides who gets access, usually through access control lists. It’s the most flexible and the weakest. ${D(5)}</dd>
<dt id="due-care">Due care</dt><dd>Acting on what you know by putting reasonable controls in place and keeping them running. Diligence is knowing, care is doing. ${D(1)}</dd>
<dt id="due-diligence">Due diligence</dt><dd>The research before you act, such as reviewing a vendor’s SOC 2 report before signing a contract. ${D(1)}</dd>
<dt id="dast">Dynamic application security testing (DAST)</dt><dd>Testing a running application from the outside, like an attacker. It finds runtime problems but can’t point to the faulty line of code. ${D(8)}</dd>
</dl>

<h2 id="e">E</h2>
<dl class="glossary">
<dt id="ecc">Elliptic curve cryptography (ECC)</dt><dd>Asymmetric cryptography that gets the same strength from much smaller keys. A 256-bit ECC key roughly matches a 3072-bit RSA key. ${D(3)}</dd>
<dt id="esp">Encapsulating Security Payload (ESP)</dt><dd>The IPsec protocol (IP protocol 50) that adds encryption. If a question needs confidentiality from IPsec, the answer is ESP. ${D(4)}</dd>
<dt id="edr">Endpoint detection and response (EDR)</dt><dd>Host-based tools that add behavior monitoring and response actions to anti-malware on endpoints. ${D(7)}</dd>
<dt id="eal">Evaluation assurance level (EAL)</dt><dd>The Common Criteria rating from EAL1 to EAL7. A higher level means more assurance in the evaluation, not more security features. ${D(3)}</dd>
<dt id="exposure-factor">Exposure factor (EF)</dt><dd>The percentage of an asset’s value lost in one occurrence of a threat. ${D(1)}</dd>
<dt id="xdr">Extended detection and response (XDR)</dt><dd>A product category that extends EDR-style detection beyond endpoints by correlating data from network, email and cloud sources. ${D(7)}</dd>
</dl>

<h2 id="f">F</h2>
<dl class="glossary">
<dt id="fail-secure">Fail secure and fail safe</dt><dd>Fail secure keeps a system locked down when it breaks, protecting assets. Fail safe protects people, and life safety always wins. ${D(3)}</dd>
<dt id="far">False acceptance rate (FAR)</dt><dd>How often a biometric system admits someone it shouldn’t, a Type II error. It’s the worse error for security. ${D(5)}</dd>
<dt id="false-positive">False positive and false negative</dt><dd>A false positive flags a problem that isn’t there. A false negative misses a real one and is the more dangerous outcome. ${D(6)}</dd>
<dt id="frr">False rejection rate (FRR)</dt><dd>How often a biometric system rejects a legitimate user, a Type I error. Raising sensitivity lowers FAR but raises FRR. ${D(5)}</dd>
<dt id="fim">Federated identity management (FIM)</dt><dd>Extending single sign-on trust across organizations, so one organization’s identity provider can vouch for users at another’s services. ${D(5)}</dd>
<dt id="fire-classes">Fire classes</dt><dd>US classes are A ordinary combustibles, B liquids and gases, C electrical, D metals and K cooking oils. Never use water on Class C. ${D(3)}</dd>
<dt id="full-interruption-test">Full interruption test</dt><dd>The most disruptive DR test, which shuts down the primary site and moves operations to the alternate site. It needs senior management approval. ${D(7)}</dd>
<dt id="fuzzing">Fuzzing</dt><dd>Feeding a program masses of invalid or random input to see whether it crashes. Mutation fuzzing alters real input, and generation fuzzing builds it from a model. ${D(6)}</dd>
</dl>

<h2 id="g">G</h2>
<dl class="glossary">
<dt id="gdpr">General Data Protection Regulation (GDPR)</dt><dd>The EU law protecting personal data. Breaches normally go to the supervisory authority within 72 hours, and fines reach 4% of global turnover or €20 million. ${D(1)}</dd>
<dt id="guideline">Guideline</dt><dd>A recommended practice that allows flexibility. It’s the only policy document that isn’t mandatory. ${D(1)}</dd>
</dl>

<h2 id="h">H</h2>
<dl class="glossary">
<dt id="hsm">Hardware security module (HSM)</dt><dd>A tamper-resistant device that generates, stores and uses keys at high volume. A TPM protects one device, while an HSM serves an enterprise. ${D(3)}</dd>
<dt id="hash-function">Hash function</dt><dd>A one-way function with no key that turns any input into a fixed-length digest. MD5 and SHA-1 are broken for collision resistance, while SHA-2 and SHA-3 are current. ${D(3)}</dd>
<dt id="hmac">Hash-based message authentication code (HMAC)</dt><dd>A hash mixed with a shared secret key, proving integrity and origin. It can’t give nonrepudiation because both sides hold the key. ${D(3)}</dd>
<dt id="hearsay-rule">Hearsay rule</dt><dd>Excludes secondhand statements. Computer logs usually get in under the business records exception. ${D(7)}</dd>
<dt id="honeypot">Honeypot</dt><dd>A decoy system that attracts and studies attackers. Enticement is generally acceptable, but entrapment isn’t. ${D(7)}</dd>
<dt id="hot-site">Hot site</dt><dd>A recovery site with equipment and near-current data, ready in minutes to hours at high cost. ${D(7)}</dd>
</dl>

<h2 id="i">I</h2>
<dl class="glossary">
<dt id="incident">Incident</dt><dd>An event that harms or threatens confidentiality, integrity or availability. ISC2 handles it through detection, response, mitigation, reporting, recovery, remediation and lessons learned. ${D(7)}</dd>
<dt id="incremental-backup">Incremental backup</dt><dd>Backs up everything changed since the last backup of any kind and clears the archive bit. Restore the full plus every incremental, in order. ${D(7)}</dd>
<dt id="ics">Industrial control system (ICS)</dt><dd>Systems that run physical processes, such as SCADA and programmable logic controllers. Availability and safety come first. ${D(3)}</dd>
<dt id="inference">Inference</dt><dd>Deducing information you aren’t cleared to see from data you can see. Polyinstantiation and cell suppression are common defenses. ${D(8)}</dd>
<dt id="iaas">Infrastructure as a service (IaaS)</dt><dd>The cloud model where the provider runs hardware, network and hypervisor, and the customer manages the operating system, apps, data and access. ${D(3)}</dd>
<dt id="iast">Interactive application security testing (IAST)</dt><dd>Testing a running application through an agent inside it during functional tests. The agent is what separates it from DAST. ${D(8)}</dd>
<dt id="ids">Intrusion detection and prevention systems (IDS and IPS)</dt><dd>An IDS watches traffic or a host and alerts. An IPS sits inline and blocks, so its false positives can stop real business traffic. ${D(7)}</dd>
<dt id="ipsec">IPsec</dt><dd>A suite that secures traffic at layer 3 with AH and ESP. Transport mode protects host to host traffic, and tunnel mode wraps the whole packet and is typically used for gateway and remote access VPNs. ${D(4)}</dd>
<dt id="code-of-ethics">ISC2 Code of Ethics</dt><dd>Four canons, listed in order: protect society, act honorably, serve principals and advance the profession. Exam questions treat the earlier canon as taking precedence in a conflict. ${D(1)}</dd>
</dl>

<h2 id="j">J</h2>
<dl class="glossary">
<dt id="job-rotation">Job rotation</dt><dd>Moving people between roles so the next person spots fraud. Mandatory vacations work the same way. ${D(1)}</dd>
</dl>

<h2 id="k">K</h2>
<dl class="glossary">
<dt id="kerberos">Kerberos</dt><dd>Ticket-based authentication with a trusted key distribution center, so passwords never cross the network. It uses port 88 and needs synchronized clocks. ${D(5)}</dd>
</dl>

<h2 id="l">L</h2>
<dl class="glossary">
<dt id="least-privilege">Least privilege</dt><dd>Giving users and processes only the access they need, for only as long as they need it. ${D(7)}</dd>
<dt id="legal-hold">Legal hold</dt><dd>A duty to preserve records once litigation is reasonably expected. It overrides the retention schedule. ${D(2)}</dd>
</dl>

<h2 id="m">M</h2>
<dl class="glossary">
<dt id="mac">Mandatory access control (MAC)</dt><dd>A model where the system enforces access using labels on objects and clearances on subjects. Users can’t change them. ${D(5)}</dd>
<dt id="mtd">Maximum tolerable downtime (MTD)</dt><dd>The longest a process can be down before the damage is unacceptable, also called MAO. RTO plus WRT must fit inside it. ${D(1)}</dd>
<dt id="micro-segmentation">Micro-segmentation</dt><dd>Applying security policy to individual workloads, often with a distributed firewall. It controls east-west traffic inside a data center. ${D(4)}</dd>
<dt id="mfa">Multi-factor authentication (MFA)</dt><dd>Authentication with factors from at least two different types. A password plus a PIN is still single factor. ${D(5)}</dd>
</dl>

<h2 id="n">N</h2>
<dl class="glossary">
<dt id="nac">Network access control (NAC)</dt><dd>Checking devices before and after they join the network, usually with 802.1X. The supplicant, authenticator and authentication server are its three roles. ${D(4)}</dd>
</dl>

<h2 id="o">O</h2>
<dl class="glossary">
<dt id="oauth">OAuth 2.0</dt><dd>An authorization framework that grants an app limited access to a user’s data through scoped access tokens. It isn’t an authentication protocol. ${D(5)}</dd>
<dt id="ocsp">Online Certificate Status Protocol (OCSP)</dt><dd>A real-time check of whether a certificate has been revoked, the live alternative to a certificate revocation list. ${D(3)}</dd>
<dt id="oidc">OpenID Connect (OIDC)</dt><dd>An authentication layer on top of OAuth 2.0 that adds an ID token about the user. It powers most “Sign in with” buttons. ${D(5)}</dd>
<dt id="order-of-volatility">Order of volatility</dt><dd>Collect evidence that disappears fastest first: registers and cache, memory, swap, disk, remote logs, then archival media. ${D(7)}</dd>
<dt id="osi-model">OSI model</dt><dd>The seven layer reference model, from physical, data link and network up to transport, session, presentation and application. ${D(4)}</dd>
<dt id="owasp-top-10">OWASP Top 10</dt><dd>OWASP’s awareness list of the most critical web application security risks, updated every few years. ${D(8)}</dd>
</dl>

<h2 id="p">P</h2>
<dl class="glossary">
<dt id="parallel-test">Parallel test</dt><dd>A DR test that brings up the alternate site with real data while the primary keeps running. It’s realistic without risking production. ${D(7)}</dd>
<dt id="pci-dss">Payment Card Industry Data Security Standard (PCI DSS)</dt><dd>The standard that protects cardholder data. It’s an industry standard enforced by contract, not a law. ${D(1)}</dd>
<dt id="penetration-test">Penetration test</dt><dd>An authorized test that actively exploits weaknesses to show real impact. Written authorization comes before anything else. ${D(6)}</dd>
<dt id="paas">Platform as a service (PaaS)</dt><dd>The cloud model where the provider manages everything up through the runtime and the customer manages its applications, data and access. ${D(3)}</dd>
<dt id="policy">Policy</dt><dd>A high-level, mandatory statement of management intent, approved by senior leadership. Standards, baselines and procedures exist to support it. ${D(1)}</dd>
<dt id="pdp-pep">Policy decision point (PDP) and policy enforcement point (PEP)</dt><dd>The PDP evaluates a request against policy and decides. The PEP sits in front of the resource and enforces that decision. ${D(5)}</dd>
<dt id="polyinstantiation">Polyinstantiation</dt><dd>Storing rows with the same key at different classification levels, so lower-cleared users see a cover story. It prevents inference. ${D(8)}</dd>
<dt id="post-quantum">Post-quantum cryptography</dt><dd>Algorithms built to resist quantum computers, such as NIST’s 2024 standards ML-KEM, ML-DSA and SLH-DSA. ${D(3)}</dd>
<dt id="preaction">Preaction sprinkler</dt><dd>A sprinkler system whose pipes fill only after a detector triggers. It’s the usual best answer for data centers. ${D(3)}</dd>
<dt id="privilege-creep">Privilege creep</dt><dd>Access piling up as people change jobs and old rights are never removed. Access reviews and deprovisioning on transfer fix it. ${D(5)}</dd>
<dt id="procedure">Procedure</dt><dd>Mandatory step by step instructions for a task, such as onboarding a new hire’s account. ${D(1)}</dd>
<dt id="pasta">Process for Attack Simulation and Threat Analysis (PASTA)</dt><dd>A seven stage, risk centered threat modeling method that starts from business objectives. ${D(1)}</dd>
<dt id="pseudonymization">Pseudonymization</dt><dd>Replacing identifiers with substitutes that can be reversed with separately held information. Pseudonymized data is still personal data under GDPR. ${D(2)}</dd>
<dt id="pki">Public key infrastructure (PKI)</dt><dd>The system that ties public keys to identities with X.509 certificates, signed by certificate authorities and checked through CRLs or OCSP. ${D(3)}</dd>
<dt id="purging">Purging</dt><dd>The NIST SP 800-88 category that defeats even laboratory recovery, using degaussing, firmware sanitize commands or crypto erase. It’s the answer for media leaving your control or being resold. ${D(2)}</dd>
</dl>

<h2 id="q">Q</h2>
<dl class="glossary">
<dt id="qualitative-risk">Qualitative risk analysis</dt><dd>Ranking risk with categories like high, medium and low, often on a likelihood and impact matrix. ${D(1)}</dd>
<dt id="quantitative-risk">Quantitative risk analysis</dt><dd>Putting dollar values on risk with SLE, ARO and ALE to decide whether a control is worth its cost. ${D(1)}</dd>
</dl>

<h2 id="r">R</h2>
<dl class="glossary">
<dt id="raid">RAID levels</dt><dd>RAID 0 has no fault tolerance, RAID 1 and 5 survive one failed disk, RAID 6 survives any two and RAID 10 survives one per mirrored pair. RAID isn’t a backup. ${D(7)}</dd>
<dt id="rpo">Recovery point objective (RPO)</dt><dd>How much data loss, measured in time, the business can tolerate. It decides how often you back up. ${D(1)}</dd>
<dt id="rto">Recovery time objective (RTO)</dt><dd>The target time to get a system back up after a disruption. RTO plus work recovery time must not exceed the MTD. ${D(1)}</dd>
<dt id="reference-monitor">Reference monitor</dt><dd>The concept that mediates every access, implemented by the security kernel. It must be tamperproof, always invoked and small enough to verify. ${D(3)}</dd>
<dt id="radius">Remote Authentication Dial-In User Service (RADIUS)</dt><dd>An AAA protocol on UDP 1812 and 1813 that encrypts only the password. It’s the usual choice for network access like Wi-Fi and VPNs. ${D(5)}</dd>
<dt id="residual-risk">Residual risk</dt><dd>The risk that remains after controls are applied. Total risk is the risk before any controls. ${D(1)}</dd>
<dt id="rmf">Risk Management Framework (RMF)</dt><dd>NIST’s seven steps: Prepare, Categorize, Select, Implement, Assess, Authorize and Monitor. Authorization is a management decision. ${D(1)}</dd>
<dt id="risk-response">Risk response</dt><dd>Avoid, mitigate, transfer or accept. Acceptance needs a documented decision by someone with authority, and ignoring risk is never valid. ${D(1)}</dd>
<dt id="rbac">Role-based access control (RBAC)</dt><dd>Access assigned by job role, such as all nurses on a ward being able to read patient charts. It’s nondiscretionary and centrally administered. ${D(5)}</dd>
<dt id="rsa">RSA</dt><dd>An asymmetric algorithm based on the difficulty of factoring the product of two large primes. 2048 bits is a common minimum. ${D(3)}</dd>
<dt id="rule-based">Rule-based access control</dt><dd>Access decided by global rules applied to everyone, such as blocking logins outside business hours. ${D(5)}</dd>
<dt id="rules-of-engagement">Rules of engagement (RoE)</dt><dd>The document setting a penetration test’s scope, allowed techniques, testing windows and emergency contacts. ${D(6)}</dd>
</dl>

<h2 id="s">S</h2>
<dl class="glossary">
<dt id="safeguard-value">Safeguard value</dt><dd>ALE before a control minus ALE after it minus the control’s annual cost. A negative result means the control isn’t worth buying. ${D(1)}</dd>
<dt id="scoping">Scoping</dt><dd>Removing baseline controls that don’t apply to your environment, such as wireless controls in an office with no wireless network. ${D(2)}</dd>
<dt id="dmz">Screened subnet (DMZ)</dt><dd>A network segment for public servers, placed between an outer and an inner firewall or on a third interface of one firewall. ${D(4)}</dd>
<dt id="saml">Security Assertion Markup Language (SAML)</dt><dd>An XML standard for authentication and SSO, where the identity provider signs an assertion for the service provider. It dominates enterprise web SSO. ${D(5)}</dd>
<dt id="siem">Security information and event management (SIEM)</dt><dd>A central system that collects, normalizes and correlates logs from many sources and raises alerts. ${D(7)}</dd>
<dt id="soar">Security orchestration, automation and response (SOAR)</dt><dd>Tools tied to the SIEM that run scripted playbooks to triage and contain incidents automatically. Bad playbooks automate bad decisions. ${D(7)}</dd>
<dt id="separation-of-duties">Separation of duties</dt><dd>Splitting a sensitive task so no single person can complete it alone. Beating it requires collusion. ${D(7)}</dd>
<dt id="sle">Single loss expectancy (SLE)</dt><dd>The loss from one occurrence of a threat: asset value × exposure factor. A $200,000 asset with a 25% EF gives $50,000. ${D(1)}</dd>
<dt id="sso">Single sign-on (SSO)</dt><dd>Authenticating once to reach many systems inside one organization. Its weakness is that one stolen credential opens every connected app. ${D(5)}</dd>
<dt id="soc-2-type-ii">SOC 2 Type II</dt><dd>A SOC 2 report covering design and operating effectiveness over a period, commonly 6 to 12 months. Type I covers design at one point in time. ${D(6)}</dd>
<dt id="soc-reports">SOC reports (SOC 1, SOC 2, SOC 3)</dt><dd>Independent audit reports on a service provider’s controls. SOC 1 covers financial reporting, SOC 2 gives detailed results on security and the other Trust Services Criteria, and SOC 3 is a public summary. ${D(6)}</dd>
<dt id="saas">Software as a service (SaaS)</dt><dd>The cloud model where the provider runs everything except the customer’s data, user accounts and access settings. ${D(3)}</dd>
<dt id="sbom">Software bill of materials (SBOM)</dt><dd>An inventory of every component, library and version inside software, so you can quickly tell whether a new vulnerability affects you. ${D(8)}</dd>
<dt id="sca">Software composition analysis (SCA)</dt><dd>Testing that finds third-party components with known vulnerabilities and license issues. It doesn’t check your own custom code. ${D(8)}</dd>
<dt id="sdlc">Software development life cycle (SDLC)</dt><dd>The process from initiation and requirements through design, development, testing, deployment, operation and disposal. Security belongs from initiation. ${D(8)}</dd>
<dt id="sdn">Software-defined networking (SDN)</dt><dd>Moving the control plane out of each device into a central controller, which then becomes a very high-value target. ${D(4)}</dd>
<dt id="source-code-escrow">Source code escrow</dt><dd>A neutral third party holds a vendor’s source code and releases it if the vendor goes out of business or ends support. ${D(8)}</dd>
<dt id="sql-injection">SQL injection</dt><dd>User input that changes the logic of a database query. Parameterized queries are the primary fix. ${D(8)}</dd>
<dt id="standard">Standard</dt><dd>A mandatory, specific technology or method that supports a policy, such as full disk encryption with AES 256 on every laptop. ${D(1)}</dd>
<dt id="sast">Static application security testing (SAST)</dt><dd>Scanning source code, bytecode or binaries without running them. It runs early and finds the exact line, with more false positives. ${D(8)}</dd>
<dt id="stride">STRIDE</dt><dd>A threat modeling method created at Microsoft with six categories: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. ${D(1)}</dd>
<dt id="scrm">Supply chain risk management (SCRM)</dt><dd>Managing risk that enters through vendors, hardware, software and service providers. ${D(1)}</dd>
<dt id="symmetric-encryption">Symmetric encryption</dt><dd>One shared secret key encrypts and decrypts. It’s fast, but n people need n(n minus 1)/2 keys, so 100 people need 4,950. ${D(3)}</dd>
<dt id="synthetic-transaction">Synthetic transaction</dt><dd>A scripted action a tool runs on a schedule to catch problems before real users hit them. ${D(6)}</dd>
</dl>

<h2 id="t">T</h2>
<dl class="glossary">
<dt id="tailoring">Tailoring</dt><dd>Adjusting the baseline controls that remain so they fit your mission and risk, including choosing compensating controls. ${D(2)}</dd>
<dt id="tacacs">Terminal Access Controller Access Control System Plus (TACACS+)</dt><dd>An AAA protocol on TCP 49 that encrypts the whole payload and separates the three A’s. It’s the usual choice for network device administration. ${D(5)}</dd>
<dt id="threat-modeling">Threat modeling</dt><dd>Working out what could go wrong with a system and who might attack it, with methods such as STRIDE and PASTA. ${D(1)}</dd>
<dt id="toctou">Time of check to time of use (TOCTOU)</dt><dd>A race condition where a resource changes between being checked and being used. Atomic operations fix it. ${D(8)}</dd>
<dt id="tokenization">Tokenization</dt><dd>Swapping a sensitive value for a random token, with the mapping kept in a secured vault. It’s often used to shrink PCI DSS scope. ${D(2)}</dd>
<dt id="tls">Transport Layer Security (TLS)</dt><dd>The protocol that protects data in transit, such as HTTPS. TLS 1.3 uses ephemeral Diffie-Hellman, so every session gets forward secrecy. ${D(4)}</dd>
<dt id="tpm">Trusted Platform Module (TPM)</dt><dd>A motherboard chip that stores keys and records boot measurements, and can release a key only when the system is in a known good state. ${D(3)}</dd>
</dl>

<h2 id="u">U</h2>
<dl class="glossary">
<dt id="ueba">User and entity behavior analytics (UEBA)</dt><dd>Tools that baseline each user, host and service account, then flag unusual behavior. ${D(7)}</dd>
</dl>

<h2 id="v">V</h2>
<dl class="glossary">
<dt id="vlan">Virtual local area network (VLAN)</dt><dd>A way to split one switch into separate broadcast domains using 802.1Q tags. ${D(4)}</dd>
<dt id="vulnerability-assessment">Vulnerability assessment</dt><dd>Finding and ranking weaknesses without exploiting them, mostly by automated scanning. ${D(6)}</dd>
</dl>

<h2 id="w">W</h2>
<dl class="glossary">
<dt id="warm-site">Warm site</dt><dd>A recovery site with power, network and some hardware, where data must be restored first. Recovery takes hours to days. ${D(7)}</dd>
<dt id="waf">Web application firewall (WAF)</dt><dd>A layer 7 firewall that filters web traffic for attacks like SQL injection and XSS. It compensates for code flaws but doesn’t fix them. ${D(4)}</dd>
<dt id="wpa3">Wi-Fi Protected Access 3 (WPA3)</dt><dd>The current Wi-Fi security standard. It replaces WPA2’s pre-shared key handshake with SAE, which stops offline dictionary attacks. ${D(4)}</dd>
<dt id="wrt">Work recovery time (WRT)</dt><dd>The time to verify data and get a process fully working after the system is back. RTO plus WRT must not exceed MTD. ${D(1)}</dd>
<dt id="write-blocker">Write blocker</dt><dd>A hardware device that lets an analyst image a disk without changing it. All analysis happens on the hashed copy. ${D(7)}</dd>
</dl>

<h2 id="x">X</h2>
<dl class="glossary">
<dt id="x509">X.509 certificate</dt><dd>The certificate format PKI uses to bind a public key to an identity, signed by a certificate authority. ${D(3)}</dd>
</dl>

<h2 id="z">Z</h2>
<dl class="glossary">
<dt id="zero-trust">Zero trust</dt><dd>Removing implicit trust based on network location and checking every request, as NIST SP 800-207 describes. ${D(3)}</dd>
</dl>

<p>If a term here still feels shaky, open its domain and work the practice questions there. Seeing the idea inside a scenario is what makes it stick, and it’s how the exam will test you. The lessons, quizzes and cheat sheets in this CISSP master class are free, and you can start with ${D(1)} whenever you’re ready.</p>`,
  faq: [
    { q: 'How many acronyms are on the CISSP exam?', a: 'There’s no fixed number to learn. The ISC2 exam outline is organized by domains and objectives rather than by an acronym list, and those topics bring hundreds of acronyms with them. Aim to explain and apply the common ones instead of chasing a count.' },
    { q: 'Do I need to memorize CISSP definitions word for word?', a: 'No. Most questions describe a situation and expect you to recognize the concept, so understanding matters more than exact wording. The exceptions are formulas and ordered lists, such as ALE = SLE × ARO and the incident response steps, which you should know precisely.' },
    { q: 'Which CISSP terms do people mix up most?', a: 'The usual pairs are data owner and data custodian, due care and due diligence, Bell-LaPadula and Biba, aggregation and inference, and clearing and purging. Type I and Type II biometric errors and SAML versus OAuth trip people up too. Study those side by side rather than one at a time.' },
    { q: 'Is this glossary the same as the NIST glossary?', a: 'No. The NIST glossary collects formal definitions from US government publications, while this page explains each term the way the CISSP exam tends to use it. Where both cover a term, the meanings line up, but this one is shorter and tied to the CISSP domains.' },
    { q: 'How should I use a glossary when studying for the CISSP?', a: 'Use it after a lesson, not instead of one. Work through a domain in the CISSP masterclass first, then cover the definitions here and explain each of that domain’s terms out loud. In your final week, do a quick pass and flag anything you still hesitate on.' },
  ],
  related: ['cissp-study-plan', 'how-to-think-like-a-manager-cissp', 'cissp-exam-cost-and-requirements'],
};
