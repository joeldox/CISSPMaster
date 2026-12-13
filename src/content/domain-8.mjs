// CISSP Domain 8 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 8,
  metaTitle: 'CISSP Domain 8: Software Development Security (2026)',
  description: 'Free CISSP master class lesson on Domain 8, Software Development Security: SDLC models, CMM, SAST vs DAST, code flaws, SBOM, practice questions and exam tips.',
  h1: 'CISSP Domain 8: Software Development Security',
  intro: `<p class="lead">Domain 8 covers how to build, buy and run software securely, and it’s worth 10% of your score under the ISC2 exam outline in effect for 2026. It spans the software development life cycle, maturity models, the tools and pipelines developers use, application security testing, acquired and cloud software, and secure coding standards.</p>
<p>You don’t need to be a developer to pass it. The exam rarely shows you code. It asks where security belongs in a project, which testing method fits a situation, how to judge software you didn’t write, and which fix addresses the root cause of a flaw. Candidates who struggle usually know the attack names but pick a compensating control when the question wants the real fix.</p>`,

  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      html: `
<h2>What does CISSP Domain 8 cover?</h2>
<p>The ISC2 outline splits Domain 8 into 5 objectives. Here’s each one in plain language.</p>
<table>
<thead><tr><th>Objective</th><th>What it means for the exam</th></tr></thead>
<tbody>
<tr><td>8.1 Security in the software development life cycle (SDLC)</td><td>Development methods such as Waterfall, Agile, DevOps, DevSecOps and the Scaled Agile Framework, maturity models such as CMM and SAMM, operation and maintenance, change management and the integrated product team</td></tr>
<tr><td>8.2 Security controls in development ecosystems</td><td>Programming languages, libraries, tool sets, the IDE, runtimes, CI/CD pipelines, software configuration management, code repositories and application security testing (SAST, DAST, SCA, IAST)</td></tr>
<tr><td>8.3 Effectiveness of software security</td><td>Auditing and logging of changes, plus risk analysis and mitigation for applications</td></tr>
<tr><td>8.4 Security impact of acquired software</td><td>Commercial off-the-shelf products, open source, third-party code and managed services such as SaaS, PaaS and IaaS</td></tr>
<tr><td>8.5 Secure coding guidelines and standards</td><td>Source-code weaknesses and vulnerabilities, API security, secure coding practices and software-defined security</td></tr>
</tbody>
</table>

<h2>How hard is Domain 8?</h2>
<p>It’s one of the smaller domains, and for most people it’s moderate. Non-developers worry about it more than they should, because the questions stay at the level of a security leader who oversees development rather than someone writing the code. The hard part is precision. You need to tell SAST from IAST, aggregation from inference, and certification from accreditation, and the wrong options are built from exactly those near misses. Developers have the opposite problem. They know the attacks well but sometimes forget that ISC2 wants security requirements set at the start of a project and formally accepted by management at the end.</p>

<h2>How should you study this domain?</h2>
<ol>
<li>Learn the SDLC phases and the idea that security starts in requirements. Many questions hang on that single principle.</li>
<li>Memorize the five CMM levels in order and the four testing types in the SAST, DAST, IAST and SCA table.</li>
<li>For each code weakness in the Key Concepts tab, learn the one fix ISC2 treats as primary.</li>
<li>Work the practice questions, then read the database concepts again. Polyinstantiation and inference come up more often than their size suggests.</li>
</ol>`,
    },
    {
      id: 'concepts',
      label: 'Key Concepts',
      html: `
<h2>Why should security be built into requirements and design instead of testing?</h2>
<p>Because a flaw gets more expensive to fix with every phase it survives. A missing security requirement caught on a whiteboard costs a conversation. The same gap found during testing means rework of design, code and test cases. Found in production, it can mean an emergency patch, downtime, a breach notice and a redesign of components that other systems now depend on.</p>
<p>Design flaws are also the hardest kind to fix later. A buffer overflow is usually a few lines of code. An application that never planned for authorization between tenants, or that stores secrets in a format nobody can rotate, may need to be rebuilt. That’s why ISC2 answers almost always place security involvement at project initiation and in the requirements phase, with threat modeling during design, and testing as verification of what was planned rather than the first time security looks at the system. The popular phrase for this is “shift left,” meaning move security activity earlier on the project timeline.</p>
<p>Security requirements should be written down like any functional requirement. Examples are “all session tokens expire after 15 minutes of inactivity” or “every administrative action is logged with user ID and timestamp.” Misuse cases, which describe what an attacker would try, are a good way to find them.</p>

<h2>What are the phases of a secure software development life cycle?</h2>
<p>The software development life cycle (SDLC) is the structured process an organization follows from idea to retirement. Names vary between models, but a common sequence is:</p>
<ol>
<li>Initiation and requirements, where the business need, data sensitivity and security requirements are defined</li>
<li>Design, where architecture is set and threat modeling is done (STRIDE is the method most often named)</li>
<li>Development, where code is written to secure coding standards and reviewed</li>
<li>Testing, which includes unit, integration, regression, security and user acceptance testing</li>
<li>Deployment, including certification and accreditation before go-live</li>
<li>Operation and maintenance, where patches, monitoring and changes happen</li>
<li>Disposal, where the system is retired and its data is retained, archived or destroyed properly</li>
</ol>
<p>Operation and maintenance is the longest phase for most systems, and it’s where security quietly decays. New vulnerabilities appear in libraries, configurations drift and quick fixes skip review. Every change in this phase should pass through change management, and major changes should trigger a fresh security review or recertification.</p>
<p>The integrated product team (IPT) concept comes from defense acquisition. It’s a cross-functional team that brings development, security, operations, testing, procurement and business owners together for the life of a product. The point for the exam is that security is a member of the team from the start, not an outside reviewer who shows up at the end.</p>

<h2>How do Waterfall, Agile and DevSecOps compare for security?</h2>
<p>Each model can produce secure software, but each puts security work in a different place.</p>
<table>
<thead><tr><th>Model</th><th>How work flows</th><th>Where security fits</th><th>Main security risk</th></tr></thead>
<tbody>
<tr><td>Waterfall</td><td>Sequential phases, each finished and signed off before the next begins</td><td>Security requirements set up front, formal reviews at phase gates, testing near the end</td><td>Late discovery of flaws and difficulty changing course once design is locked</td></tr>
<tr><td>Agile (for example Scrum)</td><td>Short iterations called sprints, often 2 to 4 weeks, with working software at the end of each</td><td>Security stories and acceptance criteria in the backlog, a security champion on the team, review each sprint</td><td>Security work dropped from sprints in favor of features, thin documentation</td></tr>
<tr><td>DevSecOps</td><td>Continuous integration and delivery with automated pipelines and shared ownership between development, security and operations</td><td>Automated SAST, SCA, secrets scanning and DAST in the pipeline, with security as everyone’s job</td><td>Pipeline and tooling become a high-value target, and speed can outrun review</td></tr>
</tbody>
</table>
<p>A few related models appear too. The Spiral model repeats planning, risk analysis, engineering and evaluation in loops, and its defining feature is a risk analysis in every loop. DevOps joins development and operations to ship small changes often. DevSecOps adds security into that same flow rather than bolting it on afterward. The Scaled Agile Framework (SAFe) coordinates many Agile teams on one large product, which matters for security because shared architecture and security requirements need an owner above any single team.</p>

<h2>What are the five levels of the Capability Maturity Model?</h2>
<p>The Capability Maturity Model (CMM), developed at the Software Engineering Institute at Carnegie Mellon University, rates how mature and repeatable an organization’s software process is. Learn the five levels in order.</p>
<table>
<thead><tr><th>Level</th><th>Name</th><th>What it looks like</th></tr></thead>
<tbody>
<tr><td>1</td><td>Initial</td><td>Ad hoc and chaotic. Success depends on individual heroics.</td></tr>
<tr><td>2</td><td>Repeatable</td><td>Basic project management exists, so similar projects can repeat earlier successes.</td></tr>
<tr><td>3</td><td>Defined</td><td>Documented, standard processes are used across the organization.</td></tr>
<tr><td>4</td><td>Managed</td><td>Processes are measured and controlled with quantitative data.</td></tr>
<tr><td>5</td><td>Optimizing</td><td>The organization continuously improves its processes based on measurement and feedback.</td></tr>
</tbody>
</table>
<p>Its successor, Capability Maturity Model Integration (CMMI), renames some levels (level 2 becomes Managed and level 4 becomes Quantitatively Managed). The exam outline names CMM, so use the CMM names unless a question clearly says CMMI.</p>
<p>The Software Assurance Maturity Model (SAMM), maintained by OWASP, is aimed squarely at security. It groups practices under five business functions, Governance, Design, Implementation, Verification and Operations, and scores each practice on maturity levels so an organization can measure where it is and plan improvements. If a question asks for a maturity model focused on software security rather than general process quality, SAMM is the answer.</p>

<h2>How do change management and configuration management protect software?</h2>
<p>Change management makes sure every modification to production software is requested, reviewed for security impact, approved, tested, scheduled, documented and reversible. A change advisory board (CAB) often handles approval. Emergency changes can skip the waiting period, but they still get documented and reviewed afterward. They never skip the process entirely.</p>
<p>Software configuration management (SCM) tracks versions of code, builds and configuration so you always know exactly what is running and can rebuild it. Version control systems such as Git sit at the center of SCM. Good SCM gives you baselines, a record of who changed what and when, and the ability to roll back.</p>
<p>Objective 8.3 asks for auditing and logging of changes. In practice that means every commit is tied to an identified person, code reviews and approvals are recorded, pipeline runs are logged, and deployments to production can be traced back to an approved change ticket. Those records are what an auditor uses to prove that the code in production is the code that was reviewed. Separation of duties applies here as well. The developer who writes a change shouldn’t be the only person who approves it and moves it to production.</p>

<h2>How do you secure the software development ecosystem?</h2>
<p>Objective 8.2 treats the whole tool chain as an attack surface, not just the finished application. The main pieces and their controls:</p>
<ul>
<li>Programming languages differ in safety. C and C++ leave memory management to the developer, which is where buffer overflows come from. Memory-safe languages such as Java, C#, Go and Rust remove most of that class of bug. Compiled code is turned into machine code before it runs, while interpreted code is executed line by line by an interpreter at runtime.</li>
<li>Libraries and frameworks should come from trusted sources, be pinned to known versions and be tracked in an inventory so you can patch them.</li>
<li>The integrated development environment (IDE) and its plugins run with the developer’s privileges. Unvetted extensions can steal source code or credentials. Security linters and SAST plugins in the IDE catch flaws before a commit.</li>
<li>Runtime environments, such as the Java Virtual Machine or the .NET Common Language Runtime, can sandbox code and enforce memory safety, but they need patching like any other platform.</li>
<li>Continuous integration and continuous delivery (CI/CD) pipelines should run with least-privilege service accounts, keep secrets in a vault rather than in scripts, sign build artifacts and require approval gates before production.</li>
<li>Code repositories need multifactor authentication, branch protection, required reviews before merge, signed commits where possible and secrets scanning to catch keys pushed by mistake.</li>
</ul>
<p>Object-oriented terms still appear in this domain. Encapsulation hides an object’s internal data behind its methods. Inheritance lets a class reuse another class’s properties. Polymorphism lets the same method behave differently depending on the object. For quality and security, you want high cohesion (a module does one focused job) and low coupling (modules depend on each other as little as possible).</p>

<h2>What is the difference between SAST, DAST, IAST and SCA?</h2>
<p>All four are application security testing methods, and the exam likes to describe one and ask you to name it.</p>
<table>
<thead><tr><th>Method</th><th>What it examines</th><th>Needs running app?</th><th>Strengths</th><th>Weaknesses</th></tr></thead>
<tbody>
<tr><td>Static application security testing (SAST)</td><td>Source code, bytecode or binaries, from the inside (white box)</td><td>No</td><td>Runs early, even in the IDE, and points to the exact line of code</td><td>False positives, and it can’t see runtime or configuration problems</td></tr>
<tr><td>Dynamic application security testing (DAST)</td><td>The running application from the outside, by sending requests (black box)</td><td>Yes</td><td>Finds real, exploitable runtime and configuration issues without source code</td><td>Runs later in the cycle and can’t point to the line of code at fault</td></tr>
<tr><td>Interactive application security testing (IAST)</td><td>The running application from the inside, through an agent that instruments it during functional testing</td><td>Yes</td><td>Combines runtime context with code-level detail, usually with fewer false positives</td><td>Needs an agent and good test coverage, and support depends on the language</td></tr>
<tr><td>Software composition analysis (SCA)</td><td>Third-party and open source components the application includes</td><td>No</td><td>Finds known vulnerable versions and license obligations, and can produce an SBOM</td><td>Says nothing about flaws in your own custom code</td></tr>
</tbody>
</table>
<p>Two related terms help with elimination. Fuzzing feeds large volumes of malformed or random input to a program to make it crash, which is good at finding input handling and memory bugs. Runtime application self-protection (RASP) is not testing. It’s a protective agent in production that blocks attacks as they happen. Manual code review by a peer is still the best way to find business logic flaws that no tool understands.</p>

<h2>Which source-code weaknesses show up most on the CISSP?</h2>
<p>Know what each one is and the single fix ISC2 treats as primary. Firewalls and web application firewalls help, but they’re compensating controls, not the fix.</p>
<table>
<thead><tr><th>Weakness</th><th>What happens</th><th>Primary fix</th></tr></thead>
<tbody>
<tr><td>SQL injection</td><td>User input is concatenated into a database query and changes the query’s logic</td><td>Parameterized queries (prepared statements), backed by input validation and a least-privilege database account</td></tr>
<tr><td>Cross-site scripting (XSS)</td><td>Attacker-supplied script runs in another user’s browser in the context of a trusted site</td><td>Context-aware output encoding, plus input validation, with Content Security Policy as an extra layer</td></tr>
<tr><td>Cross-site request forgery (CSRF)</td><td>A malicious site makes a logged-in user’s browser send an unwanted request to a trusted site</td><td>Unpredictable anti-CSRF tokens tied to the session, plus SameSite cookies and re-authentication for sensitive actions</td></tr>
<tr><td>Buffer overflow</td><td>Data written past the end of a memory buffer overwrites adjacent memory, sometimes letting an attacker run code</td><td>Bounds checking on all input, safe library functions or memory-safe languages, with ASLR, DEP and stack canaries as mitigations</td></tr>
<tr><td>Race condition and time of check to time of use (TOCTOU)</td><td>The state of a resource changes between when it’s checked and when it’s used</td><td>Atomic operations and proper locking so check and use happen as one step</td></tr>
<tr><td>Insecure deserialization</td><td>Untrusted serialized objects are rebuilt by the application and can trigger code execution or tampering</td><td>Don’t deserialize untrusted data, or verify integrity with signatures and allow only expected types</td></tr>
<tr><td>Hard-coded credentials</td><td>Passwords or keys are written into source code or config files and leak with the code</td><td>Store secrets in a vault or secrets manager, inject them at runtime and rotate them</td></tr>
</tbody>
</table>
<p>Cross-site scripting has three types. Stored (persistent) XSS saves the script on the server, for example in a forum post, so it runs for everyone who views the page. Reflected XSS bounces the script off the server in a single response, usually through a crafted link. DOM-based XSS happens entirely in the browser when client-side JavaScript writes untrusted data into the page. The easy way to keep XSS and CSRF apart is trust direction. XSS abuses the user’s trust in a site. CSRF abuses the site’s trust in the user’s browser.</p>
<p>Also watch for maintenance hooks, sometimes called backdoors or trapdoors. They’re hidden entry points developers leave in for testing. They should be removed before release, and code review is the control that catches them.</p>
<p>The OWASP Top 10 is the standard reference list of the most critical web application security risks, updated every few years. Recent editions have included categories such as broken access control, injection and security misconfiguration. Don’t memorize a specific year’s ranking for the exam. Know that it exists, that it’s an awareness document rather than a complete standard, and that the OWASP Application Security Verification Standard (ASVS) is the better choice when you need testable requirements.</p>

<h2>Why are parameterized queries better than filtering input?</h2>
<p>Because a parameterized query separates code from data, so input can never be read as part of the SQL command no matter what characters it contains. The query structure is sent to the database first with placeholders, and user values are bound afterward as pure data. Filtering tries to remove dangerous characters, and attackers have a long history of finding encodings and edge cases that slip past filters.</p>
<p>Input validation still matters as a second layer. The rules ISC2 expects you to know:</p>
<ul>
<li>Validate on the server. Client-side checks in the browser improve usability but an attacker can bypass them with a proxy in seconds.</li>
<li>Prefer allow lists (accept only known good values, such as a five-digit ZIP code) over block lists (reject known bad values).</li>
<li>Check type, length, format and range, and reject rather than try to repair bad input.</li>
<li>Encode output for the context where it’s used, such as HTML, JavaScript or a URL.</li>
<li>Fail securely, with generic error messages to users and detailed messages only in protected logs.</li>
</ul>
<p>Stored procedures can help against SQL injection too, but only if they don’t build dynamic SQL from input inside the procedure.</p>

<h2>How do you assess the effectiveness of software security?</h2>
<p>You measure it against the requirements and risks you defined, using evidence rather than assumptions. Objective 8.3 names two parts. The first is auditing and logging of changes, covered above, which proves who changed what and that the process was followed. Application logs should record authentication events, access to sensitive data, administrative actions and input validation failures, and they should be protected from tampering and kept out of reach of the application’s normal users.</p>
<p>The second is risk analysis and mitigation. Threat modeling during design identifies risks, and each one gets a response: mitigate with a control, transfer, avoid by removing the feature, or accept with a documented sign-off. Effectiveness is then checked with code review, the testing methods above, penetration testing before major releases and tracking of findings to closure. Useful measures include the number of open high-severity findings, how long findings stay open and how many defects escape into production. A tool that reports zero findings isn’t proof of security. It may simply not be looking at the right code.</p>

<h2>How do you assess the security of acquired software?</h2>
<p>You can’t review its design the way you review your own, so you assess the supplier, the product and the contract. Objective 8.4 lists four sources.</p>
<ul>
<li>Commercial off-the-shelf (COTS) software usually comes without source code. Look at the vendor’s secure development practices, patch history, independent certifications such as Common Criteria for some products, and the contract’s security and support terms. Change default credentials and harden configuration before deployment.</li>
<li>Open source gives you the code but no vendor obligation. Check how active the project is, how fast it fixes vulnerabilities and what license it uses.</li>
<li>Third-party and outsourced code needs contract terms for secure coding standards, right to audit, testing and ownership of the code.</li>
<li>Managed services move operation to the provider, so your controls become contractual and configuration based.</li>
</ul>
<p>Source code escrow protects you when you depend on a COTS vendor. A neutral third party holds a copy of the source code, and it’s released to you under conditions in the agreement, such as the vendor going out of business or ending support. It’s the classic answer to “what if the vendor disappears?”</p>
<p>A software bill of materials (SBOM) is an inventory of every component, library and version inside a piece of software. Common formats are SPDX and CycloneDX. When a new vulnerability is announced in a popular library, an SBOM lets you answer “are we affected?” in minutes instead of weeks. SCA tools produce and consume SBOMs.</p>
<p>Open source licenses carry legal risk. Permissive licenses such as MIT, BSD and Apache 2.0 allow broad reuse with attribution. Copyleft licenses such as the GNU General Public License (GPL) can require you to release your own source code if you distribute software that includes the covered code. Supply chain risk covers both accidental and malicious problems: abandoned packages, typosquatted package names, compromised maintainer accounts and tampered build systems. Controls include trusted repositories, pinned versions with hash checks, signed packages and SBOM review.</p>
<p>For cloud services, the shared responsibility model decides who secures what.</p>
<table>
<thead><tr><th>Service model</th><th>Provider secures</th><th>Customer still secures</th></tr></thead>
<tbody>
<tr><td>Infrastructure as a Service (IaaS)</td><td>Physical facilities, hardware, network and virtualization layer</td><td>Operating systems, patching, middleware, applications, data, identities and configuration</td></tr>
<tr><td>Platform as a Service (PaaS)</td><td>Everything in IaaS plus the operating system and runtime platform</td><td>Their application code, data, identities and configuration</td></tr>
<tr><td>Software as a Service (SaaS)</td><td>The full application stack</td><td>Their data, user accounts and access, and the security settings the application exposes</td></tr>
</tbody>
</table>
<p>In every model, the customer stays accountable for its data. Enterprise applications delivered as managed services follow the same logic. Read the contract and the provider’s independent audit reports, such as a SOC 2 Type II report, to confirm the provider’s side.</p>

<h2>What database security concepts appear in Domain 8?</h2>
<p>Databases show up because most applications sit on one. These are the terms to know.</p>
<ul>
<li>ACID describes reliable transactions. Atomicity means a transaction completes fully or not at all. Consistency means it moves the database from one valid state to another. Isolation means concurrent transactions don’t interfere with each other. Durability means a committed transaction survives a crash.</li>
<li>Aggregation is combining many pieces of lower-sensitivity data so the collection becomes more sensitive than any single item. A list of every employee’s office location is an example.</li>
<li>Inference is deducing information you aren’t cleared to see from data you are allowed to see. Seeing a sudden spike in late-night pizza orders at a government building and concluding an operation is underway is the classic example.</li>
<li>Polyinstantiation creates multiple rows with the same primary key at different classification levels. A lower-cleared user sees a cover story instead of an empty slot, which prevents them from inferring that a secret record exists.</li>
<li>View-based access control limits users to a virtual table showing only the rows and columns they need, without granting access to the underlying tables.</li>
<li>Content-dependent access control decides based on the data itself, such as hiding salary fields. Context-dependent access control decides based on circumstances, such as time of day or the sequence of earlier queries.</li>
</ul>
<p>Other inference defenses include cell suppression (hiding specific values), partitioning the database and adding noise or perturbation to statistical results. Concurrency controls such as locking stop two users from overwriting each other’s updates, which is the database version of a race condition.</p>

<h2>How do you secure an API?</h2>
<p>Treat every application programming interface (API) as a public front door, even if it was built only for your own mobile app, because attackers will find it and call it directly. The basics are:</p>
<ul>
<li>Authenticate every caller. OAuth 2.0 access tokens are common for delegated access. API keys identify a calling application but are weak on their own because they’re static and often leak.</li>
<li>Authorize every request at the object level. Checking that a user is logged in isn’t enough. The API must confirm this user may read this specific record, or attackers just change an ID number in the request.</li>
<li>Validate all input against a defined schema, including type, length and allowed values, and reject unexpected fields.</li>
<li>Apply rate limiting and throttling per client to slow brute force, credential stuffing, scraping and denial of service.</li>
<li>Encrypt traffic with TLS, return only the data the client needs, and log requests for monitoring.</li>
</ul>
<p>OWASP publishes a separate API Security Top 10 because broken object-level authorization and excessive data exposure are so common in APIs. An API gateway is a convenient place to enforce authentication, rate limits and logging consistently.</p>
<p>Software-defined security, also in objective 8.5, means security controls are expressed and enforced in code instead of configured by hand on individual devices. Firewall rules in infrastructure as code templates, policy as code evaluated in the pipeline and software-defined networking rules all count. The benefit is that security settings get version control, peer review and automated testing like any other code. The risk is that one bad template change spreads everywhere at once, so those templates need the same change control as application code.</p>

<h2>What is the difference between certification and accreditation?</h2>
<p>Certification is the technical evaluation of a system’s security controls against a set of requirements. Accreditation is the formal decision by a senior management official to accept the remaining risk and authorize the system to operate. Certification produces evidence. Accreditation is the business decision based on that evidence.</p>
<p>In current U.S. federal practice under the NIST Risk Management Framework, accreditation is called authorization, the senior official is the authorizing official (AO), and the result is an authorization to operate (ATO). Older material uses the term designated approving authority (DAA). The exam point stays the same: the technical team certifies, management accredits, and accreditation should be revisited when the system or its environment changes significantly. If a question asks who accepts the risk of putting new software into production, the answer is management, never the developers or the testers.</p>`,
    },
    {
      id: 'exam-tips',
      label: 'Exam Tips',
      html: `
<h2>What are the most common Domain 8 mistakes?</h2>
<ul>
<li>Choosing a web application firewall or network control when the question asks for the fix to a code flaw. Fix the code first, with parameterized queries for SQL injection and output encoding for XSS.</li>
<li>Saying security begins in testing. ISC2 wants security involved at initiation and in requirements.</li>
<li>Confusing DAST and IAST. Both need a running app, but only IAST has an agent inside it.</li>
<li>Thinking SCA finds flaws in custom code. It only looks at third-party components, their known vulnerabilities and their licenses.</li>
<li>Mixing up aggregation and inference. Aggregation is about the combined data being more sensitive. Inference is about a person deducing something they shouldn’t know.</li>
<li>Letting the developer or tester accept risk. Accreditation belongs to a senior manager.</li>
<li>Trusting client-side validation. Anything in the browser can be bypassed.</li>
</ul>

<h2>How does ISC2 frame software security questions?</h2>
<p>Most Domain 8 questions put you in the role of a security leader advising a development program, not a developer at a keyboard. You’ll see scenarios like a team moving to DevOps, a business buying a product from a small vendor or a breach traced to a library nobody knew was in the build. The best answer usually addresses the root cause in the process, such as adding security requirements, putting SCA into the pipeline or getting escrow into the contract, rather than a one-time patch.</p>
<p>When two answers look right, prefer the one that happens earlier in the life cycle, the one that fixes the cause over the symptom, and the one that keeps a documented decision with the right owner. Words like “first” and “best” matter. A code review and a penetration test may both be valid, but if the code hasn’t been written yet, the answer is a security requirement or a threat model.</p>

<h2>Which Domain 8 facts need exact memorization?</h2>
<ul>
<li>The five CMM levels in order: initial, repeatable, defined, managed, optimizing</li>
<li>SAMM is OWASP’s security-focused maturity model with five business functions</li>
<li>SAST is white box and static, DAST is black box against a running app, IAST uses an agent inside a running app, SCA checks third-party components</li>
<li>ACID: atomicity, consistency, isolation, durability</li>
<li>Polyinstantiation prevents inference by giving lower-cleared users a cover story row</li>
<li>Primary fixes: parameterized queries for SQL injection, output encoding for XSS, anti-CSRF tokens for CSRF, bounds checking for buffer overflows, atomic operations for TOCTOU</li>
<li>The three XSS types: stored, reflected and DOM-based</li>
<li>Certification is technical evaluation, accreditation is management’s acceptance of risk</li>
<li>Escrow protects against a COTS vendor going out of business</li>
<li>The Spiral model’s defining feature is risk analysis in every loop</li>
</ul>`,
    },
    {
      id: 'practice',
      label: 'Practice Questions',
      html: `
<h2>Domain 8 practice questions</h2>
<p>Try each one before opening the answer. These are written for this course in the style of the exam.</p>

<div class="question">
<p><strong>1.</strong> Your company is starting a project to build a customer portal that will store payment data. When should the security team FIRST become involved?</p>
<ol type="A"><li>During project initiation and requirements gathering</li><li>When the first build is ready for code review</li><li>During user acceptance testing</li><li>After deployment, through a penetration test</li></ol>
<details><summary>Show answer</summary><p>A. Security requirements belong at the start, because flaws cost more to fix with every phase they survive. Code review in option B is a good control, but it verifies requirements that should already exist.</p></details>
</div>

<div class="question">
<p><strong>2.</strong> A code review finds that a login form builds its SQL statement by joining the username and password straight into the query text. What is the BEST way to fix this?</p>
<ol type="A"><li>Deploy a web application firewall in front of the application</li><li>Strip single quotes and semicolons from all input</li><li>Rewrite the query to use parameterized statements</li><li>Encrypt the database at rest</li></ol>
<details><summary>Show answer</summary><p>C. Parameterized queries keep user input as data so it can’t change the query’s logic. Option B is tempting, but character filtering is a block list that attackers routinely bypass with other encodings, and option A is only a compensating control.</p></details>
</div>

<div class="question">
<p><strong>3.</strong> An organization has documented, standard software development processes that every team follows, but it doesn’t yet collect quantitative metrics on them. Which CMM level fits best?</p>
<ol type="A"><li>Repeatable</li><li>Defined</li><li>Managed</li><li>Optimizing</li></ol>
<details><summary>Show answer</summary><p>B. Level 3, Defined, is where processes are documented and standardized across the organization. Managed (level 4) is tempting, but it requires quantitative measurement, which this organization doesn’t have yet.</p></details>
</div>

<div class="question">
<p><strong>4.</strong> A testing tool places an agent inside the running application and reports vulnerable code paths while QA staff run their normal functional tests. What type of testing is this?</p>
<ol type="A"><li>Static application security testing</li><li>Dynamic application security testing</li><li>Software composition analysis</li><li>Interactive application security testing</li></ol>
<details><summary>Show answer</summary><p>D. IAST instruments the running application from the inside. DAST also tests a running application, but it works from the outside with no agent and no view of the code.</p></details>
</div>

<div class="question">
<p><strong>5.</strong> Your company plans to run a critical business process on a COTS application from a small startup vendor. Management worries the vendor may not survive. Which control BEST addresses this concern?</p>
<ol type="A"><li>Request the vendor’s most recent penetration test report</li><li>Negotiate a source code escrow agreement</li><li>Require the vendor to carry cyber insurance</li><li>Perform DAST on the application before purchase</li></ol>
<details><summary>Show answer</summary><p>B. Escrow places the source code with a neutral third party and releases it to you if the vendor fails, so you can keep maintaining the software. A penetration test report in option A tells you about current security, not about what happens if the vendor disappears.</p></details>
</div>

<div class="question">
<p><strong>6.</strong> A user with a Secret clearance queries a database and sees a record about a routine training exercise. A Top Secret user querying the same primary key sees details of a real operation. Which technique is the database using?</p>
<ol type="A"><li>Polyinstantiation</li><li>Aggregation</li><li>Cell suppression</li><li>Content-dependent access control</li></ol>
<details><summary>Show answer</summary><p>A. Polyinstantiation stores multiple rows with the same key at different classification levels, giving the lower-cleared user a cover story so they can’t infer the secret record exists. Cell suppression in option C would hide the value, which itself can hint that something sensitive is there.</p></details>
</div>

<div class="question">
<p><strong>7.</strong> Besides known vulnerabilities in third-party components, what else does software composition analysis typically identify?</p>
<ol type="A"><li>Business logic flaws in custom code</li><li>Memory leaks at runtime</li><li>Race conditions in multithreaded code</li><li>License obligations of open source components</li></ol>
<details><summary>Show answer</summary><p>D. SCA inventories third-party components and reports both their known vulnerabilities and their licenses. Option A is tempting, but SCA doesn’t analyze your own code at all, and logic flaws usually need manual review.</p></details>
</div>

<div class="question">
<p><strong>8.</strong> A user logged into an online banking site visits a malicious page in another tab. The page silently submits a funds transfer form to the bank, and the browser includes the user’s session cookie. What is the BEST fix for the bank’s application?</p>
<ol type="A"><li>Encode all output displayed on bank pages</li><li>Require stronger passwords for online banking</li><li>Add unpredictable anti-CSRF tokens to state-changing requests</li><li>Move the site to a newer version of TLS</li></ol>
<details><summary>Show answer</summary><p>C. This is cross-site request forgery, and a session-bound token the attacker can’t guess stops forged requests. Output encoding in option A is the fix for cross-site scripting, a different attack that abuses the user’s trust in the site rather than the site’s trust in the browser.</p></details>
</div>

<div class="question">
<p><strong>9.</strong> A privileged program checks that a user may write to a file, and then opens it a moment later. An attacker replaces the file with a link to a system file between the check and the open. What is the primary fix?</p>
<ol type="A"><li>Make the check and the use a single atomic operation</li><li>Add bounds checking to the file name input</li><li>Log every file access</li><li>Run the program on a faster server</li></ol>
<details><summary>Show answer</summary><p>A. This is a time of check to time of use race condition, and atomic operations or proper locking close the gap. Logging in option C helps you detect the attack afterward but doesn’t prevent it.</p></details>
</div>

<div class="question">
<p><strong>10.</strong> A new application has completed technical security testing and the assessor has documented the remaining risks. Who should make the decision to put it into production?</p>
<ol type="A"><li>The lead developer</li><li>A senior management official who accepts the residual risk</li><li>The independent assessor who performed the certification</li><li>The change advisory board chair</li></ol>
<details><summary>Show answer</summary><p>B. Accreditation, or authorization, is management’s formal acceptance of risk. The assessor in option C performs certification, which provides the evidence but not the decision.</p></details>
</div>

<div class="question">
<p><strong>11.</strong> A DevSecOps team wants to catch insecure code patterns on every commit, before any build is deployed to a test environment. Which control should they add FIRST?</p>
<ol type="A"><li>DAST scans against the staging environment</li><li>An annual third-party penetration test</li><li>Runtime application self-protection in production</li><li>SAST in the CI pipeline</li></ol>
<details><summary>Show answer</summary><p>D. SAST analyzes source code without running it, so it fits on every commit before deployment. DAST in option A is useful, but it needs a running application, so it can’t act before deployment.</p></details>
</div>

<div class="question">
<p><strong>12.</strong> Your organization moves its customer relationship management system to a SaaS provider. Which responsibility stays with your organization?</p>
<ol type="A"><li>Patching the application servers</li><li>Securing the provider’s data center</li><li>Managing user accounts and access to the data</li><li>Maintaining the application’s source code</li></ol>
<details><summary>Show answer</summary><p>C. In SaaS the provider runs the whole stack, but the customer still controls who gets access and stays accountable for its data. Patching in option A is tempting because it’s a customer task in IaaS, but in SaaS the provider handles it.</p></details>
</div>

<div class="question">
<p><strong>13.</strong> During an outage, a developer pushes a fix directly to production at 2 a.m. without a change request. The fix works. What should happen NEXT?</p>
<ol type="A"><li>Roll the fix back immediately because it was unauthorized</li><li>Document the change through the emergency change process and have it reviewed after the fact</li><li>Take no action because the outage is resolved</li><li>Revoke the developer’s production access permanently</li></ol>
<details><summary>Show answer</summary><p>B. Emergency changes still go through change management, just after the fact, so the change is recorded, reviewed and tied to a person. Rolling back in option A would restart the outage without any assessment of whether the fix is safe.</p></details>
</div>

<div class="question">
<p><strong>14.</strong> An analyst with no access to classified plans notices that a military base has ordered unusually large food deliveries and extra fuel, and correctly concludes a deployment is imminent. Which concept does this describe?</p>
<ol type="A"><li>Inference</li><li>Aggregation</li><li>Polyinstantiation</li><li>Data mining</li></ol>
<details><summary>Show answer</summary><p>A. Inference is deducing information you aren’t authorized to see from data you can see. Aggregation in option B is close, but it describes the combined data becoming more sensitive, while this question focuses on the person deducing a secret.</p></details>
</div>

<div class="question">
<p><strong>15.</strong> A public login API is receiving thousands of automated credential stuffing attempts each minute from many sources. Which control BEST reduces the attack’s effectiveness?</p>
<ol type="A"><li>Upgrading the API to TLS 1.3</li><li>Making API keys longer</li><li>Returning detailed error messages for failed logins</li><li>Rate limiting and throttling requests per client and per account</li></ol>
<details><summary>Show answer</summary><p>D. Rate limiting slows automated guessing enough to make it impractical and gives monitoring time to react. TLS 1.3 in option A protects traffic in transit, but it does nothing to stop someone from submitting stolen credentials.</p></details>
</div>`,
    },
    {
      id: 'cheat-sheet',
      label: 'Cheat Sheet',
      html: `
<h2>Domain 8 cheat sheet</h2>
<table>
<tbody>
<tr><th>Exam weight</th><td>10%</td></tr>
<tr><th>When security starts</th><td>Project initiation and requirements, threat model in design</td></tr>
<tr><th>CMM levels</th><td>Initial, repeatable, defined, managed, optimizing</td></tr>
<tr><th>SAMM</th><td>OWASP security maturity model: governance, design, implementation, verification, operations</td></tr>
<tr><th>Spiral model</th><td>Repeated loops with risk analysis in each</td></tr>
<tr><th>SAST</th><td>Static, white box, source code, early, more false positives</td></tr>
<tr><th>DAST</th><td>Black box against a running app, no source needed</td></tr>
<tr><th>IAST</th><td>Agent inside a running app during functional tests</td></tr>
<tr><th>SCA</th><td>Third-party components, known vulnerabilities, licenses, SBOM</td></tr>
<tr><th>Code flaw fixes</th><td>SQLi parameterized queries, XSS output encoding, CSRF tokens, overflow bounds checking, TOCTOU atomic operations</td></tr>
<tr><th>XSS types</th><td>Stored, reflected, DOM-based</td></tr>
<tr><th>Input validation</th><td>Server side, allow list over block list</td></tr>
<tr><th>ACID</th><td>Atomicity, consistency, isolation, durability</td></tr>
<tr><th>Aggregation vs inference</th><td>Combined data more sensitive vs deducing what you can’t see</td></tr>
<tr><th>Polyinstantiation</th><td>Same key at different levels, prevents inference</td></tr>
<tr><th>Escrow</th><td>Third party holds COTS source code in case the vendor fails</td></tr>
<tr><th>Certification vs accreditation</th><td>Technical evaluation vs management acceptance of risk</td></tr>
<tr><th>API basics</th><td>Authenticate, authorize per object, validate input, rate limit, TLS, log</td></tr>
</tbody>
</table>`,
    },
  ],

  faq: [
    { q: 'What percentage of the CISSP exam is Domain 8?', a: 'Domain 8, Software Development Security, is 10% of the CISSP exam under the ISC2 outline effective April 2024. It ties with Domain 2 as one of the two smallest domains.' },
    { q: 'Do I need to know how to code to pass CISSP Domain 8?', a: 'No. The exam almost never shows code and focuses on where security fits in the development process and which control fixes a given flaw. Knowing the common weaknesses and their primary fixes matters far more than programming skill.' },
    { q: 'What is the difference between SAST and DAST?', a: 'SAST examines source code without running it, so it can run early and point to the exact line at fault. DAST tests the running application from the outside like an attacker would, so it finds runtime and configuration problems but can’t see the code.' },
    { q: 'What are the five levels of the Capability Maturity Model?', a: 'Initial, repeatable, defined, managed and optimizing, in that order. Level 3 is where processes become documented standards across the organization, and level 4 adds quantitative measurement.' },
    { q: 'What is polyinstantiation in CISSP?', a: 'Polyinstantiation stores more than one version of a record under the same key at different classification levels. Lower-cleared users see a cover story, which stops them from inferring that a more sensitive record exists.' },
  ],
};
