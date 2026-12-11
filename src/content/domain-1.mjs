// CISSP Domain 1 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 1,
  metaTitle: 'CISSP Domain 1: Security and Risk Management (2026)',
  description: 'Free CISSP master class lesson on Domain 1, Security and Risk Management: ethics, governance, risk math, BIA terms, practice questions and exam tips.',
  h1: 'CISSP Domain 1: Security and Risk Management',
  intro: `<p class="lead">Domain 1 is the largest part of the CISSP exam at 16% of your score under the ISC2 exam outline in effect for 2026. It covers the ISC2 Code of Ethics, security governance, law and compliance, policy, business continuity requirements, personnel security, risk management, threat modeling and supply chain risk.</p>
<p>It’s also the domain that sets the mindset for the whole exam. Most Domain 1 questions ask what a security manager should do, not what an engineer would configure. If you keep that lens, a lot of tricky questions in the other seven domains get easier too.</p>`,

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
<tr><td>1.7 Business continuity requirements</td><td>Project scope and the business impact analysis (BIA)</td></tr>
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

<h2>What is the CIA triad?</h2>
<p>Confidentiality keeps information away from people who shouldn’t see it. Integrity makes sure data isn’t changed without authorization. Availability means systems and data are there when authorized users need them. The exam also adds authenticity (proof that something is genuine) and nonrepudiation (a sender can’t later deny an action, usually backed by digital signatures).</p>

<h2>What is the difference between due care and due diligence?</h2>
<p>Due diligence is the research and planning: knowing your risks, assessing vendors, understanding what the law requires. Due care is acting on it: actually putting reasonable controls in place and keeping them running. A common memory trick is “diligence is doing your homework, care is doing the right thing.” Failing at due care is what usually gets an organization found negligent.</p>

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

<h2>How do you calculate risk on the CISSP exam?</h2>
<p>Quantitative risk analysis uses three formulas you should know cold.</p>
<ul>
<li>Single loss expectancy: SLE = asset value (AV) × exposure factor (EF)</li>
<li>Annualized loss expectancy: ALE = SLE × annualized rate of occurrence (ARO)</li>
<li>Value of a safeguard = ALE before the control − ALE after the control − annual cost of the control</li>
</ul>
<p>Worked example: a $200,000 server room has a flood exposure factor of 25%, so SLE is $50,000. Floods are expected once every 10 years, so ARO is 0.1 and ALE is $5,000 a year. A control that costs $8,000 a year to stop a $5,000 a year loss isn’t worth buying.</p>
<p>Qualitative analysis ranks risk with categories like high, medium and low, often on a likelihood and impact matrix. It’s faster and works when you can’t put a solid dollar value on an asset.</p>

<h2>What are the four ways to respond to risk?</h2>
<ul>
<li>Avoid it by stopping the activity that creates the risk.</li>
<li>Mitigate (reduce) it with controls.</li>
<li>Transfer (share) it, usually through insurance or a contract.</li>
<li>Accept it, which requires a documented decision by someone with the authority to accept.</li>
</ul>
<p>Ignoring a risk is never a valid answer. Residual risk is what remains after your controls, and total risk is the risk before any controls are applied.</p>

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

<h2>Which threat modeling methods should you know?</h2>
<p>STRIDE, created at Microsoft, sorts threats into six types: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. PASTA (Process for Attack Simulation and Threat Analysis) is a seven stage, risk centered method that starts from business objectives. You may also see DREAD, an older scoring model for ranking threats, and attack trees.</p>

<h2>What should you know about personnel security?</h2>
<p>Expect questions on background checks before hire, nondisclosure agreements, job rotation and mandatory vacations (both help uncover fraud), separation of duties and least privilege. On termination, access should be removed at or before the moment the person is told, and an escort plus exit interview are standard for sensitive roles.</p>`,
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
<tr><th>Fraud detection controls</th><td>Job rotation, mandatory vacation, separation of duties</td></tr>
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
