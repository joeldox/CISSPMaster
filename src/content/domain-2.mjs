// CISSP Domain 2 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 2,
  metaTitle: 'CISSP Domain 2: Asset Security Lessons and Practice (2026)',
  description: 'Free CISSP master class lesson on Domain 2, Asset Security: classification, data roles, media sanitization, data states, DLP and CASB, plus practice questions.',
  h1: 'CISSP Domain 2: Asset Security',
  intro: `<p class="lead">Domain 2, Asset Security, is 10% of the CISSP exam under the ISC2 exam outline in effect for 2026. It covers how you classify information and assets, who owns and looks after them, how data moves through its lifecycle, how media gets sanitized at the end, and which controls protect data at rest, in transit and in use.</p>
<p>It’s one of the smaller domains, which tempts people to skim it, but Domain 2 vocabulary shows up all over the exam, and the questions here are very precise about roles and methods. Most lost points come from mixing up two similar terms: owner and custodian, clearing and purging, scoping and tailoring, pseudonymized and anonymized.</p>`,

  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      html: `
<h2>What does CISSP Domain 2 cover?</h2>
<p>The ISC2 outline splits Domain 2 into six objectives. Here’s what each one means in plain language.</p>
<table>
<thead><tr><th>Objective</th><th>What it means for the exam</th></tr></thead>
<tbody>
<tr><td>2.1 Identify and classify information and assets</td><td>Data classification and asset classification, who sets the level and what criteria drive it</td></tr>
<tr><td>2.2 Establish information and asset handling requirements</td><td>Marking, labeling, handling and storing assets according to their classification</td></tr>
<tr><td>2.3 Provision information and assets securely</td><td>Ownership, inventories of tangible and intangible assets, and asset management across the asset’s life</td></tr>
<tr><td>2.4 Manage data lifecycle</td><td>Data roles (owners, controllers, custodians, processors, users, subjects), collection, location, maintenance, retention, remanence and destruction</td></tr>
<tr><td>2.5 Ensure appropriate asset retention</td><td>Handling hardware and software that reach end of life (EOL) or end of support (EOS)</td></tr>
<tr><td>2.6 Determine data security controls and compliance requirements</td><td>Data states, scoping and tailoring, choosing standards, and protection tools such as DRM, DLP and CASB</td></tr>
</tbody>
</table>

<h2>How hard is Domain 2?</h2>
<p>It’s the most memorization heavy of the management domains, and the reading is lighter than Domain 1. The difficulty is in the wording. A question may describe the person who performs nightly backups and ask for their role, or describe overwriting a drive and ask which sanitization category that falls in. If your definitions are fuzzy, two answers will look right. If they’re sharp, most of these questions take seconds. Expect the exam to pair this content with Domain 1 thinking too, such as asking who should decide a classification rather than who could technically apply it.</p>

<h2>How should you study this domain?</h2>
<ol>
<li>Build your own table of data roles and say out loud what each one does and does not decide.</li>
<li>Learn the three NIST sanitization categories and which methods fit hard drives, SSDs, tape and paper.</li>
<li>Memorize both classification ladders, government and commercial, from top to bottom.</li>
<li>Work the practice questions, then reread the Key Concepts sections behind any you missed.</li>
</ol>`,
    },
    {
      id: 'concepts',
      label: 'Key Concepts',
      html: `
<h2>What is data classification and who decides it?</h2>
<p>Data classification is the process of sorting information by how much harm its loss, alteration or unavailability would cause, so the organization can spend protection money where it matters. The data owner decides the classification, not IT and not the security team. Security writes the classification policy and advises, but the business manager accountable for the data makes the call.</p>
<p>Owners usually weigh a handful of criteria:</p>
<ul>
<li>Value to the organization and to competitors</li>
<li>Damage from disclosure, modification or loss</li>
<li>Legal and regulatory obligations, such as GDPR for personal data or HIPAA for health records</li>
<li>Age and useful life, since sensitivity often drops over time</li>
<li>Whether the data identifies a person</li>
</ul>
<p>Classification isn’t permanent. A product launch plan is highly sensitive the week before launch and public the day after. Good programs include a review cycle and a process for declassifying or downgrading data. Asset classification works the same way for hardware and systems. A laptop or server takes the classification of the most sensitive data it stores or processes.</p>
<p>Keep the number of levels small. Most organizations do well with three or four. More levels confuse users, and confused users mislabel data.</p>

<h2>What are the government and commercial classification levels?</h2>
<p>The exam expects both ladders. The United States government scheme comes from Executive Order 13526 and is defined by the damage unauthorized disclosure could do to national security.</p>
<table>
<thead><tr><th>Government level</th><th>Damage if disclosed</th><th>Commercial equivalent (typical)</th></tr></thead>
<tbody>
<tr><td>Top Secret</td><td>Exceptionally grave damage</td><td>Confidential or Proprietary</td></tr>
<tr><td>Secret</td><td>Serious damage</td><td>Private</td></tr>
<tr><td>Confidential</td><td>Damage</td><td>Sensitive</td></tr>
<tr><td>Unclassified</td><td>No damage to national security</td><td>Public</td></tr>
</tbody>
</table>
<p>Commercial schemes aren’t standardized. Every company picks its own names, so treat the right column as a common pattern rather than a rule. In many study materials, Private refers to personal information about employees or customers, and Sensitive covers internal data that needs more than normal care.</p>
<p>Watch the trap in the word Confidential. It’s the lowest classified level in the government scheme and often the highest level in a commercial one. Also know that Controlled Unclassified Information (CUI) is a separate federal program for sensitive data that isn’t classified, such as export controlled technical data. It replaced older markings like For Official Use Only (FOUO).</p>

<h2>What is the difference between marking, labeling and handling?</h2>
<p>Marking is the human readable classification you can see, such as a banner at the top and bottom of a document or a sticker on a backup tape. Labeling, in the stricter NIST sense, is the classification attached to data in a form systems can read, such as a metadata tag or the security label a mandatory access control system checks. Many organizations use the two words loosely, so read the question for clues about whether a person or a system consumes it.</p>
<p>Handling requirements are the rules that follow from the level. They spell out who may access the asset, how it’s stored (locked cabinet, encrypted volume, safe), how it’s transported (sealed courier, encrypted channel), whether it may be printed or emailed, and how it’s destroyed.</p>
<p>Two rules come up often. First, media holding mixed data is marked and handled at the highest classification on it. Second, unmarked media should be treated as sensitive until someone identifies what’s on it. The worst handling failures tend to be mundane, like a backup tape shipped by regular post or a spreadsheet emailed to a personal account.</p>

<h2>How do asset inventory and asset management work?</h2>
<p>You can’t protect what you don’t know you have, so the asset inventory comes before almost every other control. An inventory lists each asset, its owner, its location, its classification and its value.</p>
<table>
<thead><tr><th>Asset type</th><th>Examples</th><th>How it’s tracked</th></tr></thead>
<tbody>
<tr><td>Tangible</td><td>Servers, laptops, phones, network gear, removable media, paper records</td><td>Asset tags, barcodes or RFID, purchase records, automated discovery scans</td></tr>
<tr><td>Intangible</td><td>Data, software licenses, intellectual property, trade secrets, brand reputation</td><td>Data catalogs, license management tools, classification registers</td></tr>
</tbody>
</table>
<p>Asset management covers the whole life of the asset, from procurement through deployment, maintenance and disposal. Configuration management and a configuration management database (CMDB) record how each system is built and changed. Every asset needs a named owner, and that owner is responsible for its classification and for approving who uses it.</p>
<p>Provisioning securely means an asset is configured to its baseline, assigned to an owner, recorded in inventory and given only the access its users need before it goes into service. Automated discovery matters because shadow IT, such as a team running its own cloud storage account, never shows up on a purchase order.</p>

<h2>What is the difference between a data owner and a data custodian?</h2>
<p>The data owner is accountable for the data and makes the decisions. The data custodian carries those decisions out day to day. Owners classify data, decide who should get access, set protection requirements and accept residual risk. Custodians run the backups, apply the access controls, patch the systems and keep the data available and intact.</p>
<table>
<thead><tr><th>Role</th><th>Who it usually is</th><th>Main responsibility</th></tr></thead>
<tbody>
<tr><td>Data owner</td><td>Senior business manager</td><td>Accountable for the data, classifies it, approves access, sets requirements</td></tr>
<tr><td>Data custodian</td><td>IT or operations staff</td><td>Implements controls, performs backups and restores, maintains systems</td></tr>
<tr><td>Data steward</td><td>Business or data governance staff</td><td>Data quality, metadata and correct use of the data</td></tr>
<tr><td>System owner</td><td>Manager of the system</td><td>Makes sure the system that processes the data has proper controls</td></tr>
<tr><td>Administrator</td><td>IT staff</td><td>Grants accounts and permissions as the owner directs</td></tr>
<tr><td>User</td><td>Any employee or contractor</td><td>Uses data for assigned work and follows policy</td></tr>
<tr><td>Data subject</td><td>The person the data is about</td><td>Holds privacy rights over personal data</td></tr>
</tbody>
</table>
<p>Ownership means accountability, and accountability can’t be delegated. An owner may hand the work to a custodian, but if the data is lost the owner still answers for it. When a question asks who is ultimately responsible, the answer is almost always the owner or senior management, never the custodian.</p>

<h2>What is the difference between a GDPR controller and a processor?</h2>
<p>Under the General Data Protection Regulation (GDPR), the controller decides why and how personal data is processed, and the processor processes it on the controller’s behalf and under its instructions. A retailer that collects customer data is the controller. The cloud payroll or email marketing company it hires is the processor.</p>
<ul>
<li>The controller carries primary accountability, including a lawful basis for processing and honoring data subject rights such as access and erasure.</li>
<li>The processor must have a written contract with the controller (GDPR Article 28), follow only the controller’s documented instructions and use subprocessors only with authorization.</li>
<li>If a processor starts deciding its own purposes for the data, it becomes a controller for that processing and takes on that liability.</li>
<li>Two organizations that decide purposes together are joint controllers.</li>
</ul>
<p>Map these to the general roles this way. The controller behaves like an owner, and the processor behaves like a custodian. The data subject is the individual, and the data protection officer (DPO) advises on and monitors compliance where GDPR requires one.</p>

<h2>What happens at each stage of the data lifecycle?</h2>
<p>The data lifecycle runs from creation or collection to destruction, and each stage has its own security questions. One common version uses six phases: create, store, use, share, archive and destroy.</p>
<ul>
<li>Collection. Collect only what you need for a stated purpose. This is data minimization, and it’s the cheapest privacy control there is because data you never collect can’t leak.</li>
<li>Location. Know where data physically lives. Data residency is where data is stored, and data sovereignty is the idea that data is subject to the laws of the country where it sits. Cross-border transfers out of the European Union need a legal mechanism, such as standard contractual clauses.</li>
<li>Maintenance. Keep data accurate and current, control changes, and keep backups and copies under the same protection as the original.</li>
<li>Retention. Keep data only as long as legal, regulatory or business needs require, as written in a retention schedule. Keeping data forever increases breach impact and legal discovery costs.</li>
<li>Destruction. Dispose of data securely once retention ends, using a method that matches its classification.</li>
</ul>
<p>A legal hold overrides the retention schedule. Once litigation is reasonably expected, the organization must preserve relevant records, even if they were due for destruction. Destroying them anyway can be treated as spoliation of evidence.</p>

<h2>What is data remanence and how do clearing, purging and destroying differ?</h2>
<p>Data remanence is the data left on media after someone tries to delete it. Deleting a file usually removes only the pointer to it, and a quick format leaves most data in place, so recovery tools can bring it back. Sanitization is how you deal with remanence, and NIST Special Publication 800-88, Guidelines for Media Sanitization, defines three categories.</p>
<table>
<thead><tr><th>Category</th><th>What it protects against</th><th>Example methods</th><th>Media reusable?</th></tr></thead>
<tbody>
<tr><td>Clear</td><td>Simple recovery with standard tools and file recovery software</td><td>Overwriting user addressable storage, factory reset on simple devices</td><td>Yes</td></tr>
<tr><td>Purge</td><td>Recovery even with state of the art laboratory techniques</td><td>Degaussing magnetic media, firmware sanitize or secure erase commands, cryptographic erase</td><td>Usually yes, though degaussing generally ruins a hard drive, and many degaussers can’t handle modern high-density drives, so verify the result</td></tr>
<tr><td>Destroy</td><td>All recovery, because the media no longer exists in usable form</td><td>Shredding, disintegrating, pulverizing, melting, incinerating</td><td>No</td></tr>
</tbody>
</table>
<p>The decision depends on the classification and on where the media goes next. Media staying inside the organization at the same sensitivity may only need clearing, though NIST SP 800-88 Rev. 2 recommends purge over clear whenever possible. Media leaving organizational control needs purging. Highly sensitive media, or media that can’t be purged reliably, should be destroyed. Whatever you choose, verify it and record it, often with a certificate of sanitization. When the exam asks for the most secure method, destruction wins. When it asks for the best method for media you plan to resell or reuse, look for purge.</p>

<h2>Why doesn’t degaussing work on SSDs, and what is crypto erase?</h2>
<p>Degaussing works by blasting magnetic media with a strong magnetic field. Solid state drives (SSDs) and other flash storage don’t store data magnetically. They store it as electrical charge in NAND flash cells, so a degausser leaves the data untouched.</p>
<p>Overwriting is unreliable on SSDs too. Wear leveling spreads writes across cells, over-provisioning keeps spare capacity the operating system can’t address, and bad block remapping retires cells that may still hold old data. An overwrite program may report success while copies remain in areas it never reached.</p>
<p>Two approaches work. The first is the drive’s built-in sanitize command, such as ATA Sanitize or NVMe Sanitize, which the firmware runs across all cells, including hidden ones. The second is cryptographic erase (CE). On a self-encrypting drive every block is encrypted with a media encryption key held in the drive. Destroying that key leaves only ciphertext nobody can read, and it takes seconds.</p>
<p>NIST treats properly implemented crypto erase as a purge method. It only works if the data was encrypted from the start and the key had no copies elsewhere. For SSDs that held highly sensitive data, destruction is still the safest answer, but use a method made for flash chips, such as disintegrating to very small particles, incinerating or melting. NIST SP 800-88 Rev. 2 warns that as storage gets denser, ordinary shredding and pulverizing can leave readable pieces, so it advises avoiding them for anything but the lowest sensitivity data on any media.</p>

<h2>How do end of life and end of support affect asset retention?</h2>
<p>End of life (EOL) usually means the vendor stops selling or making a product. End of support (EOS) means the vendor stops releasing patches, security fixes and technical help. Vendors define these dates a little differently, but EOS is the one that changes your risk, because new vulnerabilities in that product will never be fixed.</p>
<p>Good asset management tracks these dates in the inventory and plans replacements before EOS arrives. When a system has to keep running past EOS, the owner should formally accept the risk and security should add compensating controls, such as isolating the system on its own network segment, restricting who can reach it, and monitoring it closely. Paid extended support is another option. Running an unsupported system nobody has documented is the failure the exam wants you to spot.</p>
<p>Asset retention also covers what happens at the end. Retired hardware goes through sanitization before it’s sold, donated or recycled, and the inventory records the disposal.</p>

<h2>How do you protect data at rest, in transit and in use?</h2>
<p>Data exists in three states, and each needs different controls.</p>
<table>
<thead><tr><th>State</th><th>Where the data is</th><th>Typical controls</th></tr></thead>
<tbody>
<tr><td>At rest</td><td>Disks, databases, backups, removable media</td><td>Full disk or file encryption with AES, access control lists, physical security, key management</td></tr>
<tr><td>In transit</td><td>Moving across a network</td><td>TLS 1.2 or 1.3, IPsec virtual private networks, SSH, link encryption</td></tr>
<tr><td>In use</td><td>Loaded in memory and being processed by the CPU</td><td>Access control, memory protection, trusted execution environments for confidential computing, homomorphic encryption in limited cases</td></tr>
</tbody>
</table>
<p>Data in use is the hardest to protect because most data has to be decrypted before a processor can work on it. That’s why attacks on memory, such as reading secrets from a running process, are so effective. Encryption at rest also won’t help against an attacker who logs in as a legitimate user, since the system decrypts the data for them. Expect at least one question that hinges on picking the control that fits the state described.</p>

<h2>What is the difference between scoping and tailoring?</h2>
<p>Scoping decides which controls in a baseline apply to your environment, and tailoring adjusts the controls that remain so they fit your mission and risk. NIST treats scoping as one step inside the larger tailoring process, but the exam usually tests them as separate ideas.</p>
<p>The process starts with a baseline. In the federal world, you categorize a system as low, moderate or high impact using FIPS 199, then start from the matching control baseline in NIST SP 800-53B, which draws its controls from the NIST SP 800-53 catalog.</p>
<ul>
<li>Scoping example: your office has no wireless network, so you remove the wireless access controls from the baseline.</li>
<li>Tailoring example: the baseline requires account lockout after a number of failed attempts, and you set that number to 5 to fit your policy.</li>
<li>Compensating control example: a legacy system can’t support multifactor authentication, so you isolate it and add extra monitoring. Choosing compensating controls is part of tailoring.</li>
</ul>
<p>Standards selection is the step before all of this. The organization picks the frameworks that match its legal and business needs, such as ISO/IEC 27001 for a certifiable information security management system, ISO/IEC 27002 for control guidance, NIST SP 800-53 for federal systems, the CIS Critical Security Controls for prioritized technical safeguards, or PCI DSS when it handles payment card data. Laws and contracts often make the choice for you.</p>

<h2>What is the difference between pseudonymization, anonymization and tokenization?</h2>
<p>Pseudonymization replaces identifiers with substitutes but can be reversed with extra information. Anonymization removes identifying information so that nobody can reasonably re-identify the person. Tokenization swaps a sensitive value for a random token and keeps the mapping in a secured token vault.</p>
<table>
<thead><tr><th>Technique</th><th>Reversible?</th><th>Still personal data under GDPR?</th><th>Common use</th></tr></thead>
<tbody>
<tr><td>Pseudonymization</td><td>Yes, with the separately held key or table</td><td>Yes</td><td>Research and analytics where records may need relinking</td></tr>
<tr><td>Anonymization</td><td>No, if done properly</td><td>No, it falls outside GDPR</td><td>Publishing statistics, sharing datasets</td></tr>
<tr><td>Tokenization</td><td>Only through the token vault</td><td>Yes, for whoever can reach the vault</td><td>Payment card numbers, shrinking PCI DSS scope</td></tr>
<tr><td>Data masking</td><td>Usually no</td><td>Depends on what remains</td><td>Showing only the last four digits, building test data</td></tr>
</tbody>
</table>
<p>True anonymization is harder than it looks. Combining quasi-identifiers such as postal code, birth date and gender can single out many people, so removing names alone doesn’t anonymize a dataset. Tokens differ from encryption because there’s no mathematical relationship between the token and the original value. Without the vault, a token reveals nothing.</p>

<h2>How do DRM, DLP and CASB protect data?</h2>
<p>These three tools protect data in different places. Digital rights management (DRM) travels with the file. Data loss prevention (DLP) watches where data goes. A cloud access security broker (CASB) sits between users and cloud services.</p>
<ul>
<li>DRM, sometimes called information rights management (IRM) in enterprise products, encrypts content and enforces rules such as no printing, no forwarding or expiry after 30 days, even after the file leaves your network.</li>
<li>DLP inspects content for sensitive patterns like card numbers or classification tags and blocks, quarantines or alerts. Network DLP watches traffic, endpoint DLP watches activity on devices such as copying to USB drives, and discovery DLP scans storage for data at rest.</li>
<li>A CASB gives visibility into cloud use, including shadow IT, and enforces policy on cloud apps. It can run as a forward or reverse proxy that sees traffic in real time or connect to cloud services through their APIs to inspect stored data.</li>
</ul>
<p>DLP only works if data is classified first, because the tool needs to know what sensitive looks like. That’s why “classify the data” is so often the right first step in questions about deploying DLP.</p>`,
    },
    {
      id: 'exam-tips',
      label: 'Exam Tips',
      html: `
<h2>What are the most common Domain 2 mistakes?</h2>
<ul>
<li>Naming the custodian when the question asks who is accountable. Custodians do the work, owners own the outcome.</li>
<li>Picking degaussing for an SSD. It doesn’t affect flash storage at all.</li>
<li>Assuming Confidential is the top level everywhere. It’s the lowest classified government level.</li>
<li>Treating pseudonymized data as outside GDPR. Only properly anonymized data leaves its scope.</li>
<li>Choosing a technical tool before classification exists. DLP, labeling and handling rules all depend on it.</li>
<li>Destroying records under a retention schedule after a legal hold arrives. The hold wins.</li>
<li>Calling the removal of irrelevant controls tailoring when the exam wants scoping.</li>
</ul>

<h2>How does ISC2 frame Domain 2 questions?</h2>
<p>Many questions describe a person or an action and ask you to name it. Read every verb. Someone who “decides” or “approves” is an owner or controller. Someone who “performs,” “maintains” or “processes on behalf of” is a custodian or processor. Sanitization questions turn on two details: the media type and whether the media leaves your control. A drive that will be resold points to purge, and a drive holding top secret data that will never be reused points to destruction.</p>
<p>When a question asks what to do first, the answer is often a management step. Identify the owner, classify the data, check the retention policy or get a documented risk acceptance before you buy or configure anything.</p>

<h2>Which Domain 2 facts need exact memorization?</h2>
<ul>
<li>Government levels in order: Top Secret, Secret, Confidential, Unclassified, with exceptionally grave, serious and damage</li>
<li>A typical commercial ladder: Confidential or Proprietary, Private, Sensitive, Public</li>
<li>The NIST SP 800-88 categories: clear, purge, destroy</li>
<li>Crypto erase counts as purge, and degaussing doesn’t work on flash</li>
<li>Owner, custodian, steward, administrator, user and subject responsibilities</li>
<li>GDPR controller decides purposes and means, processor acts on instructions under an Article 28 contract</li>
<li>The three data states and one control for each</li>
<li>Scoping removes what doesn’t apply, tailoring adjusts what remains</li>
</ul>`,
    },
    {
      id: 'practice',
      label: 'Practice Questions',
      html: `
<h2>Domain 2 practice questions</h2>
<p>Try each one before opening the answer. These are written for this course in the style of the exam.</p>

<div class="question">
<p><strong>1.</strong> A bank’s customer account database needs a classification level. Who should make that decision?</p>
<ol type="A"><li>The database administrator</li><li>The senior manager who owns the customer accounts business</li><li>The chief information security officer</li><li>The IT operations team that hosts the database</li></ol>
<details><summary>Show answer</summary><p>B. The data owner, a senior business manager, is accountable for the data and sets its classification. Option D describes the custodian, who protects the data but doesn’t decide its level.</p></details>
</div>

<div class="question">
<p><strong>2.</strong> Leadership wants to stop customer records from leaving the company by email and wants a data loss prevention system deployed this quarter. What should the security manager do FIRST?</p>
<ol type="A"><li>Buy the DLP product with the best detection rate</li><li>Install endpoint DLP agents on every laptop</li><li>Run security awareness training on email use</li><li>Make sure the data is identified and classified</li></ol>
<details><summary>Show answer</summary><p>D. DLP needs to know what sensitive data looks like, and that comes from classification and an inventory of where the data lives. Buying a product first, option A, skips the groundwork that makes the tool useful.</p></details>
</div>

<div class="question">
<p><strong>3.</strong> A company plans to sell used laptops with self-encrypting SSDs that held internal business data. Which method is BEST for sanitizing the drives while leaving them usable?</p>
<ol type="A"><li>Cryptographic erase using the drive’s built-in function</li><li>Degaussing each drive</li><li>Overwriting the drive three times with zeros</li><li>A quick format followed by a reinstall of the operating system</li></ol>
<details><summary>Show answer</summary><p>A. Crypto erase destroys the media encryption key, which is a purge method under NIST SP 800-88 and leaves the drive reusable. Degaussing, option B, has no effect on flash memory, and overwriting misses areas hidden by wear leveling and over-provisioning.</p></details>
</div>

<div class="question">
<p><strong>4.</strong> A European retailer hires a payroll company to calculate staff pay. The payroll company uses the employee data only as the retailer instructs. Under GDPR, what is the payroll company?</p>
<ol type="A"><li>Controller</li><li>Joint controller</li><li>Processor</li><li>Data subject</li></ol>
<details><summary>Show answer</summary><p>C. A processor handles personal data on behalf of and under the instructions of the controller. It would only be a joint controller, option B, if it helped decide the purposes and means of the processing.</p></details>
</div>

<div class="question">
<p><strong>5.</strong> In the United States government classification scheme, unauthorized disclosure of information at which level could reasonably be expected to cause serious damage to national security?</p>
<ol type="A"><li>Confidential</li><li>Top Secret</li><li>Secret</li><li>Unclassified</li></ol>
<details><summary>Show answer</summary><p>C. Secret is tied to serious damage. Top Secret, option B, is tied to exceptionally grave damage, and Confidential is tied to damage.</p></details>
</div>

<div class="question">
<p><strong>6.</strong> An agency adopts the NIST SP 800-53B moderate baseline. Its facility has no wireless networks, so it removes the wireless access controls from its control set. What is this called?</p>
<ol type="A"><li>Scoping</li><li>Tailoring</li><li>Compensating</li><li>Hardening</li></ol>
<details><summary>Show answer</summary><p>A. Scoping removes baseline controls that don’t apply to the environment. Tailoring, option B, is the broader adjustment of controls that do apply, such as setting parameter values or choosing compensating controls.</p></details>
</div>

<div class="question">
<p><strong>7.</strong> Legal sends a hold notice covering project records that the retention schedule says should be destroyed next week. What should the records manager do FIRST?</p>
<ol type="A"><li>Destroy the records on schedule, since the policy is approved</li><li>Ask the custodian to copy the records to offsite backup</li><li>Anonymize the records so they’re no longer sensitive</li><li>Suspend destruction of the covered records and preserve them</li></ol>
<details><summary>Show answer</summary><p>D. A legal hold overrides the retention schedule, so the covered records must be preserved in their original form. Option B sounds careful, but making extra copies doesn’t stop the scheduled destruction of the originals and can create new discovery problems.</p></details>
</div>

<div class="question">
<p><strong>8.</strong> A server running a critical application reaches end of support next month. A replacement won’t be ready for nine months. What is the BEST course of action?</p>
<ol type="A"><li>Keep running the server as is until the replacement arrives</li><li>Document the risk, get the owner’s formal acceptance and add compensating controls such as network isolation</li><li>Shut the server down on the end of support date</li><li>Remove the server from the asset inventory since the vendor no longer supports it</li></ol>
<details><summary>Show answer</summary><p>B. The owner should make an informed, documented risk decision while security reduces exposure with compensating controls. Option C ignores the business need, and option A leaves an unpatched system running with no plan.</p></details>
</div>

<div class="question">
<p><strong>9.</strong> An analytics team wants to share a customer dataset with a university so the shared copy is no longer personal data under GDPR. Which technique could achieve that?</p>
<ol type="A"><li>Anonymization that prevents re-identification</li><li>Pseudonymization with the key held by the company</li><li>Tokenization with a secure token vault</li><li>Encryption with AES 256</li></ol>
<details><summary>Show answer</summary><p>A. Only properly anonymized data falls outside GDPR. Pseudonymized data, option B, is still personal data because it can be relinked with the separately held key.</p></details>
</div>

<div class="question">
<p><strong>10.</strong> Which control is aimed at protecting data while it is being processed?</p>
<ol type="A"><li>TLS 1.3</li><li>Full disk encryption</li><li>A hardware trusted execution environment</li><li>IPsec in tunnel mode</li></ol>
<details><summary>Show answer</summary><p>C. A trusted execution environment protects code and data in memory while the CPU works on them, which is data in use. Full disk encryption, option B, protects data at rest, and TLS and IPsec protect data in transit.</p></details>
</div>

<div class="question">
<p><strong>11.</strong> Staff are uploading company files to personal cloud storage apps that IT has never approved. Management wants visibility into which cloud services are in use and policy enforcement on them. Which tool is the BEST fit?</p>
<ol type="A"><li>Digital rights management</li><li>A hardware security module</li><li>A network intrusion detection system</li><li>A cloud access security broker</li></ol>
<details><summary>Show answer</summary><p>D. A CASB discovers shadow IT cloud services and enforces policy between users and cloud apps. DRM, option A, protects individual files but doesn’t give visibility into which cloud services people use.</p></details>
</div>

<div class="question">
<p><strong>12.</strong> Hard drives that stored top secret data are being retired and will never be reused. Which NIST SP 800-88 category fits BEST?</p>
<ol type="A"><li>Clear</li><li>Destroy</li><li>Purge</li><li>Delete</li></ol>
<details><summary>Show answer</summary><p>B. For the most sensitive data with no plan to reuse the media, destruction gives the highest assurance. Purge, option C, is the right choice when media must stay usable, but there’s no reason to accept any leftover risk here.</p></details>
</div>

<div class="question">
<p><strong>13.</strong> Which role performs nightly backups, applies access controls and keeps systems patched according to the owner’s requirements?</p>
<ol type="A"><li>Data custodian</li><li>Data owner</li><li>Data subject</li><li>Data steward</li></ol>
<details><summary>Show answer</summary><p>A. The custodian carries out the day to day protection the owner specifies. The steward, option D, focuses on data quality, metadata and proper business use rather than running technical controls.</p></details>
</div>

<div class="question">
<p><strong>14.</strong> A backup tape contains both public marketing material and secret engineering designs. How should the tape be marked?</p>
<ol type="A"><li>Public, because most of the content is public</li><li>Two labels, one for each type of data</li><li>Secret, the highest classification of any data on it</li><li>Unmarked, so the contents don’t attract attention</li></ol>
<details><summary>Show answer</summary><p>C. Media holding mixed data is marked and handled at the highest classification it contains. Option B looks thorough, but the handler still has to protect the whole tape at the higher level, so dual labels add confusion and no protection.</p></details>
</div>

<div class="question">
<p><strong>15.</strong> During an office move, staff find a box of unlabeled backup tapes in a storage room. What should the security manager do FIRST?</p>
<ol type="A"><li>Degauss the tapes, since nobody remembers what’s on them</li><li>Throw the tapes in the regular trash</li><li>Restore the tapes to a production server to see what they hold</li><li>Secure the tapes as sensitive and work to identify their owner and contents</li></ol>
<details><summary>Show answer</summary><p>D. Unmarked media should be treated as sensitive until it’s identified, and the owner then decides on classification and retention. Option A feels safe, but the tapes might be under a retention requirement or legal hold, and destroying them without knowing could break the law.</p></details>
</div>`,
    },
    {
      id: 'cheat-sheet',
      label: 'Cheat Sheet',
      html: `
<h2>Domain 2 cheat sheet</h2>
<table>
<tbody>
<tr><th>Exam weight</th><td>10%</td></tr>
<tr><th>Who classifies data</th><td>The data owner, a senior business manager</td></tr>
<tr><th>Government levels</th><td>Top Secret (exceptionally grave), Secret (serious), Confidential (damage), Unclassified</td></tr>
<tr><th>Typical commercial levels</th><td>Confidential or Proprietary, Private, Sensitive, Public</td></tr>
<tr><th>Mixed media</th><td>Mark and handle at the highest classification present</td></tr>
<tr><th>Owner vs custodian</th><td>Owner decides and is accountable, custodian implements</td></tr>
<tr><th>GDPR controller vs processor</th><td>Controller sets purposes and means, processor follows instructions under an Article 28 contract</td></tr>
<tr><th>NIST SP 800-88</th><td>Clear, purge, destroy</td></tr>
<tr><th>SSD sanitization</th><td>Sanitize command, crypto erase or physical destruction. Never degaussing.</td></tr>
<tr><th>Crypto erase</th><td>Destroy the media encryption key, counts as purge</td></tr>
<tr><th>Legal hold</th><td>Overrides the retention schedule</td></tr>
<tr><th>EOL vs EOS</th><td>No longer sold vs no longer patched or supported</td></tr>
<tr><th>Data states</th><td>At rest (AES, FDE), in transit (TLS, IPsec), in use (TEE, memory protection)</td></tr>
<tr><th>Scoping vs tailoring</th><td>Remove controls that don’t apply vs adjust the ones that do</td></tr>
<tr><th>Anonymized data</th><td>Outside GDPR. Pseudonymized and tokenized data are still personal data.</td></tr>
<tr><th>DRM, DLP, CASB</th><td>Protects the file, watches data movement, governs cloud app use</td></tr>
</tbody>
</table>`,
    },
  ],

  faq: [
    { q: 'What percentage of the CISSP exam is Domain 2?', a: 'Domain 2, Asset Security, is 10% of the CISSP exam under the ISC2 outline effective April 2024. It ties with Domain 8 as the lightest weighted domain, but its terms show up in questions across the whole exam.' },
    { q: 'Who is responsible for classifying data on the CISSP exam?', a: 'The data owner, usually a senior business manager, decides the classification. The security team writes the policy and advises, and the custodian protects the data once it’s classified.' },
    { q: 'Does degaussing work on SSDs?', a: 'No. SSDs store data as electrical charge in flash cells, not magnetically, so a degausser has no effect. Use the drive’s sanitize command, cryptographic erase or physical destruction instead.' },
    { q: 'What is the difference between clearing and purging media?', a: 'Clearing, such as overwriting, protects against recovery with ordinary tools. Purging, such as degaussing a hard drive or crypto erase, protects against recovery even in a laboratory, which is what you need before media leaves your control.' },
    { q: 'Is pseudonymized data still covered by GDPR?', a: 'Yes. Pseudonymized data can be linked back to a person with the separately held key, so GDPR still treats it as personal data. Only data that has been properly anonymized falls outside the regulation.' },
  ],
};
