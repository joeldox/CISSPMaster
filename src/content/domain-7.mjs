// CISSP Domain 7 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 7,
  metaTitle: 'CISSP Domain 7: Security Operations Study Guide (2026)',
  description: 'Free CISSP master class lesson on Domain 7, Security Operations: forensics, incident response, backups, RAID, DR tests, physical security and exam questions.',
  h1: 'CISSP Domain 7: Security Operations',
  intro: `<p class="lead">Domain 7, Security Operations, is 13% of the CISSP exam under the ISC2 exam outline in effect for 2026, which makes it one of the heavier domains. It covers investigations and evidence, logging and monitoring, configuration and change management, incident response, patching, backups, disaster recovery, business continuity exercises and physical and personnel security.</p>
<p>This is the domain where working admins feel at home and then lose points anyway. The questions rarely ask how to configure a tool. They ask what should happen first when evidence is at risk, a change is urgent or a disaster plan hasn’t been tested. Learn the sequences (evidence handling, incident steps, backup restores, test types) and you’ll pick up easy marks that other candidates give away.</p>`,

  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      html: `
<h2>What does CISSP Domain 7 cover?</h2>
<p>The ISC2 outline splits Domain 7 into 15 objectives, more than any other domain. Here’s each one in plain language.</p>
<table>
<thead><tr><th>Objective</th><th>What it means for the exam</th></tr></thead>
<tbody>
<tr><td>7.1 Investigations</td><td>Evidence collection and handling, chain of custody, reporting, investigative techniques, digital forensics and the artifacts you collect from data, computers, networks and mobile devices</td></tr>
<tr><td>7.2 Logging and monitoring</td><td>IDS and IPS, SIEM, SOAR, continuous monitoring and tuning, egress monitoring, log management, threat intelligence and hunting, and UEBA</td></tr>
<tr><td>7.3 Configuration management</td><td>Provisioning systems, building secure baselines and automating both</td></tr>
<tr><td>7.4 Foundational security operations concepts</td><td>Need to know, least privilege, separation of duties, privileged account management, job rotation and service level agreements</td></tr>
<tr><td>7.5 Resource protection</td><td>Media management, media protection and sanitization, and protecting data at rest and in transit</td></tr>
<tr><td>7.6 Incident management</td><td>The seven ISC2 steps from detection to lessons learned</td></tr>
<tr><td>7.7 Detective and preventive measures</td><td>Firewalls, IDS and IPS, allow and deny lists, managed security services, sandboxing, honeypots, anti-malware and machine learning tools</td></tr>
<tr><td>7.8 Patch and vulnerability management</td><td>Finding, testing, deploying and verifying fixes</td></tr>
<tr><td>7.9 Change management</td><td>Requesting, approving, testing, implementing and documenting changes</td></tr>
<tr><td>7.10 Recovery strategies</td><td>Backup types and storage, recovery sites, multiple processing sites, high availability, quality of service and fault tolerance</td></tr>
<tr><td>7.11 Disaster recovery processes</td><td>Response, personnel, communications, assessment, restoration, training and lessons learned</td></tr>
<tr><td>7.12 Testing disaster recovery plans</td><td>Read-through, walkthrough, simulation, parallel and full interruption tests, and who you tell about them</td></tr>
<tr><td>7.13 Business continuity exercises</td><td>Taking part in BCP planning and exercises so the plan works in practice</td></tr>
<tr><td>7.14 Physical security</td><td>Perimeter and internal controls such as fences, lighting, locks, guards and access control vestibules</td></tr>
<tr><td>7.15 Personnel safety and security</td><td>Travel, security training and awareness, emergency management and duress</td></tr>
</tbody>
</table>

<h2>How hard is Domain 7?</h2>
<p>It’s wide more than it’s deep. None of the individual topics are hard, but there are a lot of them, and the exam likes to test exact sequences and exact distinctions, such as which backup type clears the archive bit or which RAID level survives two failed drives. People with operations experience tend to answer from habit (“I’d just reboot it” or “we patch on Tuesday”), and that’s where the domain bites. The ISC2 answer follows the documented process, protects evidence and puts people first.</p>

<h2>How should you study this domain?</h2>
<ol>
<li>Memorize the four ordered lists first: order of volatility, the seven incident steps, the five DR test types and the change management steps.</li>
<li>Work the backup restore example and the RAID table until you can rebuild them from memory on a blank sheet.</li>
<li>Read the evidence sections twice. Legal terms like hearsay and best evidence show up more than people expect.</li>
<li>Do the 15 practice questions and read every explanation, then come back to the Exam Tips tab the week before your test.</li>
</ol>`,
    },
    {
      id: 'concepts',
      label: 'Key Concepts',
      html: `
<h2>How should you collect and handle digital evidence?</h2>
<p>Collect the most volatile evidence first, work only on verified copies and document every hand that touches it in a chain of custody. Those three habits answer most evidence questions on the exam.</p>
<p>The chain of custody records who collected each item, when, where, how it was stored and every transfer after that. A gap in the record lets the other side argue the evidence was altered, and a judge may throw it out. Each item gets labeled, sealed in tamper-evident packaging and logged.</p>
<p>Order of volatility, based on IETF RFC 3227, tells you what disappears fastest. Grab it in this order.</p>
<table>
<thead><tr><th>Order</th><th>Source</th><th>Why it’s at risk</th></tr></thead>
<tbody>
<tr><td>1</td><td>CPU registers and cache</td><td>Changes every few nanoseconds</td></tr>
<tr><td>2</td><td>Memory (RAM), including the routing table, ARP cache and process table</td><td>Lost the moment power is removed</td></tr>
<tr><td>3</td><td>Swap or page file and temporary file systems</td><td>Overwritten as the system keeps running</td></tr>
<tr><td>4</td><td>Disk</td><td>Survives a power off but changes with normal use</td></tr>
<tr><td>5</td><td>Remote logs and monitoring data</td><td>Rotated or overwritten on a schedule</td></tr>
<tr><td>6</td><td>Archival media such as backup tapes</td><td>Most stable</td></tr>
</tbody>
</table>
<p>That’s why the exam usually rejects “pull the plug” as a first step on a live compromised machine. You lose memory, and memory often holds the running malware, encryption keys and network connections. Capture RAM first, then image the disk.</p>
<p>For disks, forensic analysts make a bit-for-bit image through a hardware write blocker, hash the original and the copy (SHA-256 is the usual choice today), and confirm the hashes match. All analysis happens on the copy. Tools like dd on Linux can create raw images, and dedicated forensic suites add indexing and timeline views. The exam doesn’t test brand names, only the rule that you never analyze the original.</p>
<p>Artifacts fall into four groups in the outline. Data artifacts are files, metadata, deleted file fragments and slack space. Computer artifacts are registry entries, browser history, prefetch files, event logs and memory dumps. Network artifacts are packet captures, NetFlow records, firewall logs, DNS logs and proxy logs. Mobile device artifacts are call logs, text messages, app data, location history and device backups.</p>
<p>Investigative techniques include interviews (with an interrogation only done by trained staff or law enforcement), reviewing logs, building a timeline and reconstructing the attack. Locard’s exchange principle says every contact leaves a trace, so criminals leave something behind and take something with them. When building a case, investigators look at motive, opportunity and means (MOM).</p>

<h2>What types of evidence does the CISSP exam test?</h2>
<p>Evidence must be relevant, material and competent (legally obtained and reliable) to be admissible. After that, know the four evidence types and three rules.</p>
<table>
<thead><tr><th>Type</th><th>What it is</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Real evidence</td><td>A physical object</td><td>The seized laptop or USB drive</td></tr>
<tr><td>Documentary evidence</td><td>Written items, including computer records</td><td>Logs, emails, contracts</td></tr>
<tr><td>Testimonial evidence</td><td>What a witness says, in person or by deposition</td><td>An admin explaining how logs are generated</td></tr>
<tr><td>Demonstrative evidence</td><td>Something that helps explain other evidence</td><td>A chart or timeline shown to a jury</td></tr>
</tbody>
</table>
<ul>
<li>The best evidence rule says the original document is preferred over a copy. If a copy is used, you need a good reason and proof it’s accurate, which is where hashes help.</li>
<li>The parol evidence rule says that when an agreement is in writing, the written document is assumed to be the whole agreement, and verbal side deals don’t change it.</li>
<li>The hearsay rule excludes secondhand statements, things a witness heard rather than knew directly. Computer logs can be treated as hearsay, but they’re usually admitted under the business records exception when they’re created in the normal course of business and someone can testify to how they’re kept.</li>
</ul>
<p>Reporting and documentation matter just as much. An investigation report should state facts, the methods used, the timeline and the findings, written so a nontechnical reader can follow it. Keep opinions out unless you’re qualified to give them. Decide early whether law enforcement might be involved, because once they are, the organization loses some control over the pace and publicity of the case.</p>

<h2>What is the difference between an IDS, an IPS, a SIEM and SOAR?</h2>
<p>An intrusion detection system (IDS) watches and alerts. An intrusion prevention system (IPS) sits inline and can block. A security information and event management (SIEM) system collects and correlates logs from many sources. Security orchestration, automation and response (SOAR) acts on those alerts with scripted playbooks.</p>
<table>
<thead><tr><th>Tool</th><th>Placement</th><th>Main job</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Network IDS (NIDS)</td><td>Passive, on a span port or tap</td><td>Alert on suspicious traffic</td><td>Can’t read encrypted payloads, can’t block</td></tr>
<tr><td>Host IDS (HIDS)</td><td>Agent on one system</td><td>Watch files, processes and logs on that host</td><td>Must be installed and managed everywhere</td></tr>
<tr><td>IPS</td><td>Inline</td><td>Drop malicious traffic in real time</td><td>A false positive blocks real business traffic</td></tr>
<tr><td>SIEM</td><td>Central</td><td>Aggregate, normalize, correlate and alert</td><td>Only as good as its log sources and rules</td></tr>
<tr><td>SOAR</td><td>Central, tied to the SIEM and other tools</td><td>Run playbooks to triage and contain automatically</td><td>Bad playbooks automate bad decisions</td></tr>
</tbody>
</table>
<p>Detection methods come in two flavors. Signature-based (also called knowledge-based) detection matches known patterns, so it’s accurate on known attacks and blind to new ones. Anomaly-based (behavior-based) detection learns a baseline and flags deviations, so it can catch zero-day activity but produces more false positives. A false positive is an alert on harmless activity. A false negative is a real attack that goes unnoticed, and it’s the more dangerous of the two.</p>
<p>Continuous monitoring and tuning means adjusting rules so analysts aren’t drowning in noise. Alert fatigue is a real failure mode. Log management covers collection, time synchronization with Network Time Protocol (NTP) so events line up across systems, protecting logs from tampering (send them to a separate server the admins being logged can’t edit), and retention that matches legal requirements. Clipping levels set a threshold, such as five failed logins, below which events aren’t flagged.</p>
<p>Egress monitoring watches what leaves the network. Data loss prevention (DLP) tools inspect outbound email, web uploads and removable media for sensitive content. Watch for steganography, where data is hidden inside images or other files, and use watermarking to tag documents so leaks can be traced.</p>
<p>Threat intelligence feeds deliver indicators of compromise such as malicious IP addresses, domains and file hashes. Structured Threat Information Expression (STIX) is a format for describing threats and Trusted Automated Exchange of Intelligence Information (TAXII) is the protocol for sharing it. Threat hunting is proactive. Hunters assume an attacker is already inside and go looking, often starting from a hypothesis built on a framework such as MITRE ATT&CK. User and entity behavior analytics (UEBA) builds a baseline for each user, host and service account, then flags odd behavior like a payroll clerk downloading engineering files at 3 a.m.</p>

<h2>How does configuration management keep systems secure?</h2>
<p>Configuration management makes sure every system starts from an approved, hardened state and stays there. The outline breaks it into provisioning, baselining and automation.</p>
<p>Provisioning is building and deploying systems from a known good source, such as a golden image or a template, rather than installing by hand. Baselining defines the minimum secure configuration for each system type. Public sources like the CIS Benchmarks and the United States government Security Technical Implementation Guides (STIGs) are common starting points that organizations then tailor. Automation uses scripts, infrastructure as code and configuration tools to apply the baseline and detect drift, which is when a system slowly wanders away from its approved settings.</p>
<p>A configuration management database (CMDB) records each configuration item and how it relates to others. On the exam, configuration management answers “what should this system look like,” and change management answers “who approved changing it.”</p>

<h2>Which foundational security operations concepts does ISC2 expect you to know?</h2>
<p>Need to know, least privilege, separation of duties, privileged account management, job rotation and service level agreements all limit what one person or one failure can do.</p>
<ul>
<li>Need to know limits access to specific information required for a task, even for people with the right clearance. A Secret-cleared analyst still can’t read every Secret file.</li>
<li>Least privilege gives users and processes only the rights they need, for only as long as they need them.</li>
<li>Separation of duties splits a sensitive task so no single person can complete it alone, such as one person creating a vendor and another approving payments. Beating it requires collusion. Two-person control (dual control) requires two people present at the same time, as with opening a vault. Split knowledge gives each person only part of a secret.</li>
<li>Privileged account management covers admin and service accounts. Use separate admin accounts, just-in-time elevation, password vaulting, session recording and frequent reviews of who holds privileged access.</li>
<li>Job rotation moves people between roles so fraud gets noticed by the next person and skills are spread out. Mandatory vacations do the same, since many frauds need daily upkeep to stay hidden.</li>
<li>A service level agreement (SLA) is a contract with measurable targets such as uptime, response time and penalties. Inside an organization you may see an operational level agreement (OLA) or a memorandum of understanding (MOU), which is less formal.</li>
</ul>

<h2>How do you protect and sanitize media?</h2>
<p>Label media with its classification, store it securely, track it through its life and sanitize it to a level that matches the data before reuse or disposal. NIST SP 800-88 (Revision 2, 2025) gives three sanitization levels.</p>
<table>
<thead><tr><th>Level</th><th>What it does</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td>Clear</td><td>Overwrites data so normal tools can’t recover it</td><td>Reuse inside the organization at the same classification</td></tr>
<tr><td>Purge</td><td>Defeats lab-grade recovery, using degaussing, block erase or cryptographic erase</td><td>Media leaving your control or moving to a lower classification</td></tr>
<tr><td>Destroy</td><td>Shredding, disintegrating, pulverizing or incinerating</td><td>Highest sensitivity, or when other methods can’t be trusted</td></tr>
</tbody>
</table>
<p>Watch for solid state drives. Degaussing does nothing to flash memory, and overwriting may miss blocks because of wear leveling. Use the drive’s built-in sanitize command, cryptographic erase or physical destruction. Formatting or deleting files is never sanitization. Data remanence is the term for data left behind after a weak attempt.</p>
<p>Data at rest is protected with full disk encryption, file or database encryption and access controls. Data in transit is protected with Transport Layer Security (TLS), IPsec VPNs and SSH. Backup tapes and removable drives moving offsite should be encrypted and sent with a bonded courier and a logged handoff.</p>

<h2>What are the incident management steps in ISC2 order?</h2>
<p>The ISC2 outline lists seven steps: detection, response, mitigation, reporting, recovery, remediation and lessons learned. Learn them in that order, because the exam asks what comes next.</p>
<table>
<thead><tr><th>Step</th><th>What happens</th></tr></thead>
<tbody>
<tr><td>1. Detection</td><td>An alert, user report or log review flags a possible incident. Analysts confirm it’s real and not a false positive.</td></tr>
<tr><td>2. Response</td><td>The incident response team is activated, roles are assigned and evidence preservation begins.</td></tr>
<tr><td>3. Mitigation</td><td>Contain the damage, for example by isolating an infected host or disabling a compromised account.</td></tr>
<tr><td>4. Reporting</td><td>Notify management and, where required, regulators, law enforcement and affected customers. Reporting continues throughout.</td></tr>
<tr><td>5. Recovery</td><td>Restore systems to normal operation from clean sources and monitor them closely.</td></tr>
<tr><td>6. Remediation</td><td>Fix the root cause, such as the unpatched flaw or weak control that let the attacker in.</td></tr>
<tr><td>7. Lessons learned</td><td>A post-incident review to improve the plan, controls and training. Don’t skip it.</td></tr>
</tbody>
</table>
<p>NIST SP 800-61 groups the work differently. Revision 2 uses four phases: preparation, detection and analysis, containment eradication and recovery, and post-incident activity. Revision 3, published in April 2025, replaced it and reorganized the guidance around the NIST Cybersecurity Framework 2.0 functions, with Govern, Identify and Protect covering preparation, followed by Detect, Respond and Recover. You’ll still see the four-phase lifecycle in many books and courses, but answer ISC2 questions using the ISC2 list. Note that “preparation” isn’t one of the seven ISC2 steps, though writing the plan and training the team obviously come before any of them.</p>
<p>An event is any observable occurrence. An incident is an event that harms or threatens confidentiality, integrity or availability. A breach is an incident where data was actually exposed. Many legal notification clocks start at confirmed breaches, so the distinction matters.</p>

<h2>Which detective and preventive tools appear in Domain 7?</h2>
<p>Objective 7.7 covers firewalls, IDS and IPS, allow and deny lists, managed services, sandboxing, honeypots, anti-malware and machine learning tools. Firewalls come up most often.</p>
<table>
<thead><tr><th>Firewall type</th><th>OSI layer</th><th>How it decides</th></tr></thead>
<tbody>
<tr><td>Static packet filter</td><td>3 (network)</td><td>Source and destination address, port and protocol, one packet at a time</td></tr>
<tr><td>Circuit-level gateway</td><td>5 (session)</td><td>Validates the session setup, not the content</td></tr>
<tr><td>Stateful inspection</td><td>3 and 4</td><td>Tracks connection state so replies are allowed only for sessions started inside</td></tr>
<tr><td>Application-level proxy</td><td>7 (application)</td><td>Terminates and inspects each connection for one protocol</td></tr>
<tr><td>Next generation firewall (NGFW)</td><td>3 to 7</td><td>Adds application awareness, user identity and built-in IPS</td></tr>
<tr><td>Web application firewall (WAF)</td><td>7</td><td>Filters HTTP traffic for attacks like SQL injection and cross-site scripting</td></tr>
</tbody>
</table>
<p>An allow list (whitelist) permits only named items and denies everything else. A deny list (blacklist) blocks named bad items and allows the rest. Allow lists are stronger and harder to maintain. Firewalls should end with an implicit deny rule.</p>
<p>Sandboxing runs suspicious files in an isolated environment to watch what they do before they reach users. Honeypots are decoy systems and a honeynet is a network of them. Their legal line is enticement versus entrapment. Leaving a vulnerable decoy where an attacker already looking will find it is enticement and generally acceptable. Actively inducing someone to commit a crime they weren’t planning, such as advertising the target on a forum, is entrapment. A padded cell is a related idea where an IDS moves a detected attacker into a simulated environment.</p>
<p>Anti-malware should run on endpoints, mail gateways and file servers, with centralized management and automatic signature updates. Endpoint detection and response (EDR) adds behavior monitoring and response actions. Third-party provided services include managed security service providers (MSSPs) and managed detection and response (MDR). You can outsource the work, but not the accountability, so the contract and SLA need clear reporting duties. Machine learning and AI-based tools spot patterns humans miss, but they need good training data, tuning and human review, and attackers can try to poison or evade them.</p>

<h2>How do patch, vulnerability and change management work together?</h2>
<p>Vulnerability management finds the weaknesses, patch management fixes many of them, and change management controls how every fix reaches production. On the exam, a patch is still a change.</p>
<p>A sound patch process runs in this order: keep an asset inventory, learn about new patches, evaluate whether they apply, test in a nonproduction environment, approve through change management, deploy, then verify and report. Vulnerability scans can be credentialed (logged in, more accurate and fewer false positives) or noncredentialed (an outsider’s view). Findings are named with Common Vulnerabilities and Exposures (CVE) identifiers and scored with the Common Vulnerability Scoring System (CVSS) on a 0 to 10 scale. A scan only reports possible weaknesses. A penetration test tries to exploit them.</p>
<p>Change management follows a predictable set of steps.</p>
<ol>
<li>Request the change in writing, with the reason and expected impact.</li>
<li>Review and assess the risk and the rollback plan.</li>
<li>Approve or reject, usually through a change advisory board (CAB).</li>
<li>Test the change in a nonproduction environment.</li>
<li>Schedule and implement it in an approved window.</li>
<li>Document the result and update the baseline and CMDB.</li>
</ol>
<p>Emergency changes are allowed when waiting would cause more harm, such as during an outage. They still get documented and go through a retroactive review. A change that skips the process entirely is unauthorized, even if it works.</p>

<h2>What is the difference between full, incremental and differential backups?</h2>
<p>A full backup copies everything, an incremental copies what changed since the last backup of any kind, and a differential copies what changed since the last full backup. The archive bit tells the backup software which files have changed.</p>
<table>
<thead><tr><th>Type</th><th>What it copies</th><th>Archive bit</th><th>Backup speed</th><th>To restore you need</th></tr></thead>
<tbody>
<tr><td>Full</td><td>All selected data</td><td>Cleared (reset)</td><td>Slowest</td><td>Only the last full</td></tr>
<tr><td>Incremental</td><td>Changes since the last full or incremental</td><td>Cleared</td><td>Fastest</td><td>The last full plus every incremental since, in order</td></tr>
<tr><td>Differential</td><td>Changes since the last full</td><td>Not cleared</td><td>Grows each day until the next full</td><td>The last full plus the most recent differential</td></tr>
</tbody>
</table>
<p>Worked example: a company runs a full backup every Sunday night and a backup every other weeknight. The server fails Thursday at noon, before Thursday night’s job.</p>
<ul>
<li>With incrementals, you restore Sunday’s full, then Monday, Tuesday and Wednesday incrementals in order. That’s four backup sets, and if Tuesday’s set is bad, Tuesday’s changes are lost and the restore may be left inconsistent.</li>
<li>With differentials, you restore Sunday’s full, then Wednesday’s differential. That’s two sets, because Wednesday’s differential already holds everything changed since Sunday.</li>
</ul>
<p>Either way, anything changed Thursday morning is lost. That gap is your recovery point, which is why the RPO from Domain 1 decides backup frequency. Never mix incrementals and differentials in the same cycle on the exam.</p>
<p>Storage strategy matters as much as type. Keep copies offsite or in the cloud so a site disaster doesn’t take the backups with it, keep at least one copy offline or immutable against ransomware, and send long-term archive copies to cheaper storage. The common 3-2-1 rule is three copies, on two types of media, with one offsite.</p>
<p>Electronic vaulting sends bulk backups to an offsite location in batches. Remote journaling sends transaction logs offsite more often than vaulting does, usually hourly or more, and the logs are applied only when they’re needed for recovery. Shadowing or mirroring keeps a live copy updated in real time. Test restores on a schedule, for example by restoring a sample server to an isolated network, because a backup nobody has restored may fail when you need it.</p>

<h2>Which recovery site should you choose?</h2>
<p>Pick the cheapest site that still meets the recovery time objective (RTO). Faster recovery always costs more.</p>
<table>
<thead><tr><th>Site</th><th>What’s there</th><th>Time to recover</th><th>Cost</th></tr></thead>
<tbody>
<tr><td>Redundant or mirrored</td><td>A full live duplicate running in parallel</td><td>Near zero, often automatic failover</td><td>Highest</td></tr>
<tr><td>Hot</td><td>Hardware, software, network and near current data</td><td>Minutes to hours</td><td>High</td></tr>
<tr><td>Warm</td><td>Power, network and some hardware, but data must be restored</td><td>Hours to days</td><td>Medium</td></tr>
<tr><td>Cold</td><td>Space, power and cooling only</td><td>Weeks or more</td><td>Lowest</td></tr>
<tr><td>Mobile</td><td>Trailers or containers with equipment that can be moved</td><td>Varies with setup, often days</td><td>Medium to high</td></tr>
</tbody>
</table>
<p>Other options include reciprocal agreements, where two organizations promise to host each other, and cloud-based recovery. Reciprocal agreements are cheap but hard to enforce and rarely tested, so the exam usually treats them as weak. Resource capacity agreements, often with a vendor or a service bureau, reserve capacity you’ll draw on during a disaster. Check whether the provider has oversold that capacity to many customers in the same region. Multiple processing sites spread live work across locations so one disaster doesn’t stop everything. Keep the alternate site far enough away that the same flood, storm or power grid failure won’t hit both.</p>

<h2>How do RAID levels differ in fault tolerance?</h2>
<p>RAID 0 has no fault tolerance, RAID 1 and RAID 5 survive one failed disk, RAID 6 survives any two, and RAID 10 survives one per mirrored pair.</p>
<table>
<thead><tr><th>Level</th><th>Method</th><th>Minimum disks</th><th>Fault tolerance</th></tr></thead>
<tbody>
<tr><td>RAID 0</td><td>Striping, no redundancy</td><td>2</td><td>None. Lose one disk and you lose the array.</td></tr>
<tr><td>RAID 1</td><td>Mirroring</td><td>2</td><td>Survives the loss of one disk in a two-disk mirror</td></tr>
<tr><td>RAID 5</td><td>Striping with distributed parity</td><td>3</td><td>Survives one failed disk</td></tr>
<tr><td>RAID 6</td><td>Striping with double distributed parity</td><td>4</td><td>Survives any two failed disks</td></tr>
<tr><td>RAID 10 (1+0)</td><td>Mirrored pairs, then striped</td><td>4</td><td>Survives one disk per mirrored pair. It’s guaranteed to survive one failure, and survives more only if no pair loses both disks.</td></tr>
</tbody>
</table>
<p>RAID protects availability against disk failure. It isn’t a backup, because deletion, corruption and ransomware are copied to every disk instantly.</p>
<p>The outline also asks about system resilience more broadly. High availability uses clustering, load balancing and failover so a service keeps running when a component fails. Fault tolerance means the system keeps working through a failure without interruption, as with redundant power supplies, dual network links and RAID. Quality of service (QoS) gives priority to time-sensitive traffic such as voice over IP so it isn’t starved during congestion. For power, an uninterruptible power supply (UPS) covers short outages and gives time for a generator to start.</p>

<h2>How do you run disaster recovery and test the plan?</h2>
<p>A disaster recovery plan (DRP) gets IT systems back after a disruption, while the business continuity plan (BCP) keeps the business functions running. The outline lists the DR process as response, personnel, communications, assessment, restoration, training and awareness, and lessons learned.</p>
<p>Response means activating the plan quickly once the disaster is declared, by someone with the authority to declare it. Personnel covers who does what, with named primaries and backups, and always puts life safety first. Communications covers staff, executives, customers, the media and regulators, using call trees and preapproved statements, with a single spokesperson for the press.</p>
<p>Assessment determines the damage and whether to fail over. Restoration brings systems back in priority order from the BIA, and the move back to the primary site is planned like a change because it carries its own risk. The least critical functions usually move back first so problems surface before the important ones return. Training and awareness keeps the team ready, and lessons learned updates the plan.</p>
<p>Testing proves the plan works. These are the test types, from least to most disruptive.</p>
<table>
<thead><tr><th>Test</th><th>What happens</th><th>Disruption</th></tr></thead>
<tbody>
<tr><td>Read-through (checklist)</td><td>Each team member reviews the plan on their own and reports gaps</td><td>None</td></tr>
<tr><td>Structured walkthrough (tabletop)</td><td>The team meets and talks through a scenario step by step</td><td>None</td></tr>
<tr><td>Simulation</td><td>The team acts out its response to a realistic scenario, up to but not including moving operations</td><td>Minimal</td></tr>
<tr><td>Parallel</td><td>Systems are brought up at the alternate site and process real data while the primary site keeps running</td><td>Low, primary is untouched</td></tr>
<tr><td>Full interruption</td><td>The primary site is shut down and operations really move to the alternate site</td><td>Highest</td></tr>
</tbody>
</table>
<p>Study guides often call the structured walkthrough a tabletop exercise. The ISC2 outline words it slightly differently, pairing read-through with tabletop and listing walkthrough on its own, so recognize both names.</p>
<p>A full interruption test can cause the very outage it’s meant to prepare for. It needs senior management approval, careful scheduling and a backout plan, and many organizations never run one. On the exam, if the question asks for the most realistic test that doesn’t risk production, the answer is parallel.</p>
<p>Test communications cover stakeholders (who needs to know a test is happening), test status (results, pass or fail against RTO and RPO, and issues found) and regulators, who may require proof of testing in industries like banking and healthcare. Update the plan after every test. Business continuity exercises under 7.13 follow the same pattern for business processes, and security staff take part to make sure controls aren’t dropped in the rush to recover.</p>

<h2>What physical and personnel security controls show up on the exam?</h2>
<p>Physical security works in layers from the perimeter inward, and personnel safety always outranks protecting equipment or data.</p>
<p>Crime Prevention Through Environmental Design (CPTED) uses natural access control, natural surveillance and territorial reinforcement so the layout itself discourages crime. Common fence guidance is 3 to 4 feet to deter casual trespassers, 6 to 7 feet to be too hard to climb easily, and 8 feet with three strands of barbed wire to deter determined intruders. Lighting, bollards, gates, guards, dogs and CCTV round out the perimeter. Guards can use judgment, which cameras can’t.</p>
<p>Inside, use badge readers, locks, access control vestibules (mantraps) to stop tailgating, visitor logs and escorts, and a separate secured area for wiring closets and data centers. Doors can fail safe (unlock on power loss, used where people must be able to escape) or fail secure (stay locked, used to protect assets). Life safety rules push exits toward fail safe.</p>
<p>Fire classes in the United States are A for ordinary combustibles, B for flammable liquids, C for electrical equipment, D for combustible metals and K for cooking oils. For data centers, the preferred water system is preaction, which fills its pipes only after a detector triggers and releases water only when a sprinkler head also opens, so a broken head alone won’t flood the room.</p>
<p>Wet pipe systems are always full, dry pipe systems hold air until triggered, and deluge systems open every head at once. Clean agent gas systems are also common for equipment rooms. Keep humidity roughly in the 40% to 60% range to avoid static at the low end and corrosion at the high end.</p>
<p>Personnel safety covers travel, training, emergency management and duress. Travelers to high-risk countries should carry loaner laptops and phones with minimal data, use a VPN and assume devices may be inspected at the border. Security awareness training should be ongoing and include social engineering, tailgating and reporting. Emergency management means evacuation plans, assigned floor wardens, meeting points and drills. A duress code or silent alarm lets a person under threat signal for help without alerting the attacker, for example a special PIN that opens the door and quietly notifies security.</p>`,
    },
    {
      id: 'exam-tips',
      label: 'Exam Tips',
      html: `
<h2>What are the most common Domain 7 mistakes?</h2>
<ul>
<li>Powering off a compromised system first. Memory is lost, so capture volatile data before anything else unless people are in danger.</li>
<li>Analyzing the original drive. Every analysis step happens on a verified, hashed copy.</li>
<li>Mixing up incremental and differential restores. Incremental needs every set since the full, differential needs only the latest one.</li>
<li>Calling RAID a backup. It protects against disk failure, not deletion or ransomware.</li>
<li>Choosing full interruption as the best DR test. It’s the most realistic, but it can cause a real outage.</li>
<li>Skipping change management for patches. A patch is a change and goes through testing and approval.</li>
<li>Forgetting lessons learned. It’s a required step, and the exam often asks what was missed after an incident ended.</li>
<li>Treating degaussing as a fix for solid state drives. It doesn’t touch flash memory.</li>
</ul>

<h2>How does ISC2 frame Security Operations questions?</h2>
<p>Most Domain 7 questions are about sequence and process. The stem describes a situation in progress and asks what to do first, next or best. A few habits help.</p>
<ol>
<li>If anyone could be hurt, protect people first. That includes evacuation during a fire and duress situations.</li>
<li>If evidence is involved, preserve it before fixing anything. Chain of custody comes before cleanup.</li>
<li>If a change is involved, follow the documented process, even in an emergency.</li>
<li>If two answers are both good, pick the one that fits where you are in the sequence. Don’t jump to remediation while the incident is still being contained.</li>
<li>Prefer the least disruptive option that meets the stated requirement, whether that’s a DR test or a recovery site.</li>
</ol>
<p>Expect some questions to describe a tool without naming it, such as “a system that learns normal behavior for each account and flags deviations.” Read for the function, then match it to UEBA, SIEM, SOAR or IPS.</p>

<h2>Which Domain 7 facts need exact memorization?</h2>
<ul>
<li>Order of volatility, from registers and cache down to archival media</li>
<li>The seven ISC2 incident steps in order</li>
<li>Archive bit behavior and restore sets for full, incremental and differential backups</li>
<li>Hot, warm, cold, mobile and redundant sites with relative recovery time and cost</li>
<li>DR test types from read-through to full interruption</li>
<li>RAID 0, 1, 5, 6 and 10 minimum disks and fault tolerance</li>
<li>Best evidence, parol evidence and hearsay rules</li>
<li>NIST SP 800-88 clear, purge and destroy</li>
<li>Fire classes A, B, C, D and K, and why preaction suits data centers</li>
<li>Change management steps</li>
</ul>`,
    },
    {
      id: 'practice',
      label: 'Practice Questions',
      html: `
<h2>Domain 7 practice questions</h2>
<p>Try each one before opening the answer. These are written for this course in the style of the exam.</p>

<div class="question">
<p><strong>1.</strong> A first responder finds a running server that’s actively communicating with a known malicious IP address. Management wants to preserve evidence for possible prosecution. What should the responder do FIRST?</p>
<ol type="A"><li>Pull the power cord to stop the attack</li><li>Run a full anti-malware scan on the server</li><li>Capture the contents of memory</li><li>Remove the hard drive and image it</li></ol>
<details><summary>Show answer</summary><p>C. Memory is the most volatile evidence on the list and holds running processes, network connections and possibly keys. Pulling the plug (A) is tempting because it stops the attack, but it destroys everything in RAM. Imaging the disk comes after memory.</p></details>
</div>

<div class="question">
<p><strong>2.</strong> A company takes a full backup on Sunday night and a differential backup every other night. The database fails on Thursday afternoon. Which backup sets are needed to restore it?</p>
<ol type="A"><li>Sunday’s full and Wednesday’s differential</li><li>Sunday’s full and the Monday, Tuesday and Wednesday differentials</li><li>Wednesday’s differential only</li><li>Sunday’s full only</li></ol>
<details><summary>Show answer</summary><p>A. A differential holds every change since the last full, so Wednesday’s differential already contains Monday’s and Tuesday’s changes. Option B describes an incremental restore, which is the most common mix-up.</p></details>
</div>

<div class="question">
<p><strong>3.</strong> An incident response team has contained a ransomware outbreak by isolating the affected network segment. According to the ISC2 incident management steps, what comes next?</p>
<ol type="A"><li>Recovery</li><li>Remediation</li><li>Lessons learned</li><li>Reporting</li></ol>
<details><summary>Show answer</summary><p>D. The ISC2 order is detection, response, mitigation, reporting, recovery, remediation and lessons learned. Containment is mitigation, so reporting follows. Recovery (A) feels natural because systems are down, but management and any required outside parties need to know first.</p></details>
</div>

<div class="question">
<p><strong>4.</strong> Which RAID level can survive the failure of any two disks at the same time?</p>
<ol type="A"><li>RAID 5</li><li>RAID 6</li><li>RAID 0</li><li>RAID 10</li></ol>
<details><summary>Show answer</summary><p>B. RAID 6 uses double distributed parity and tolerates any two failures. RAID 10 (D) can survive two failures only when they’re in different mirrored pairs, so it can’t guarantee survival of any two. RAID 5 survives only one.</p></details>
</div>

<div class="question">
<p><strong>5.</strong> Management wants the most realistic disaster recovery test possible without any risk to production operations. Which test should you recommend?</p>
<ol type="A"><li>Full interruption test</li><li>Parallel test</li><li>Simulation test</li><li>Structured walkthrough</li></ol>
<details><summary>Show answer</summary><p>B. A parallel test brings up the alternate site and processes real data while the primary keeps running. Full interruption (A) is more realistic, but it shuts down production and can cause a real outage.</p></details>
</div>

<div class="question">
<p><strong>6.</strong> Opposing counsel objects that a printout of an email was offered in court when the original electronic message was available. Which rule is the objection based on?</p>
<ol type="A"><li>Hearsay rule</li><li>Parol evidence rule</li><li>Best evidence rule</li><li>Exclusionary rule</li></ol>
<details><summary>Show answer</summary><p>C. The best evidence rule prefers the original over a copy. Hearsay (A) is about secondhand statements from a witness, not about whether a document is an original or a duplicate.</p></details>
</div>

<div class="question">
<p><strong>7.</strong> During a production outage, an administrator identifies a configuration change that will fix the problem. The next change advisory board meeting is in three days. What is the BEST course of action?</p>
<ol type="A"><li>Use the emergency change process, make the change and submit it for retroactive review</li><li>Make the change and skip documentation because it’s urgent</li><li>Wait for the next change advisory board meeting</li><li>Have a coworker approve it verbally and keep no record</li></ol>
<details><summary>Show answer</summary><p>A. Emergency change procedures exist for exactly this case, and the change is still documented and reviewed. Waiting three days (C) follows the normal process but leaves the business down far longer than needed.</p></details>
</div>

<div class="question">
<p><strong>8.</strong> The security team deploys a honeypot. Which action is MOST likely to create a legal problem for the organization?</p>
<ol type="A"><li>Placing the honeypot in the DMZ with vulnerable services running</li><li>Logging all traffic sent to the honeypot</li><li>Isolating the honeypot from production systems</li><li>Posting on a hacker forum and inviting people to break into it</li></ol>
<details><summary>Show answer</summary><p>D. Actively inducing someone to attack is entrapment. Leaving a vulnerable system where attackers might find it (A) is enticement, which is generally acceptable and is how honeypots normally work.</p></details>
</div>

<div class="question">
<p><strong>9.</strong> An accounts payable clerk who normally works 9 to 5 starts downloading engineering drawings late at night in small amounts. Which tool is BEST suited to catch this?</p>
<ol type="A"><li>Signature-based network IDS</li><li>Stateful firewall</li><li>User and entity behavior analytics</li><li>Credentialed vulnerability scanner</li></ol>
<details><summary>Show answer</summary><p>C. UEBA baselines each user’s normal behavior and flags deviations in time, volume and data accessed. A signature-based IDS (A) looks for known attack patterns, and a legitimate user downloading files doesn’t match any signature.</p></details>
</div>

<div class="question">
<p><strong>10.</strong> A company is retiring laptops with solid state drives that held regulated data. The drives won’t be reused. Which method is MOST reliable?</p>
<ol type="A"><li>Degaussing</li><li>Physical destruction such as shredding</li><li>Reformatting the drives</li><li>A single overwrite pass with zeros</li></ol>
<details><summary>Show answer</summary><p>B. Destruction leaves nothing to recover and suits drives that won’t be reused. Degaussing (A) is a valid purge method for magnetic media, but it has no effect on flash storage.</p></details>
</div>

<div class="question">
<p><strong>11.</strong> A payment processing system has a recovery time objective of one hour. Which recovery site is the lowest cost option that meets this requirement?</p>
<ol type="A"><li>Hot site</li><li>Warm site</li><li>Cold site</li><li>Reciprocal agreement</li></ol>
<details><summary>Show answer</summary><p>A. Only a hot site (or a more expensive mirrored site) can recover in minutes to hours. A warm site (B) is cheaper, but restoring data and finishing configuration typically takes hours to days, which misses a one hour target.</p></details>
</div>

<div class="question">
<p><strong>12.</strong> A vendor releases a critical security patch for the company’s ERP system. The patch applies to your version. What should you do FIRST?</p>
<ol type="A"><li>Deploy it to all production servers immediately</li><li>Wait for the next quarterly maintenance window</li><li>Uninstall the ERP system until a safer version is released</li><li>Test it in a nonproduction environment that mirrors production</li></ol>
<details><summary>Show answer</summary><p>D. Testing comes before approval and deployment so the patch doesn’t break a critical system. Deploying immediately (A) feels responsive to a critical flaw, but untested patches can cause outages of their own.</p></details>
</div>

<div class="question">
<p><strong>13.</strong> An audit finds that one employee can both create new vendors and approve payments to them. Which control BEST addresses this?</p>
<ol type="A"><li>Job rotation</li><li>Mandatory vacation</li><li>Separation of duties</li><li>Need to know</li></ol>
<details><summary>Show answer</summary><p>C. Splitting the two tasks between people prevents one person from committing the fraud alone. Job rotation (A) helps detect fraud after the fact, but it doesn’t stop the same person from holding both rights today.</p></details>
</div>

<div class="question">
<p><strong>14.</strong> Which water-based fire suppression system is generally preferred for a data center?</p>
<ol type="A"><li>Wet pipe</li><li>Preaction</li><li>Deluge</li><li>Dry pipe</li></ol>
<details><summary>Show answer</summary><p>B. Preaction pipes fill only after a detector triggers, and water flows only when a head also opens, which limits accidental discharge. Wet pipe (A) is simple and reliable, but a damaged head floods equipment immediately.</p></details>
</div>

<div class="question">
<p><strong>15.</strong> An attacker forces an employee at gunpoint to open a secure door. Which control BEST lets the employee alert security without the attacker noticing?</p>
<ol type="A"><li>A duress code entered at the door keypad</li><li>An access control vestibule</li><li>A badge reader with a PIN</li><li>A visible CCTV camera</li></ol>
<details><summary>Show answer</summary><p>A. A duress code opens the door normally while silently notifying security, which keeps the employee safe. A badge reader with a PIN (C) proves identity, but it can’t tell security the person is under threat.</p></details>
</div>`,
    },
    {
      id: 'cheat-sheet',
      label: 'Cheat Sheet',
      html: `
<h2>Domain 7 cheat sheet</h2>
<table>
<tbody>
<tr><th>Exam weight</th><td>13%</td></tr>
<tr><th>Order of volatility</th><td>Registers and cache, memory, swap, disk, remote logs, archival media</td></tr>
<tr><th>Evidence handling</th><td>Chain of custody, write blocker, hash original and copy, analyze the copy</td></tr>
<tr><th>Evidence rules</th><td>Best evidence prefers originals, parol says the written contract is the whole deal, hearsay excludes secondhand statements</td></tr>
<tr><th>Incident steps (ISC2)</th><td>Detection, response, mitigation, reporting, recovery, remediation, lessons learned</td></tr>
<tr><th>IDS vs IPS</th><td>IDS alerts out of band, IPS blocks inline</td></tr>
<tr><th>SIEM vs SOAR</th><td>SIEM correlates logs, SOAR runs automated playbooks</td></tr>
<tr><th>Full backup</th><td>Clears archive bit, restore needs only itself</td></tr>
<tr><th>Incremental backup</th><td>Clears archive bit, restore needs last full plus every incremental</td></tr>
<tr><th>Differential backup</th><td>Leaves archive bit set, restore needs last full plus latest differential</td></tr>
<tr><th>Recovery sites</th><td>Mirrored, hot, warm, cold, from fastest and most expensive to slowest and cheapest</td></tr>
<tr><th>DR tests</th><td>Read-through, walkthrough, simulation, parallel, full interruption</td></tr>
<tr><th>RAID</th><td>0 none, 1 one disk, 5 one disk, 6 any two, 10 one per mirrored pair</td></tr>
<tr><th>Media sanitization</th><td>Clear, purge, destroy (NIST SP 800-88). No degaussing for SSDs.</td></tr>
<tr><th>Change management</th><td>Request, review, approve, test, implement, document</td></tr>
<tr><th>Honeypot legal line</th><td>Enticement is acceptable, entrapment isn’t</td></tr>
<tr><th>Data center fire system</th><td>Preaction</td></tr>
</tbody>
</table>`,
    },
  ],

  faq: [
    { q: 'What percentage of the CISSP exam is Domain 7?', a: 'Domain 7, Security Operations, is 13% of the CISSP exam under the ISC2 outline effective April 2024. It also has 15 objectives, the most of any domain, so it covers a lot of ground.' },
    { q: 'What are the incident response steps for the CISSP?', a: 'The ISC2 outline lists detection, response, mitigation, reporting, recovery, remediation and lessons learned. NIST SP 800-61 groups the work differently, but on the exam you should use the ISC2 order.' },
    { q: 'What’s the difference between incremental and differential backups?', a: 'An incremental copies changes since the last backup of any kind and clears the archive bit. A differential copies changes since the last full and leaves the bit set, so a restore needs only the full plus the latest differential.' },
    { q: 'Which disaster recovery test is the most disruptive?', a: 'The full interruption test, because it actually shuts down the primary site and moves operations to the alternate site. It can cause a real outage, so the exam usually prefers a parallel test when production can’t be put at risk.' },
    { q: 'Do I need to know RAID levels for the CISSP?', a: 'Yes, at the level of fault tolerance and minimum disks. Know that RAID 0 has none, RAID 1 and 5 survive one failure, RAID 6 survives any two and RAID 10 survives one failure per mirrored pair.' },
  ],
};
