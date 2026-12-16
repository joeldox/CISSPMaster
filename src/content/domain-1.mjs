// CISSP Domain 1 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 1,
  metaTitle: 'CISSP Domain 1: Security and Risk Management (2026)',
  description: 'Free CISSP master class lesson on Domain 1, Security and Risk Management: ethics, governance, risk math, BIA terms, practice questions and exam tips.',
  h1: 'CISSP Domain 1: Security and Risk Management',
  intro: `<p class="lead">Domain 1 is the largest part of the CISSP exam at 16% of your score under the ISC2 exam outline in effect for 2026. It covers the ISC2 Code of Ethics, security governance, law and compliance, policy, business continuity requirements, personnel security, risk management, threat modeling and supply chain risk.</p>
<p>It’s also the domain that sets the mindset for the whole exam. Most Domain 1 questions ask what a security manager should do next, and the answer that configures something is often the distractor. If you keep that lens, a lot of tricky questions in the other seven domains get easier too.</p>`,

  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      html: `
<h2>What does CISSP Domain 1 cover?</h2>
<p>The ISC2 outline splits Domain 1 into 12 objectives. Here’s each one in plain language.</p>
<table>
<thead><tr><th>Objective</th><th>What it means for the exam</th></tr></thead>
<tbody>
<tr><td>1.1 Professional ethics</td><td>The ISC2 Code of Ethics, its four canons and the order they apply in</td></tr>
<tr><td>1.2 Security concepts</td><td>Confidentiality, integrity and availability, plus authenticity and nonrepudiation</td></tr>
<tr><td>1.3 Security governance</td><td>Aligning security with business goals, roles and responsibilities, due care and due diligence, control frameworks</td></tr>
<tr><td>1.4 Legal and regulatory issues</td><td>Cybercrime, licensing and intellectual property, import and export controls, privacy laws such as GDPR</td></tr>
<tr><td>1.5 Investigation types</td><td>Administrative, criminal, civil, regulatory and industry standards investigations</td></tr>
<tr><td>1.6 Security policy documents</td><td>Policies, standards, procedures, guidelines and baselines</td></tr>
<tr><td>1.7 Business continuity requirements</td><td>The business impact analysis (BIA) and external dependencies</td></tr>
<tr><td>1.8 Personnel security</td><td>Screening, onboarding, transfers, termination, vendor and contractor agreements</td></tr>
<tr><td>1.9 Risk management</td><td>Identifying, assessing and responding to risk, plus control types and monitoring</td></tr>
<tr><td>1.10 Threat modeling</td><td>Methods such as STRIDE and PASTA</td></tr>
<tr><td>1.11 Supply chain risk management</td><td>Risks from suppliers, hardware, software and service providers</td></tr>
<tr><td>1.12 Security awareness and training</td><td>Education, training and awareness programs and how to measure them</td></tr>
</tbody>
</table>

<h2>How hard is Domain 1?</h2>
<p>The concepts are easy to read and hard to answer. Few questions test raw definitions. Most give you a business situation with two or three reasonable answers, and you pick the one a senior security leader would choose first. Candidates with deep technical backgrounds often lose points here because they jump to a technical fix when the question wants a policy, a risk assessment or a conversation with management.</p>

<h2>How should you study this domain?</h2>
<ol>
<li>Learn the vocabulary in the Key Concepts tab until you can explain each term without notes.</li>
<li>Memorize the risk formulas and BIA terms. They’re among the few places the exam expects exact recall.</li>
<li>Work the practice questions and read every explanation, including for the ones you got right.</li>
<li>Come back to the Exam Tips tab the week before your test.</li>
</ol>`,
    },
    {
      id: 'concepts',
      label: 'Key Concepts',
      html: `
<h2>What is the ISC2 Code of Ethics?</h2>
<p>Every CISSP agrees to the ISC2 Code of Ethics. It has a preamble and four canons, and the exam expects you to know the order because earlier canons win when they conflict.</p>
<ol>
<li>Protect society, the common good, necessary public trust and confidence, and the infrastructure.</li>
<li>Act honorably, honestly, justly, responsibly, and legally.</li>
<li>Provide diligent and competent service to principals.</li>
<li>Advance and protect the profession.</li>
</ol>
<p>So if serving your employer (canon 3) would harm the public (canon 1), canon 1 wins.</p>
<p>The outline also mentions your organizational code of ethics. Most employers publish their own code of conduct, and security staff should follow it, help write the security parts and report violations through the channels it sets up. Where it conflicts with the ISC2 Code, you’re still bound by the ISC2 canons as a certified member.</p>

<h2>What is the CIA triad?</h2>
<p>Confidentiality keeps information away from people who shouldn’t see it. Integrity makes sure data isn’t changed without authorization. Availability means systems and data are there when authorized users need them. The exam also adds authenticity (proof that something is genuine) and nonrepudiation (a sender can’t later deny an action, usually backed by digital signatures).</p>

<h2>What does security governance mean on the CISSP?</h2>
<p>Security governance is how senior leadership sets direction for security and holds people accountable for it. On the exam, security serves the business. A security program exists to protect the organization’s mission, so its priorities follow business priorities.</p>
<p>Know who does what. Senior management (the board and executives) owns the risk and is ultimately accountable. The chief information security officer (CISO) runs the program and advises leadership. Data owners decide classification and access for their data, and custodians carry out the day to day protection. A security steering committee is how business units and security agree on priorities.</p>
<p>Governance also comes in layers of planning. A strategic plan covers roughly three to five years, a tactical plan about a year, and operational plans cover the next weeks or months. Control frameworks give the program structure. The ones worth recognizing are ISO/IEC 27001 and 27002, the NIST Cybersecurity Framework (CSF 2.0 added a sixth function, Govern), NIST SP 800-53, COBIT for IT governance, SABSA for business-driven security architecture, FedRAMP for authorizing cloud services used by US federal agencies, PCI DSS for card data and the CIS Critical Security Controls.</p>

<h2>What is the difference between due care and due diligence?</h2>
<p>Due diligence is the research and planning: knowing your risks, assessing vendors, understanding what the law requires. Due care is acting on it: actually putting reasonable controls in place and keeping them running. A common memory trick is “diligence is doing your homework, care is doing the right thing.” Failing at due care is what usually gets an organization found negligent.</p>

<h2>Which laws and regulations come up in Domain 1?</h2>
<p>The exam won’t make you a lawyer, but it expects you to know what major laws protect and how legal systems differ. Civil (code) law, common law and religious law are the main systems. In the US, criminal law punishes crimes against society, civil law settles disputes between parties, and administrative law covers rules from government agencies.</p>
<table>
<thead><tr><th>Law or rule</th><th>What it covers</th></tr></thead>
<tbody>
<tr><td>GDPR (EU General Data Protection Regulation)</td><td>Personal data of people in the EU. Breach notification to the supervisory authority within 72 hours, fines up to 4% of global annual turnover or €20 million, whichever is higher.</td></tr>
<tr><td>CCPA (California Consumer Privacy Act), as amended by the CPRA</td><td>Personal information of California residents. Gives them the right to know what’s collected, to delete and correct it, and to opt out of its sale or sharing.</td></tr>
<tr><td>PIPL (China’s Personal Information Protection Law, 2021)</td><td>Personal information of people in China, including processing done outside China. Sending data out of the country needs a government security assessment, a standard contract or a certification, and fines reach 5% of the previous year’s turnover.</td></tr>
<tr><td>POPIA (South Africa’s Protection of Personal Information Act, enforced from 2021)</td><td>Personal information processed in South Africa. Sets eight conditions for lawful processing, overseen by the Information Regulator.</td></tr>
<tr><td>HIPAA</td><td>US health information held by covered entities and their business associates</td></tr>
<tr><td>GLBA</td><td>Customer financial information at US financial institutions</td></tr>
<tr><td>SOX (Sarbanes-Oxley)</td><td>Accuracy of financial reporting at US public companies, including IT controls behind it</td></tr>
<tr><td>PCI DSS</td><td>Cardholder data. It’s an industry standard enforced by contract, not a law.</td></tr>
<tr><td>CFAA (Computer Fraud and Abuse Act)</td><td>US federal law against unauthorized access to computers</td></tr>
<tr><td>FISMA</td><td>Security programs at US federal agencies</td></tr>
</tbody>
</table>
<p>Intellectual property shows up too. Copyright protects expression (code, writing) automatically. Patents protect inventions for about 20 years in exchange for public disclosure. Trademarks protect brand names and logos. Trade secrets stay protected only as long as you keep them secret, usually with NDAs. On the import and export side, know that cryptography exports are controlled, by the Export Administration Regulations (EAR) in the US with many other countries following the shared control lists of the Wassenaar Arrangement.</p>
<p>For transborder data flow, the key idea is that personal data can’t simply leave the EU for a country without adequate protection. Mechanisms like standard contractual clauses and adequacy decisions make those transfers legal.</p>

<h2>What are the types of investigations?</h2>
<table>
<thead><tr><th>Type</th><th>Who drives it</th><th>Standard of proof</th></tr></thead>
<tbody>
<tr><td>Administrative (operational)</td><td>The organization, for internal issues like policy violations</td><td>Lowest. Whatever the organization needs to make a decision.</td></tr>
<tr><td>Civil</td><td>One party suing another</td><td>Preponderance of the evidence (more likely than not)</td></tr>
<tr><td>Criminal</td><td>Law enforcement and prosecutors</td><td>Beyond a reasonable doubt</td></tr>
<tr><td>Regulatory</td><td>Government agencies checking compliance</td><td>Varies by regulator</td></tr>
<tr><td>Industry standards</td><td>Bodies like the PCI Security Standards Council</td><td>Set by the standard</td></tr>
</tbody>
</table>
<p>One judgment call to remember: an administrative investigation can turn criminal. Handle evidence carefully from the start, because you may not know on day one where the case will end up. Evidence handling itself is covered in Domain 7.</p>

<h2>How do policies, standards, procedures and guidelines differ?</h2>
<table>
<thead><tr><th>Document</th><th>Mandatory?</th><th>What it does</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Policy</td><td>Yes</td><td>High level statement of management intent, approved by senior leadership</td><td>“All company data must be classified.”</td></tr>
<tr><td>Standard</td><td>Yes</td><td>Specific required technology or method that supports a policy</td><td>“Laptops use full disk encryption with AES 256.”</td></tr>
<tr><td>Baseline</td><td>Yes</td><td>Minimum security configuration for a system type</td><td>A hardened server build image</td></tr>
<tr><td>Procedure</td><td>Yes</td><td>Step by step instructions</td><td>How to onboard a new hire’s account</td></tr>
<tr><td>Guideline</td><td>No</td><td>Recommended practice where flexibility is allowed</td><td>Tips for writing strong passphrases</td></tr>
</tbody>
</table>

<h2>What goes into business continuity planning?</h2>
<p>Business continuity planning (BCP) keeps critical business functions running during and after a disruption. Domain 1 focuses on the planning side, while running and testing the plans is covered in Domain 7.</p>
<p>The planning starts with project scope and senior management support. Without an executive sponsor, the plan won’t get people, budget or priority. Next comes a BCP team with members from every major business unit, not just IT, plus legal and HR. Then the business impact analysis (BIA) ranks processes by how critical they are and sets the MTD, RTO and RPO for each. After that, the team designs continuity strategies, writes the plan and gets it approved.</p>
<p>Know the difference from disaster recovery. BCP is about keeping the business functioning. Disaster recovery planning (DRP) is the narrower job of restoring IT systems and facilities. On the exam, if the question is about protecting the business as a whole, the answer leans toward BCP. The first priority in both is always the safety of people.</p>

<h2>What do RTO, RPO and MTD mean?</h2>
<p>These come from the business impact analysis (BIA), which identifies critical processes and how long the business can survive without them.</p>
<table>
<thead><tr><th>Term</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>MTD (maximum tolerable downtime)</td><td>The longest a process can be down before the damage is unacceptable. Also called MAO, maximum allowable outage.</td></tr>
<tr><td>RTO (recovery time objective)</td><td>The target time to get the system back up</td></tr>
<tr><td>WRT (work recovery time)</td><td>Time to verify data and get the process fully working after the system is restored</td></tr>
<tr><td>RPO (recovery point objective)</td><td>How much data loss, measured in time, the business can tolerate. It drives backup frequency.</td></tr>
</tbody>
</table>
<p>The relationship to remember is RTO + WRT ≤ MTD.</p>

<h2>What should you know about personnel security?</h2>
<p>Expect questions on background checks before hire, nondisclosure agreements, job rotation and mandatory vacations (both help uncover fraud), separation of duties and least privilege. On termination, access should be removed at or before the moment the person is told, and an escort plus exit interview are standard for sensitive roles.</p>

<h2>What are the types of security controls?</h2>
<p>The exam sorts controls two ways, and a single control usually fits both. By category, controls are administrative (policies, training, background checks), technical or logical (encryption, firewalls, access control lists) and physical (locks, fences, guards). By function, they’re grouped by what they do.</p>
<table>
<thead><tr><th>Function</th><th>What it does</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Preventive</td><td>Stops an incident before it happens</td><td>Locked door, firewall rule, separation of duties</td></tr>
<tr><td>Detective</td><td>Finds an incident while or after it happens</td><td>Audit logs, CCTV review, intrusion detection</td></tr>
<tr><td>Corrective</td><td>Fixes the problem and limits damage after an incident</td><td>Restoring a file, killing a malicious process, patching</td></tr>
<tr><td>Deterrent</td><td>Discourages an attacker from trying</td><td>Warning signs, visible cameras, guard dogs</td></tr>
<tr><td>Recovery</td><td>Brings operations back to normal after a larger event</td><td>Backups, a hot site, disaster recovery plans</td></tr>
<tr><td>Compensating</td><td>An alternative when the primary control isn’t possible</td><td>Extra monitoring on a legacy system that can’t be patched</td></tr>
<tr><td>Directive</td><td>Tells people what to do</td><td>Acceptable use policy, “authorized personnel only” signs</td></tr>
</tbody>
</table>
<p>A camera is a good test case. Visible, it deters. Recorded and reviewed, it detects. It never prevents anything on its own, which is a favorite wrong answer.</p>

<h2>How do you calculate risk on the CISSP exam?</h2>
<p>Quantitative risk analysis uses three formulas you should know cold.</p>
<ul>
<li>Single loss expectancy: SLE = asset value (AV) × exposure factor (EF)</li>
<li>Annualized loss expectancy: ALE = SLE × annualized rate of occurrence (ARO)</li>
<li>Value of a safeguard = ALE before the control − ALE after the control − annual cost of the control</li>
</ul>
<p>Worked example: a $200,000 server room has a flood exposure factor of 25%, so SLE is $50,000. Floods are expected once every 10 years, so ARO is 0.1 and ALE is $5,000 a year. A control that costs $8,000 a year to stop a $5,000 a year loss isn’t worth buying.</p>
<p>Qualitative analysis ranks risk with categories like high, medium and low, often on a likelihood and impact matrix. It’s faster and works when you can’t put a solid dollar value on an asset.</p>

<h2>How do you run a risk assessment?</h2>
<p>A risk assessment identifies assets, the threats to them and the vulnerabilities those threats could exploit, then estimates likelihood and impact. Risk is often described as threat × vulnerability × impact. If any one of those is zero, there’s no meaningful risk.</p>
<p>The usual order is to inventory and value assets, identify threats and vulnerabilities, assess existing controls, determine likelihood and impact, then recommend responses. NIST SP 800-30 is the standard reference for this process. Remember that a vulnerability with no matching threat, such as a flood risk for a data center on a hilltop far from water, may not need spending at all.</p>
<p>Supply chain, cloud providers and third parties belong in the assessment too. A managed IT provider with remote access to your servers, for example, brings its own weaknesses into your network, where your controls may never see them.</p>

<h2>What are the four ways to respond to risk?</h2>
<ul>
<li>Avoid it by stopping the activity that creates the risk.</li>
<li>Mitigate (reduce) it with controls.</li>
<li>Transfer (share) it, usually through insurance or a contract.</li>
<li>Accept it, which requires a documented decision by someone with the authority to accept.</li>
</ul>
<p>Ignoring a risk is never a valid answer. Residual risk is what remains after your controls, and total risk is the risk before any controls are applied.</p>

<h2>What is the NIST Risk Management Framework?</h2>
<p>The NIST Risk Management Framework (RMF), described in NIST SP 800-37 Revision 2, is a seven step process for managing risk to a system across its life. The steps are Prepare, Categorize, Select, Implement, Assess, Authorize and Monitor.</p>
<ol>
<li>Prepare the organization and the system, including roles and risk tolerance.</li>
<li>Categorize the system by the impact of losing confidentiality, integrity or availability, using FIPS 199.</li>
<li>Select a baseline of controls from NIST SP 800-53, using the baselines in SP 800-53B, and tailor it.</li>
<li>Implement the controls and document how.</li>
<li>Assess whether the controls work as intended.</li>
<li>Authorize the system. A senior official accepts the remaining risk and grants an authorization to operate (ATO).</li>
<li>Monitor the controls and the risk continuously.</li>
</ol>
<p>Other frameworks you may see are ISO/IEC 27005 and ISO 31000 for risk management, and OCTAVE, a self directed risk assessment approach. The exam rarely asks you to recite a framework, but it does expect you to know that categorization comes before control selection, and that authorization is a management decision, not a technical one.</p>

<h2>Which threat modeling methods should you know?</h2>
<p>STRIDE, created at Microsoft, sorts threats into six types: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. PASTA (Process for Attack Simulation and Threat Analysis) is a seven stage, risk centered method that starts from business objectives. You may also see DREAD, an older scoring model for ranking threats, and attack trees.</p>

<h2>What is supply chain risk management?</h2>
<p>Supply chain risk management (SCRM) is managing the risk that comes in through vendors, hardware, software and service providers. Your security is only as strong as the weakest supplier with access to your systems or data. The SolarWinds Orion compromise in 2020 is the case everyone cites, where attackers slipped malicious code into a trusted software update.</p>
<p>Exam level controls include assessing suppliers before you sign, writing security requirements and audit rights into contracts, asking for third party assessments such as SOC 2 reports, setting minimum security requirements for vendors and defining service level requirements. For hardware and firmware, watch for tampering, counterfeits and implants (extra hidden components added to a device), and know that a software bill of materials (SBOM) lists the components inside a product so you can track vulnerabilities in them.</p>
<p>Two hardware mitigations are named in the outline. A silicon root of trust is code and keys fixed in a chip at manufacture that can’t be changed later. At power on, it checks the signature of the firmware before letting it run, and each stage then checks the next, so tampered firmware is caught before the system boots. A physically unclonable function (PUF) uses the tiny, random differences every chip picks up during manufacturing to produce a unique fingerprint. Because nobody can copy those physical quirks, a PUF can prove a component is genuine and derive keys that never have to be stored, which makes counterfeits much easier to spot.</p>

<h2>How do security awareness, training and education differ?</h2>
<p>Awareness changes behavior across everyone, with things like posters, phishing simulations and short reminders. Training teaches specific skills to people who need them for their job, such as secure coding for developers. Education builds deeper understanding over a longer time, like a degree or a certification such as the CISSP. Programs should be refreshed at least once a year and whenever things change, and the exam expects them to be measured, for example by tracking phishing simulation click rates over time. Methods worth knowing include social engineering exercises, gamification and security champions inside business units.</p>
`,
    },
    {
      id: 'exam-tips',
      label: 'Exam Tips',
      html: `
<h2>What are the most common Domain 1 mistakes?</h2>
<ul>
<li>Picking a technical fix when the question asks about governance. If senior management hasn’t approved a policy yet, that usually comes first.</li>
<li>Forgetting that people come first. When human safety is one of the options, it’s almost always the right answer.</li>
<li>Mixing up due care and due diligence. Diligence is knowing, care is doing.</li>
<li>Treating risk acceptance as doing nothing. Acceptance is a documented, informed decision by the right authority.</li>
<li>Rushing the math. ARO for “once every 20 years” is 0.05, not 20.</li>
</ul>

<h2>How do you think like a manager on the CISSP?</h2>
<p>ISC2 writes many questions from the point of view of a security leader advising the business. A useful order of priorities when two answers look right:</p>
<ol>
<li>Human life and safety</li>
<li>Following law, regulation and ethics</li>
<li>Senior management’s goals and approved policy</li>
<li>Reducing risk to an acceptable level at a sensible cost</li>
<li>Technical controls</li>
</ol>
<p>Words like “first,” “best” and “most” matter. Several answers may be true, and only one fits the order above.</p>

<h2>Which Domain 1 facts need exact memorization?</h2>
<ul>
<li>The four Code of Ethics canons, in order</li>
<li>SLE, ALE and safeguard value formulas</li>
<li>MTD, RTO, RPO and WRT, and how they relate</li>
<li>The six STRIDE categories</li>
<li>Which policy documents are mandatory (all except guidelines)</li>
</ul>`,
    },
    {
      id: 'practice',
      label: 'Practice Questions',
      html: `
<h2>Domain 1 practice questions</h2>
<p>Try each one before opening the answer. These are written for this course in the style of the exam.</p>

<div class="question">
<p><strong>1.</strong> A warehouse worth $400,000 has a fire exposure factor of 50%. A serious fire is expected once every 25 years. What is the annualized loss expectancy?</p>
<ol type="A"><li>$8,000</li><li>$16,000</li><li>$200,000</li><li>$5,000,000</li></ol>
<details><summary>Show answer</summary><p>A. SLE is $400,000 × 0.5 = $200,000. ARO is 1 ÷ 25 = 0.04. ALE is $200,000 × 0.04 = $8,000. Option C is the SLE, a common trap.</p></details>
</div>

<div class="question">
<p><strong>2.</strong> Your employer asks you to hide a known safety defect in a product from regulators to protect a product launch. Under the ISC2 Code of Ethics, what should guide your decision most?</p>
<ol type="A"><li>Provide diligent and competent service to principals</li><li>Advance and protect the profession</li><li>Protect society, the common good and the infrastructure</li><li>Follow your manager’s direct instructions</li></ol>
<details><summary>Show answer</summary><p>C. The first canon takes priority over service to your employer. Option D isn’t a canon at all.</p></details>
</div>

<div class="question">
<p><strong>3.</strong> A company buys cyber insurance to cover the cost of a possible data breach. Which risk response is this?</p>
<ol type="A"><li>Avoidance</li><li>Transference</li><li>Mitigation</li><li>Acceptance</li></ol>
<details><summary>Show answer</summary><p>B. Insurance shifts the financial impact to another party. The organization still owns the risk to its reputation and its data.</p></details>
</div>

<div class="question">
<p><strong>4.</strong> A business impact analysis finds that order processing can be down for at most 8 hours. Restoring the server takes 5 hours and checking the data takes 2 more. Which statement is correct?</p>
<ol type="A"><li>The RTO is 8 hours</li><li>The plan meets the MTD because 5 + 2 is less than 8</li><li>The RPO is 7 hours</li><li>The plan fails because RTO must equal MTD</li></ol>
<details><summary>Show answer</summary><p>B. RTO (5 hours) plus WRT (2 hours) is 7 hours, which is within the 8 hour MTD. RPO measures tolerable data loss, not recovery time.</p></details>
</div>

<div class="question">
<p><strong>5.</strong> Which document is NOT mandatory?</p>
<ol type="A"><li>Standard</li><li>Procedure</li><li>Baseline</li><li>Guideline</li></ol>
<details><summary>Show answer</summary><p>D. Guidelines are recommendations. Policies, standards, baselines and procedures are all required.</p></details>
</div>

<div class="question">
<p><strong>6.</strong> A new CISO finds that the company has no information security policy. What should the CISO do FIRST?</p>
<ol type="A"><li>Get senior management support and approval to create a security policy</li><li>Buy a next generation firewall</li><li>Run a vulnerability scan of all servers</li><li>Write detailed procedures for the help desk</li></ol>
<details><summary>Show answer</summary><p>A. Policy sets direction for everything else, and it only works with senior management behind it. A scan (C) feels productive, but without a policy there’s no agreed standard to measure results against.</p></details>
</div>

<div class="question">
<p><strong>7.</strong> An EU company discovers a breach of customer personal data. Under GDPR, how soon must it normally notify the supervisory authority?</p>
<ol type="A"><li>Within 24 hours</li><li>Within 30 days</li><li>Only if customers complain</li><li>Within 72 hours of becoming aware of it</li></ol>
<details><summary>Show answer</summary><p>D. GDPR requires notification within 72 hours where feasible. 24 hours (A) is a common guess but isn’t the GDPR rule.</p></details>
</div>

<div class="question">
<p><strong>8.</strong> A company protects its product formula by limiting access and having employees sign nondisclosure agreements. It never files for legal registration. Which protection is it relying on?</p>
<ol type="A"><li>Patent</li><li>Copyright</li><li>Trade secret</li><li>Trademark</li></ol>
<details><summary>Show answer</summary><p>C. A trade secret stays protected only while it stays secret, which is why NDAs and access limits matter. A patent (A) would require publicly disclosing the formula.</p></details>
</div>

<div class="question">
<p><strong>9.</strong> Which control is MOST likely to uncover fraud that an employee is hiding by doing the same task every day?</p>
<ol type="A"><li>Mandatory vacation</li><li>Least privilege</li><li>Background checks</li><li>Nondisclosure agreements</li></ol>
<details><summary>Show answer</summary><p>A. When someone else has to do the work while the employee is away, hidden activity tends to surface. Least privilege (B) limits what a person can do but won’t expose something already going on.</p></details>
</div>

<div class="question">
<p><strong>10.</strong> Which threat category in STRIDE covers an attacker changing data in transit between two systems?</p>
<ol type="A"><li>Spoofing</li><li>Tampering</li><li>Repudiation</li><li>Elevation of privilege</li></ol>
<details><summary>Show answer</summary><p>B. Tampering is unauthorized modification of data. Spoofing (A) is pretending to be someone else, which may be how the attacker got in, but it isn’t the change to the data itself.</p></details>
</div>

<div class="question">
<p><strong>11.</strong> A company is suing a former vendor for breach of contract after a data leak. What standard of proof applies?</p>
<ol type="A"><li>Beyond a reasonable doubt</li><li>Whatever management decides</li><li>Clear and convincing evidence in every case</li><li>Preponderance of the evidence</li></ol>
<details><summary>Show answer</summary><p>D. Civil cases are decided on the preponderance of the evidence, meaning more likely than not. Beyond a reasonable doubt (A) is the criminal standard.</p></details>
</div>

<div class="question">
<p><strong>12.</strong> Management decides a low risk isn’t worth the cost of a control. What MUST happen for this to be valid risk acceptance?</p>
<ol type="A"><li>The risk must be transferred to an insurer</li><li>The IT team must stop monitoring the asset</li><li>The decision must be documented and approved by someone with authority to accept the risk</li><li>The asset must be removed from the risk register</li></ol>
<details><summary>Show answer</summary><p>C. Acceptance is a formal, informed decision by the right person, and the risk stays on the register so it can be reviewed later. Removing it from the register (D) turns acceptance into ignoring the risk.</p></details>
</div>

<div class="question">
<p><strong>13.</strong> Which activity is the BEST example of due diligence?</p>
<ol type="A"><li>Reviewing a cloud provider’s SOC 2 report before signing the contract</li><li>Applying patches every month</li><li>Locking the server room door</li><li>Encrypting backup tapes</li></ol>
<details><summary>Show answer</summary><p>A. Due diligence is the investigation and research before you act. Patching (B) and the other options are due care, the ongoing actions of protecting assets.</p></details>
</div>

<div class="question">
<p><strong>14.</strong> A hardware supplier is found to be shipping devices with tampered firmware. Which program is MOST directly responsible for addressing this risk?</p>
<ol type="A"><li>Security awareness training</li><li>Business impact analysis</li><li>Threat modeling of internal apps</li><li>Supply chain risk management</li></ol>
<details><summary>Show answer</summary><p>D. Supply chain risk management covers risk introduced through suppliers, including hardware and firmware integrity. A BIA (B) tells you how bad an outage would be, not how to manage supplier risk.</p></details>
</div>

<div class="question">
<p><strong>15.</strong> A company wants to know whether its phishing awareness program is working. Which measure is MOST useful?</p>
<ol type="A"><li>The number of posters in the office</li><li>Whether employees signed the acceptable use policy</li><li>The trend in phishing simulation click and report rates over time</li><li>The length of the training videos</li></ol>
<details><summary>Show answer</summary><p>C. A falling click rate and rising report rate show behavior is changing, which is the goal of awareness. A signed policy (B) proves acknowledgment, not changed behavior.</p></details>
</div>`,
    },
    {
      id: 'cheat-sheet',
      label: 'Cheat Sheet',
      html: `
<h2>Domain 1 cheat sheet</h2>
<table>
<tbody>
<tr><th>Exam weight</th><td>16% (largest domain)</td></tr>
<tr><th>Ethics canons</th><td>Society, then honor, then principals, then profession</td></tr>
<tr><th>SLE</th><td>AV × EF</td></tr>
<tr><th>ALE</th><td>SLE × ARO</td></tr>
<tr><th>Safeguard value</th><td>ALE before − ALE after − annual control cost</td></tr>
<tr><th>Risk responses</th><td>Avoid, mitigate, transfer, accept</td></tr>
<tr><th>BIA timing</th><td>RTO + WRT ≤ MTD</td></tr>
<tr><th>RPO</th><td>Tolerable data loss, sets backup frequency</td></tr>
<tr><th>STRIDE</th><td>Spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege</td></tr>
<tr><th>Mandatory documents</th><td>Policy, standard, baseline, procedure (not guidelines)</td></tr>
<tr><th>Due diligence vs due care</th><td>Knowing vs doing</td></tr>
<tr><th>Fraud controls</th><td>Job rotation and mandatory vacation (detect), separation of duties (prevent)</td></tr>
<tr><th>Control functions</th><td>Preventive, detective, corrective, deterrent, recovery, compensating, directive</td></tr>
<tr><th>NIST RMF steps</th><td>Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor</td></tr>
<tr><th>BCP first step</th><td>Senior management support and project scope, then the BCP team, then the BIA</td></tr>
<tr><th>GDPR breach notice</th><td>72 hours to the supervisory authority</td></tr>
<tr><th>Proof standards</th><td>Criminal: beyond a reasonable doubt. Civil: preponderance of the evidence.</td></tr>
<tr><th>Intellectual property</th><td>Copyright (expression), patent (invention, about 20 years), trademark (brand), trade secret (kept secret)</td></tr>
<tr><th>Awareness vs training vs education</th><td>Behavior for everyone, skills for a role, deep understanding over time</td></tr>
</tbody>
</table>`,
    },
  ],

  faq: [
    { q: 'What percentage of the CISSP exam is Domain 1?', a: 'Domain 1, Security and Risk Management, is 16% of the CISSP exam under the ISC2 outline effective April 2024. That makes it the most heavily weighted of the eight domains.' },
    { q: 'Is Domain 1 the hardest CISSP domain?', a: 'Not for everyone, but it trips up technical candidates more than most. The questions reward management judgment over technical depth, so practice choosing the answer a security leader would pick first.' },
    { q: 'Do I need to memorize formulas for CISSP Domain 1?', a: 'Yes. Know SLE = AV × EF, ALE = SLE × ARO and the safeguard value formula. You may also need to convert a frequency like once every 20 years into an ARO of 0.05.' },
    { q: 'What is the order of the ISC2 Code of Ethics canons?', a: 'Protect society first, then act honorably and legally, then serve your principals, then advance the profession. When canons conflict, the earlier one wins.' },
    { q: 'What is the difference between RTO and RPO?', a: 'RTO is how fast a system must be back up. RPO is how much data, measured in time, the business can afford to lose, which decides how often you back up.' },
  ],
};
