// CISSP Domain 6 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 6,
  metaTitle: 'CISSP Domain 6: Security Assessment and Testing (2026)',
  description: 'Free CISSP master class lesson on Domain 6, Security Assessment and Testing: pen tests, vulnerability scans, SOC reports, audits, practice questions, exam tips.',
  h1: 'CISSP Domain 6: Security Assessment and Testing',
  intro: `<p class="lead">Domain 6 covers how you prove security controls actually work, and it’s 12% of your score under the ISC2 exam outline in effect for 2026. It includes assessment and audit strategy, vulnerability scanning, penetration testing, code and interface testing, security metrics, reporting and SOC audit reports.</p>
<p>Most candidates know what a vulnerability scan is. Where they lose points is on the process around the test: who has to approve it, who should perform it, what kind of report answers a customer’s question, and what happens when a finding can’t be fixed. Read every question in this domain with an auditor’s eye for authorization, independence and evidence.</p>`,

  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      html: `
<h2>What does CISSP Domain 6 cover?</h2>
<p>The ISC2 outline splits Domain 6 into five objectives. Here’s each one in plain language.</p>
<table>
<thead><tr><th>Objective</th><th>What it means for the exam</th></tr></thead>
<tbody>
<tr><td>6.1 Assessment, test and audit strategies</td><td>Deciding what to test, how often and by whom, using internal, external and third-party resources, on premises, in the cloud or hybrid</td></tr>
<tr><td>6.2 Security control testing</td><td>Vulnerability assessments, penetration tests and red, blue and purple teams, log reviews, synthetic transactions, benchmarks, code review, misuse cases, coverage analysis, interface testing, breach and attack simulation, compliance checks</td></tr>
<tr><td>6.3 Security process data</td><td>Evidence that security processes work: account management, management review, KPIs and KRIs, backup verification, training records, disaster recovery and business continuity results</td></tr>
<tr><td>6.4 Test output and reporting</td><td>Turning findings into remediation, handling exceptions formally and disclosing vulnerabilities ethically</td></tr>
<tr><td>6.5 Security audits</td><td>Running or supporting internal, external and third-party audits, including where they take place</td></tr>
</tbody>
</table>

<h2>How hard is Domain 6?</h2>
<p>It’s one of the more approachable domains, and that’s the trap. The material feels familiar to anyone who has run a scanner, so people skim it. The exam then asks about SOC report types, the difference between a false positive and a false negative, or who must sign off before a pen test, and those are exact facts with no partial credit. Expect fewer deep technical questions than Domain 4 and more questions about process order and the right type of test for a stated goal.</p>

<h2>How should you study this domain?</h2>
<ol>
<li>Build a one-page comparison of every test type in the Key Concepts tab: what it finds, who runs it and when you’d pick it.</li>
<li>Memorize the SOC 1, SOC 2 and SOC 3 table and the Type I versus Type II split.</li>
<li>Learn the pen test phases and the rule that written authorization comes before anything else.</li>
<li>Work the 15 practice questions and read every explanation.</li>
<li>Review the Exam Tips tab in the last week before your test.</li>
</ol>`,
    },
    {
      id: 'concepts',
      label: 'Key Concepts',
      html: `
<h2>What is the difference between an assessment, a test and an audit?</h2>
<p>A test checks whether a specific control works, an assessment reviews a wider set of controls and gives an opinion on risk, and an audit compares the organization against a defined standard and reports the result to someone accountable. A vulnerability scan is a test. A review of the whole patch management program, including the scans, is an assessment. A formal check of that program against PCI DSS or ISO/IEC 27001 is an audit.</p>
<p>Objective 6.1 is about designing a strategy that mixes all three. A good strategy starts from risk and legal obligations, then sets frequency, scope and who does the work. NIST SP 800-115, the Technical Guide to Information Security Testing and Assessment, and NIST SP 800-53A, which describes how to assess controls, are the two federal references worth recognizing.</p>
<table>
<thead><tr><th>Who performs it</th><th>Typical use</th><th>Main strength</th><th>Main weakness</th></tr></thead>
<tbody>
<tr><td>Internal (the organization’s own staff)</td><td>Ongoing control testing, readiness checks before an audit</td><td>Cheap, frequent, knows the environment</td><td>Limited independence and may share the blind spots of the people who built the controls</td></tr>
<tr><td>External (an outside firm hired by the organization)</td><td>Annual pen tests, independent assessments</td><td>Independence and fresh skills</td><td>Cost, and the firm needs time to learn the environment</td></tr>
<tr><td>Third-party (performed by or for another party, such as a customer or regulator)</td><td>Regulatory exams, customer audits of a supplier, SOC reports</td><td>Highest credibility to outsiders</td><td>The organization controls less of the scope and timing</td></tr>
</tbody>
</table>
<p>Location matters too. The outline names on-premises, cloud and hybrid environments, and each changes what an assessor can reach. On premises, the assessor can inspect physical controls and watch processes happen. In the cloud, much of the stack belongs to the provider. Location also brings in jurisdiction, and a cloud provider may not let your auditors in at all, which is exactly why SOC reports exist.</p>

<h2>What is the difference between a vulnerability assessment and a penetration test?</h2>
<p>A vulnerability assessment finds and ranks weaknesses without exploiting them, while a penetration test actively exploits weaknesses to prove what an attacker could achieve. Both have a place. Most organizations scan often and pen test less often.</p>
<table>
<thead><tr><th>Factor</th><th>Vulnerability assessment</th><th>Penetration test</th></tr></thead>
<tbody>
<tr><td>Goal</td><td>Find as many known weaknesses as possible</td><td>Show real impact by exploiting weaknesses</td></tr>
<tr><td>Method</td><td>Mostly automated scanning against a database of known flaws</td><td>Manual work by skilled testers, supported by tools</td></tr>
<tr><td>Depth</td><td>Broad and shallow</td><td>Narrow and deep, including chained attacks</td></tr>
<tr><td>Risk to systems</td><td>Low</td><td>Higher, since exploits can crash services or change data</td></tr>
<tr><td>Frequency</td><td>Often, from weekly to continuous</td><td>Periodic, often yearly and after major changes</td></tr>
<tr><td>Output</td><td>List of vulnerabilities with severity scores</td><td>Narrative of attack paths, proof of access and remediation advice</td></tr>
</tbody>
</table>
<p>Scans come in two flavors. A non-credentialed (unauthenticated) scan sees a host the way an outside attacker would, through open ports and service banners. A credentialed (authenticated) scan logs in to the host and reads installed software versions, patch levels and configuration directly. Credentialed scans are more accurate and find far more, especially missing patches on the client side.</p>
<p>Know the four possible outcomes of any detection. A false positive is an alert on a problem that doesn’t exist, such as a scanner flagging a patch as missing when it’s installed. A false negative is a real problem the tool missed. A true positive is a correct alert and a true negative is correctly reporting nothing. False positives waste analyst time. False negatives are more dangerous because they create false confidence, and ISC2 tends to treat them as the worse outcome.</p>

<h2>How do CVE and CVSS work?</h2>
<p>Common Vulnerabilities and Exposures (CVE) gives each publicly known vulnerability a unique identifier, and the Common Vulnerability Scoring System (CVSS) rates how severe it is on a scale of 0 to 10. CVE identifiers look like CVE-2021-44228, the year followed by a sequence number. The CVE program has been operated by MITRE and sponsored by CISA, part of the U.S. Department of Homeland Security. The National Vulnerability Database (NVD), maintained by NIST, adds CVSS scores and other detail, though since 2024 many entries rely on scores from the organization that assigned the CVE.</p>
<p>CVSS is maintained by FIRST, the Forum of Incident Response and Security Teams. Its base score describes the vulnerability itself, such as attack vector, complexity, privileges required and impact on confidentiality, integrity and availability. Other metric groups adjust that score for how actively the flaw is exploited and for your own environment. CVSS 4.0, the current version, uses the same qualitative bands as version 3.x.</p>
<table>
<thead><tr><th>CVSS score</th><th>Severity</th></tr></thead>
<tbody>
<tr><td>0.0</td><td>None</td></tr>
<tr><td>0.1 to 3.9</td><td>Low</td></tr>
<tr><td>4.0 to 6.9</td><td>Medium</td></tr>
<tr><td>7.0 to 8.9</td><td>High</td></tr>
<tr><td>9.0 to 10.0</td><td>Critical</td></tr>
</tbody>
</table>
<p>Both belong to the Security Content Automation Protocol (SCAP), a NIST suite that also includes Common Platform Enumeration (CPE) for naming products and Common Configuration Enumeration (CCE) for naming configuration settings. Don’t confuse CVE with Common Weakness Enumeration (CWE). CVE names a specific flaw in a specific product. CWE names a category of mistake, such as SQL injection or buffer overflow.</p>

<h2>What are the phases of a penetration test?</h2>
<p>NIST SP 800-115 describes four phases: planning, discovery, attack and reporting. Many references split those into finer steps.</p>
<ol>
<li>Planning. Agree on scope, goals, timing, contacts and the rules of engagement, and get written authorization.</li>
<li>Reconnaissance. Gather information passively, such as DNS records, public filings, job postings and social media.</li>
<li>Scanning and enumeration. Identify live hosts, open ports, services and versions, often with a tool like Nmap.</li>
<li>Vulnerability analysis. Match what you found to known weaknesses.</li>
<li>Exploitation. Attempt to gain access, then escalate privileges and pivot to other systems.</li>
<li>Reporting. Document findings, evidence, risk ratings and recommended fixes, then clean up any tools or accounts left behind.</li>
</ol>
<p>Written authorization is the single most tested fact here. Without signed permission from someone with the authority to grant it, usually senior management or the system owner, a pen test is an unauthorized intrusion and can be a crime. The rules of engagement (RoE) document spells out what is in and out of scope, IP ranges, permitted techniques, testing windows, whether social engineering or denial of service is allowed, how sensitive data found during the test is handled and who to call if something breaks. If a tester discovers signs of a real compromise mid-test, the usual right answer is to stop and notify the designated contact, not keep testing.</p>

<h2>What is the difference between black box, white box and gray box testing?</h2>
<p>The difference is how much the testers know before they start. Black box testing is zero knowledge, white box is full knowledge and gray box is partial knowledge.</p>
<table>
<thead><tr><th>Type</th><th>Also called</th><th>What testers get</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Black box</td><td>Zero knowledge</td><td>Little or nothing beyond a target name or IP range</td><td>Simulating an outside attacker</td></tr>
<tr><td>Gray box</td><td>Partial knowledge</td><td>Some details, such as network diagrams or a user account</td><td>Simulating an insider or a compromised user, with less time spent on discovery</td></tr>
<tr><td>White box</td><td>Full knowledge</td><td>Source code, architecture, credentials and configurations</td><td>Finding the most flaws in the least time</td></tr>
</tbody>
</table>
<p>A separate question is what the defenders know. In a blind test the testers have only public information, but the security staff know a test is coming. In a double-blind test the security staff aren’t told either, so the exercise also measures detection and response. In a targeted test both sides know and work together. Black box is the most realistic, but white box finds the most flaws for a limited budget.</p>

<h2>What do red, blue and purple teams do?</h2>
<p>The red team attacks, the blue team defends and the purple team brings the two together so the defenders learn from each attack in real time. Red team exercises go beyond a normal pen test. They pursue a specific objective, such as reaching a payroll database, over weeks, and they mix technical, physical and social engineering techniques the way a real adversary would.</p>
<p>The blue team is usually the security operations center. A purple team is often a way of working, not a separate group, where attackers share techniques as they go and defenders tune detections on the spot. Some exercises also use a white team as referee to set rules and judge results.</p>
<p>Breach and attack simulation (BAS) automates part of this. BAS platforms run safe, scripted versions of known attacker techniques against production controls on a schedule. They’re good at confirming detections still work and poor at the creative chaining a human red team does.</p>

<h2>What is the difference between static and dynamic testing?</h2>
<p>Static testing examines code without running it, and dynamic testing examines software while it runs. Static Application Security Testing (SAST) scans source code, bytecode or binaries for flaws like hard-coded passwords or unsafe functions. It works early in development and points to the exact line, but it produces many false positives and can’t see runtime or configuration problems. Dynamic Application Security Testing (DAST) attacks a running application from the outside, the way a black box tester would. It finds problems that only show up at runtime, but it can’t tell you which line of code caused them.</p>
<p>Code review is the human side of static testing. The most formal version is the Fagan inspection, which has six steps: planning, overview, preparation, inspection, rework and follow-up. Lighter peer reviews catch less but cost less.</p>
<p>Fuzzing is a dynamic technique that feeds a program large volumes of invalid, unexpected or random input to see whether it crashes or behaves badly. There are two kinds.</p>
<table>
<thead><tr><th>Fuzzing type</th><th>How inputs are made</th><th>Tradeoff</th></tr></thead>
<tbody>
<tr><td>Mutation (dumb) fuzzing</td><td>Takes real, valid input samples and changes them, for example by flipping bits</td><td>Quick to set up, needs no knowledge of the format, may miss deep logic</td></tr>
<tr><td>Generation (intelligent) fuzzing</td><td>Builds new inputs from a model of the file format or protocol</td><td>More setup work, reaches deeper code paths</td></tr>
</tbody>
</table>

<h2>What are misuse case testing, coverage analysis and interface testing?</h2>
<p>These three check different gaps in normal functional testing. Misuse case testing, sometimes called abuse case testing, flips the usual use case around. Instead of “a customer updates their address,” the tester writes “an attacker changes another customer’s address by editing the account number in the request” and checks that the application stops it.</p>
<p>Coverage analysis measures how much of the software your tests actually exercised. The simple formula is test coverage = number of use cases tested ÷ total number of use cases. If you test 150 of 200 use cases, coverage is 75%. Code-level coverage can also be measured by statement, branch, condition, function or loop.</p>
<p>Interface testing checks the points where components or people meet a system. The outline names three:</p>
<ul>
<li>User interfaces, where testers check input validation, error messages that leak detail and whether hidden or disabled controls can be forced.</li>
<li>Network interfaces, where testers check open ports, protocols and how a service handles malformed traffic.</li>
<li>Application programming interfaces (APIs), where testers check authentication on every call, authorization on every object, rate limiting and input handling. The OWASP API Security Top 10 is a useful list of what goes wrong.</li>
</ul>

<h2>What is the difference between real user monitoring and synthetic transactions?</h2>
<p>Real user monitoring (RUM) is passive and records what actual users experience, while synthetic transactions are scripted actions that a tool runs on a schedule whether or not anyone is using the system. RUM only reports problems after a real user has hit them. Synthetic transactions are proactive. A script that logs in, searches and checks out every five minutes will catch a broken checkout at 3 a.m. before customers arrive.</p>
<p>Benchmarks and compliance checks sit next to this objective. A benchmark is a known secure configuration you measure against, such as the CIS Benchmarks or the U.S. Defense Information Systems Agency’s Security Technical Implementation Guides (STIGs). A compliance check compares systems against a required standard. PCI DSS, for example, requires quarterly external vulnerability scans by an Approved Scanning Vendor (ASV). SCAP-based tools can automate both.</p>

<h2>Why does log review depend on time synchronization?</h2>
<p>Log review only works if events from different systems can be put in the right order, and that requires every device to share the same clock. If a firewall is four minutes fast and a domain controller is two minutes slow, an analyst can’t tell whether the login came before or after the connection, and the timeline won’t hold up as evidence. Network Time Protocol (NTP), which runs on UDP port 123, keeps clocks aligned by syncing to a hierarchy of time sources called strata. Stratum 0 is a reference clock such as an atomic or GPS clock, stratum 1 servers connect to it directly, and so on down.</p>
<p>Other log review points the exam likes:</p>
<ul>
<li>Send logs to a central server or a security information and event management (SIEM) system so an attacker who owns one host can’t erase the trail.</li>
<li>Protect log integrity with restricted access, hashing or write once read many (WORM) storage.</li>
<li>Use clipping levels, thresholds that ignore routine noise such as one failed login but alert on five in a row.</li>
<li>When there are too many logs to read, use sampling. Statistical sampling uses random selection so the result can be projected to the whole set. Nonstatistical sampling relies on the reviewer’s judgment.</li>
</ul>

<h2>What security process data should you collect?</h2>
<p>Objective 6.3 asks for evidence that security processes keep working over time. A control that only exists on paper doesn’t count. The outline names six sources.</p>
<table>
<thead><tr><th>Process</th><th>Example evidence</th></tr></thead>
<tbody>
<tr><td>Account management</td><td>Accounts compared against HR records, privileged account reviews, time from termination to disablement</td></tr>
<tr><td>Management review and approval</td><td>Signed access recertifications, approved risk acceptances, meeting minutes showing leadership reviewed metrics</td></tr>
<tr><td>Key performance and risk indicators</td><td>Patch compliance rate, mean time to remediate, open critical findings</td></tr>
<tr><td>Backup verification data</td><td>Results of test restores, beyond job success messages</td></tr>
<tr><td>Training and awareness</td><td>Completion rates, phishing simulation click rates over time</td></tr>
<tr><td>Disaster recovery and business continuity</td><td>Test results, whether RTOs were met, lessons learned and plan updates</td></tr>
</tbody>
</table>
<p>The difference between a key performance indicator (KPI) and a key risk indicator (KRI) is direction. A KPI looks back and measures how well a process is performing against its goal, such as 97% of critical patches applied within 14 days. A KRI looks forward and warns that risk is rising toward the organization’s risk appetite, such as a growing count of internet-facing systems with known critical vulnerabilities.</p>
<p>For backups, a job log that says “completed” only shows the copy ran. Verification means restoring data, for example a sample of files or a whole database to a test server, and checking that it’s complete and usable.</p>

<h2>What happens after testing finds a problem?</h2>
<p>Findings go into a report, the report drives remediation and anything that can’t be fixed goes through a formal exception process. A good report has an executive summary in business language for leadership and a technical section with evidence, affected systems, severity and specific fixes for the people doing the work. Keep reports confidential, since a pen test report is a map of how to break in.</p>
<p>Remediation should be prioritized by risk, usually severity combined with asset value and exposure, and then verified with a retest. A fix that hasn’t been retested is still an open finding.</p>
<p>Exception handling covers findings the business can’t or won’t fix right away, such as a legacy application that breaks when patched. A proper exception is documented, explains the business reason, describes compensating controls, is approved by the risk or system owner with the authority to accept that risk and has an expiration or review date. An undocumented exception is just an ignored vulnerability.</p>
<p>Ethical disclosure applies when you find a flaw in someone else’s product. Responsible or coordinated disclosure means telling the vendor privately and giving them a reasonable window to release a fix before going public. Many researchers use a fixed deadline, often 90 days. Full disclosure means publishing immediately, before a patch exists. ISC2 favors coordinated disclosure, which also fits the Code of Ethics canon to protect society.</p>

<h2>What are SOC 1, SOC 2 and SOC 3 reports?</h2>
<p>System and Organization Controls (SOC) reports are independent audit reports on a service organization’s controls, issued by a CPA firm under the American Institute of Certified Public Accountants (AICPA) attestation standards, specifically Statement on Standards for Attestation Engagements No. 18 (SSAE 18). They let a customer rely on a provider’s controls without auditing the provider itself.</p>
<table>
<thead><tr><th>Report</th><th>Focus</th><th>Audience</th><th>Detail</th></tr></thead>
<tbody>
<tr><td>SOC 1</td><td>Controls relevant to customers’ financial reporting</td><td>Customers and their financial auditors</td><td>Detailed, restricted use</td></tr>
<tr><td>SOC 2</td><td>Trust Services Criteria: security, availability, processing integrity, confidentiality and privacy</td><td>Customers, prospects and regulators, usually under NDA</td><td>Detailed, includes tests and results, restricted use</td></tr>
<tr><td>SOC 3</td><td>The same Trust Services Criteria as SOC 2</td><td>Anyone (general use)</td><td>Short summary with the auditor’s opinion, no detailed test results</td></tr>
</tbody>
</table>
<p>SOC 1 and SOC 2 each come in two types. A Type I report gives an opinion on the design of controls at a single point in time. A Type II report covers both design and operating effectiveness over a period, commonly 6 to 12 months, and includes the auditor’s tests of whether controls actually ran.</p>
<p>If a question asks how a customer can confirm a cloud provider’s security controls have worked over time, the answer is a SOC 2 Type II. The question is about security rather than financial reporting, which rules out SOC 1, it wants detail, which rules out SOC 3, and it asks about a period of time, which rules out Type I.</p>

<h2>Who does what in a security audit, and why must auditors be independent?</h2>
<p>Auditors must be independent because an audit is only worth something if the person giving the opinion has no stake in the outcome. An auditor who reports to the manager whose controls are being reviewed, or who designed those controls, can’t give an objective opinion, and outsiders won’t trust it.</p>
<p>The common roles are:</p>
<ul>
<li>Senior management and the board, who are accountable for the control environment and receive the results.</li>
<li>The audit committee of the board, which oversees the audit function. Internal audit should report to it, not to the CIO or CISO.</li>
<li>Internal auditors, employees who test controls throughout the year.</li>
<li>External auditors, outside firms that give independent opinions, including SOC reports and certification audits such as ISO/IEC 27001.</li>
<li>The auditee, the business unit or system owner being audited, who provides evidence and owns the fixes.</li>
</ul>
<p>An audit runs through planning, fieldwork, a draft report reviewed with management, a final report and follow-up. When a question asks who should receive audit findings or who internal audit should answer to, pick the most senior, most independent option.</p>`,
    },
    {
      id: 'exam-tips',
      label: 'Exam Tips',
      html: `
<h2>What are the most common Domain 6 mistakes?</h2>
<ul>
<li>Starting a pen test, even a scan, without written authorization. If the scenario hasn’t mentioned signed approval, getting it is usually the first step.</li>
<li>Mixing up false positives and false negatives. A false negative is the missed real problem, and it’s the more dangerous one.</li>
<li>Choosing SOC 1 for a security question. SOC 1 is about financial reporting controls. Security and availability live in SOC 2.</li>
<li>Choosing a Type I report when the question says “over a period” or “operating effectiveness.” That’s Type II.</li>
<li>Treating a successful backup job as proof backups work. Only a test restore proves that.</li>
<li>Letting the team that built a control audit it. Independence beats convenience on this exam.</li>
<li>Assuming black box is always best. It’s the most realistic, but white box finds more per dollar spent.</li>
</ul>

<h2>How does ISC2 frame Domain 6 questions?</h2>
<p>Most Domain 6 questions give you a goal and ask which test, report or metric meets it. Read for the goal words. “Proactive” or “when no users are online” means synthetic transactions. “Without exploiting” means a vulnerability assessment. “Prove an attacker could reach” means a penetration test. “Customer wants assurance” means a SOC report, and the type depends on whether they need detail and a period of time.</p>
<p>The second common pattern is process order. ISC2 wants authorization before testing, rules of engagement before the first packet, a report to the right level of management after testing and a retest after remediation. When an answer skips a step or puts the technical action ahead of the approval, it’s usually wrong. And when a tester finds something outside the agreed scope, such as evidence of a real breach, the answer is to stop and report through the agreed contact.</p>

<h2>Which Domain 6 facts need exact memorization?</h2>
<ul>
<li>SOC 1 is financial reporting, SOC 2 is the Trust Services Criteria with detail, SOC 3 is a general use summary</li>
<li>Type I is design at a point in time, Type II is design and operating effectiveness over a period</li>
<li>SOC reports are issued under SSAE 18 from the AICPA</li>
<li>Black box is zero knowledge, gray box is partial, white box is full</li>
<li>Mutation fuzzing changes real inputs, generation fuzzing builds inputs from a model</li>
<li>CVSS runs 0 to 10, with 7.0 to 8.9 High and 9.0 to 10.0 Critical in versions 3.x and 4.0</li>
<li>NTP uses UDP port 123</li>
<li>Test coverage = use cases tested ÷ total use cases</li>
<li>NIST SP 800-115 pen test phases: planning, discovery, attack, reporting</li>
<li>Fagan inspection steps: planning, overview, preparation, inspection, rework, follow-up</li>
</ul>`,
    },
    {
      id: 'practice',
      label: 'Practice Questions',
      html: `
<h2>Domain 6 practice questions</h2>
<p>Try each one before opening the answer. These are written for this course in the style of the exam.</p>

<div class="question">
<p><strong>1.</strong> An outside firm is ready to begin a penetration test of your company’s web applications on Monday. On Friday you realize that only the IT director has agreed to the test by email. What should you do FIRST?</p>
<ol type="A"><li>Let the test start, since the IT director owns the systems</li><li>Ask the firm to limit the first week to passive reconnaissance</li><li>Get signed authorization from senior management and document the rules of engagement</li><li>Notify the security operations center so it doesn’t block the testers</li></ol>
<details><summary>Show answer</summary><p>C. A pen test needs written authorization from someone with the authority to accept the risk, plus agreed rules of engagement, before any testing starts. Option A is tempting, but an informal email from one director isn’t formal authorization, and it leaves scope, timing and emergency contacts undefined.</p></details>
</div>

<div class="question">
<p><strong>2.</strong> A hospital is evaluating a cloud provider and wants independent, detailed evidence that the provider’s security and availability controls worked throughout the past year. Which report should it request?</p>
<ol type="A"><li>SOC 2 Type II</li><li>SOC 1 Type II</li><li>SOC 2 Type I</li><li>SOC 3</li></ol>
<details><summary>Show answer</summary><p>A. SOC 2 covers the Trust Services Criteria, including security and availability, and Type II tests operating effectiveness over a period. Option C is the closest wrong answer, but a Type I only covers design at a single point in time. SOC 1 is about financial reporting and SOC 3 lacks the detail.</p></details>
</div>

<div class="question">
<p><strong>3.</strong> A vulnerability scan reports that a database server is missing a security patch. An administrator logs in and confirms the patch was installed last month. What does this finding represent?</p>
<ol type="A"><li>A true positive</li><li>A false negative</li><li>A true negative</li><li>A false positive</li></ol>
<details><summary>Show answer</summary><p>D. The scanner raised an alert for a problem that doesn’t exist, which is a false positive. A false negative, option B, is the reverse, where a real vulnerability goes unreported. Running credentialed scans usually cuts down on this kind of error.</p></details>
</div>

<div class="question">
<p><strong>4.</strong> An online retailer wants to know about checkout failures before customers wake up and start shopping. Which approach BEST meets this goal?</p>
<ol type="A"><li>Real user monitoring</li><li>Synthetic transactions</li><li>Weekly log review</li><li>A credentialed vulnerability scan</li></ol>
<details><summary>Show answer</summary><p>B. Synthetic transactions run scripted actions on a schedule whether or not real users are present, so they catch failures proactively. Real user monitoring, option A, only sees problems after actual users experience them.</p></details>
</div>

<div class="question">
<p><strong>5.</strong> A tester collects a few hundred valid image files, randomly flips bits in each one and feeds them to an image parser to look for crashes. What technique is this?</p>
<ol type="A"><li>Generation fuzzing</li><li>Mutation fuzzing</li><li>Static application security testing</li><li>Misuse case testing</li></ol>
<details><summary>Show answer</summary><p>B. Mutation fuzzing alters existing valid inputs. Generation fuzzing, option A, builds new inputs from a model of the file format, which this tester didn’t do.</p></details>
</div>

<div class="question">
<p><strong>6.</strong> During an incident investigation, analysts find that firewall, proxy and server logs show events in an order that can’t be correct. Which control would BEST prevent this problem in future investigations?</p>
<ol type="A"><li>Increase log retention to one year</li><li>Store logs on write once read many media</li><li>Synchronize all device clocks with Network Time Protocol</li><li>Lower clipping levels on the firewall</li></ol>
<details><summary>Show answer</summary><p>C. Inconsistent ordering across devices points to clock drift, and NTP keeps timestamps aligned so a timeline can be rebuilt. Option B protects log integrity, which matters for evidence, but WORM storage does nothing for timestamps that were wrong when written.</p></details>
</div>

<div class="question">
<p><strong>7.</strong> Midway through an authorized penetration test, a tester finds an unknown web shell and outbound connections to an unfamiliar IP address, which suggest a real attacker is already inside. What should the tester do FIRST?</p>
<ol type="A"><li>Stop testing and notify the designated contact named in the rules of engagement</li><li>Remove the web shell to protect the organization</li><li>Continue the test and include the finding in the final report</li><li>Trace the external IP address to identify the attacker</li></ol>
<details><summary>Show answer</summary><p>A. A likely real compromise is outside the test’s scope and needs the organization’s incident response process right away. Option B feels helpful, but removing the shell destroys evidence and could tip off the attacker, and it isn’t the tester’s decision to make.</p></details>
</div>

<div class="question">
<p><strong>8.</strong> A development team has documented 240 use cases for a new application. Its security test suite exercises 180 of them. What is the test coverage?</p>
<ol type="A"><li>25%</li><li>60%</li><li>133%</li><li>75%</li></ol>
<details><summary>Show answer</summary><p>D. Coverage is use cases tested divided by total use cases, so 180 ÷ 240 = 0.75, or 75%. Option A is the untested portion, and option C comes from dividing the wrong way.</p></details>
</div>

<div class="question">
<p><strong>9.</strong> The CISO wants a metric that warns the board when the organization’s exposure is rising toward its stated risk appetite. What type of metric is this?</p>
<ol type="A"><li>Key performance indicator</li><li>Service level agreement</li><li>Key risk indicator</li><li>Recovery point objective</li></ol>
<details><summary>Show answer</summary><p>C. A KRI is a forward-looking signal that risk is increasing. A KPI, option A, measures how well a process met its target, which looks backward at performance rather than warning about future exposure.</p></details>
</div>

<div class="question">
<p><strong>10.</strong> The internal audit team reports to the CIO, and most of the controls it audits are run by the CIO’s department. What is the BEST way to address this?</p>
<ol type="A"><li>Have the CISO review all internal audit reports before release</li><li>Have internal audit report to the audit committee of the board</li><li>Replace internal audit with an annual external audit</li><li>Rotate internal auditors between IT teams every year</li></ol>
<details><summary>Show answer</summary><p>B. Reporting to the audit committee gives internal audit independence from the people it audits. Option C adds independence for one audit a year but gives up continuous internal oversight, and it doesn’t fix the reporting line problem.</p></details>
</div>

<div class="question">
<p><strong>11.</strong> A critical patch breaks a legacy manufacturing application, and the vendor says a fix is six months away. What is the BEST way to handle the unpatched systems?</p>
<ol type="A"><li>Document a formal exception with compensating controls, owner approval and an expiration date</li><li>Apply the patch anyway, since critical patches take priority over availability</li><li>Remove the systems from the vulnerability scan scope until the vendor fix arrives</li><li>Mark the finding as a false positive in the scanning tool</li></ol>
<details><summary>Show answer</summary><p>A. A formal exception records the business reason, adds compensating controls such as network isolation and has the right owner accept the remaining risk for a set time. Option B ignores the business impact. Options C and D hide the risk rather than manage it.</p></details>
</div>

<div class="question">
<p><strong>12.</strong> A security researcher finds a serious vulnerability in a widely used router. Which approach is the MOST ethical?</p>
<ol type="A"><li>Publish full details immediately so users can protect themselves</li><li>Sell the details to a vulnerability broker who will handle disclosure</li><li>Keep the finding private to avoid helping attackers</li><li>Report it privately to the vendor and allow reasonable time for a fix before public disclosure</li></ol>
<details><summary>Show answer</summary><p>D. Coordinated disclosure gives the vendor time to patch while still committing to make the issue public. Option A is tempting because it informs users, but publishing before a fix exists gives attackers a head start on every unpatched router.</p></details>
</div>

<div class="question">
<p><strong>13.</strong> Testers are given a network diagram and a standard employee account, but no source code or administrator credentials. What type of test is this?</p>
<ol type="A"><li>Black box</li><li>Gray box</li><li>White box</li><li>Double-blind</li></ol>
<details><summary>Show answer</summary><p>B. Some knowledge and limited access make this a partial knowledge, or gray box, test. Option C would require full knowledge, such as source code and administrator access. Double-blind describes what the defenders know, not the testers.</p></details>
</div>

<div class="question">
<p><strong>14.</strong> An auditor needs to confirm that accounts of departed employees are being disabled on time. What is the BEST evidence to examine?</p>
<ol type="A"><li>The written account termination procedure</li><li>Interviews with the help desk staff who disable accounts</li><li>A sample of HR termination records compared with account disable dates in the directory</li><li>The number of accounts created in the past quarter</li></ol>
<details><summary>Show answer</summary><p>C. Comparing HR records to actual system data shows whether the process works in practice. Option A only shows the process is designed, not that anyone follows it, which is the same gap a Type I report has compared to a Type II.</p></details>
</div>

<div class="question">
<p><strong>15.</strong> Nightly backup jobs have reported success every day for a year. Management asks how to be sure the backups can be used in a disaster. What is the BEST answer?</p>
<ol type="A"><li>Perform periodic test restores and check that the restored data is complete and usable</li><li>Review the backup job logs for any warnings</li><li>Compare backup file sizes with the size of the source data</li><li>Encrypt the backup media and store copies off site</li></ol>
<details><summary>Show answer</summary><p>A. Only a restore proves a backup can be recovered. Option B is the tempting choice, but job logs show the copy ran, not that the data is intact or restorable.</p></details>
</div>`,
    },
    {
      id: 'cheat-sheet',
      label: 'Cheat Sheet',
      html: `
<h2>Domain 6 cheat sheet</h2>
<table>
<tbody>
<tr><th>Exam weight</th><td>12%</td></tr>
<tr><th>Vulnerability assessment vs pen test</th><td>Find and rank weaknesses vs exploit them to prove impact</td></tr>
<tr><th>Before any pen test</th><td>Written authorization from senior management plus rules of engagement</td></tr>
<tr><th>NIST SP 800-115 phases</th><td>Planning, discovery, attack, reporting</td></tr>
<tr><th>Knowledge levels</th><td>Black box zero, gray box partial, white box full</td></tr>
<tr><th>Blind vs double-blind</th><td>Defenders know vs defenders don’t know</td></tr>
<tr><th>Teams</th><td>Red attacks, blue defends, purple shares in real time, white referees</td></tr>
<tr><th>False negative</th><td>Real problem missed, the more dangerous error</td></tr>
<tr><th>Credentialed scan</th><td>Logs in, more accurate, finds missing patches</td></tr>
<tr><th>CVE vs CVSS</th><td>Unique ID for a flaw vs 0 to 10 severity score</td></tr>
<tr><th>SAST vs DAST</th><td>Code at rest, white box vs running app, black box</td></tr>
<tr><th>Fuzzing</th><td>Mutation alters real input, generation builds from a model</td></tr>
<tr><th>Synthetic vs RUM</th><td>Scripted and proactive vs passive real user data</td></tr>
<tr><th>Time sync</th><td>NTP on UDP 123 keeps log timelines accurate</td></tr>
<tr><th>KPI vs KRI</th><td>Past performance vs warning of rising risk</td></tr>
<tr><th>SOC 1, 2, 3</th><td>Financial reporting, detailed Trust Services Criteria, public summary</td></tr>
<tr><th>Type I vs Type II</th><td>Design at a point in time vs operating effectiveness over a period</td></tr>
<tr><th>Audit independence</th><td>Internal audit reports to the board’s audit committee</td></tr>
</tbody>
</table>`,
    },
  ],

  faq: [
    { q: 'What percentage of the CISSP exam is Domain 6?', a: 'Domain 6, Security Assessment and Testing, is 12% of the CISSP exam under the ISC2 outline effective April 2024. It’s one of the smaller domains but still worth roughly one question in eight.' },
    { q: 'What is the difference between a vulnerability scan and a penetration test?', a: 'A vulnerability scan finds and ranks known weaknesses without exploiting them. A penetration test goes further and actually exploits weaknesses to show what an attacker could reach, which is why it needs written authorization and rules of engagement first.' },
    { q: 'Which SOC report do I need to know for the CISSP?', a: 'Know all three. SOC 1 covers financial reporting controls, SOC 2 gives detailed results on security and the other Trust Services Criteria, and SOC 3 is a short public version of SOC 2. Type I looks at design at one point in time and Type II tests operating effectiveness over a period.' },
    { q: 'Is a false positive or a false negative worse?', a: 'A false negative is usually worse because a real problem goes unnoticed and people assume they’re safe. False positives cost time and can cause alert fatigue, but at least someone looks at them.' },
    { q: 'Do I need to know CVSS scores for the CISSP exam?', a: 'You should know that CVSS rates severity from 0 to 10 and that CVE is the identifier for a specific vulnerability. Knowing the CVSS bands, which are the same in 3.x and the current 4.0, such as 7.0 to 8.9 for High and 9.0 and above for Critical, is enough for most questions.' },
  ],
};
