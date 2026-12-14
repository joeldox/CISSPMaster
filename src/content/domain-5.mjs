// CISSP Domain 5 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 5,
  metaTitle: 'CISSP Domain 5: Identity and Access Management (2026)',
  description: 'Free CISSP master class lesson on Domain 5, Identity and Access Management: MFA, biometrics, access models, SAML, OAuth, Kerberos, RADIUS and practice quizzes.',
  h1: 'CISSP Domain 5: Identity and Access Management (IAM)',
  intro: `<p class="lead">Domain 5 covers identity and access management and makes up 13% of the CISSP exam under the ISC2 exam outline in effect for 2026. It’s about proving who someone is, deciding what they can touch, and keeping that access correct from the day they’re hired to the day they leave.</p>
<p>Most people walk in thinking this is the easy, familiar domain because everyone has used a password and a badge. The trouble is in the details. ISC2 likes to test the difference between authentication and authorization, which access control model fits a scenario, and which protocol does what. Candidates who blur SAML and OAuth, or RADIUS and TACACS+, give away points they could have kept with an afternoon of careful study.</p>`,

  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      html: `
<h2>What does CISSP Domain 5 cover?</h2>
<p>The ISC2 outline splits Domain 5 into six objectives. Here’s what each one means in practice.</p>
<table>
<thead><tr><th>Objective</th><th>What it means for the exam</th></tr></thead>
<tbody>
<tr><td>5.1 Control physical and logical access to assets</td><td>Access to information, systems, devices, facilities, applications and services, from door badges to application permissions</td></tr>
<tr><td>5.2 Design identification and authentication strategy</td><td>Groups and roles, AAA, MFA and passwordless, session management, identity proofing, federated identity, password vaults, single sign-on and just-in-time access</td></tr>
<tr><td>5.3 Federated identity with a third-party service</td><td>Trusting an outside identity provider, deployed on premises, in the cloud or as a hybrid</td></tr>
<tr><td>5.4 Implement and manage authorization mechanisms</td><td>RBAC, rule-based, MAC, DAC, ABAC and risk-based access control, plus policy decision and enforcement points</td></tr>
<tr><td>5.5 Manage the identity and access provisioning lifecycle</td><td>Access reviews, onboarding, transfers and offboarding, role definition, privilege escalation such as sudo, and service accounts</td></tr>
<tr><td>5.6 Implement authentication systems</td><td>OpenID Connect and OAuth, SAML, Kerberos, RADIUS and TACACS+</td></tr>
</tbody>
</table>

<h2>How hard is Domain 5?</h2>
<p>It’s moderate, and more memorization-heavy than Domains 1 or 7. You need exact recall on biometric error types, the steps of Kerberos, protocol ports and the rules behind each access control model. The scenario questions aren’t usually deep, but the answer choices are built to punish anyone who mixes up similar terms. If you can explain why OAuth isn’t an authentication protocol and why rule-based isn’t the same as role-based, you’re ahead of most candidates.</p>

<h2>How should you study this domain?</h2>
<ol>
<li>Start with the vocabulary of identification, authentication, authorization and accounting. Every other topic in the domain hangs off those four words.</li>
<li>Build your own comparison tables for the access control models and the federation protocols, then check them against the ones in Key Concepts.</li>
<li>Walk through the Kerberos ticket exchange on paper until you can draw it from memory.</li>
<li>Work the practice questions and read every explanation, especially the reason the tempting wrong answer fails.</li>
<li>Review the cheat sheet the week before your exam.</li>
</ol>`,
    },
    {
      id: 'concepts',
      label: 'Key Concepts',
      html: `
<h2>What is the difference between identification, authentication, authorization and accounting?</h2>
<p>Identification is claiming an identity, authentication is proving it, authorization is deciding what that identity may do, and accounting is recording what it actually did. Typing a username is identification. Entering the password is authentication. The file server checking an access control list is authorization. The log entry showing you opened the payroll file at 9:14 is accounting.</p>
<p>The outline calls this AAA (authentication, authorization and accounting). You’ll also see accountability used in place of accounting. Accountability needs unique identities. Shared accounts like a team login called “admin” break it, because the logs can’t tell you which person did what. That’s why ISC2 answers almost always favor individual accounts over shared ones, even for administrators.</p>
<p>Groups and roles sit on top of identities. A group is a collection of users that receives the same permissions. A role is defined by a job function, such as accounts payable clerk, and carries the permissions that job needs. Assigning rights to groups or roles instead of individuals makes reviews and changes far easier.</p>

<h2>What are the authentication factor types?</h2>
<p>There are three classic factor types, and two more that the exam treats as supporting factors.</p>
<table>
<thead><tr><th>Factor</th><th>Also called</th><th>Examples</th></tr></thead>
<tbody>
<tr><td>Something you know</td><td>Type 1</td><td>Password, passphrase, PIN, answers to security questions</td></tr>
<tr><td>Something you have</td><td>Type 2</td><td>Smart card, hardware token, phone running an authenticator app, FIDO2 security key</td></tr>
<tr><td>Something you are</td><td>Type 3</td><td>Fingerprint, iris, retina, face, palm vein pattern</td></tr>
<tr><td>Somewhere you are</td><td>Location</td><td>GPS position, IP address range, being inside a specific building</td></tr>
<tr><td>Something you do</td><td>Behavior</td><td>Typing rhythm (keystroke dynamics), signature dynamics, gait</td></tr>
</tbody>
</table>
<p>Multi-factor authentication (MFA) means using factors from at least two different types. A password plus a PIN is still single factor, because both are something you know. Two passwords are not MFA either, no matter how long they are. An attacker who phishes one can phish the other the same way. A password plus a code from an authenticator app is MFA, because the second factor proves you hold a device.</p>
<p>One-time password tokens come in two flavors. HMAC-based one-time passwords (HOTP, RFC 4226) use a counter that advances each time you press the button. Time-based one-time passwords (TOTP, RFC 6238) change on a fixed interval, commonly 30 seconds, so the token and server need roughly synchronized clocks.</p>
<p>Passwordless authentication removes the shared secret entirely. FIDO2 with WebAuthn, including passkeys, stores a private key on the user’s device and proves possession with a public key challenge, usually unlocked by a fingerprint or local PIN. Because nothing reusable crosses the network and the key is bound to the real website, it resists phishing far better than passwords or text message codes.</p>

<h2>How do biometric error rates work?</h2>
<p>A Type I error is a false rejection, and a Type II error is a false acceptance. The false rejection rate (FRR) measures how often the system turns away a legitimate user. The false acceptance rate (FAR) measures how often it lets in someone who shouldn’t get in.</p>
<p>The two rates move in opposite directions as you adjust sensitivity. Turn sensitivity up and FAR drops, but FRR climbs and your employees get locked out of the data center. Turn it down and people get in easily, including some who shouldn’t. The point where the two curves meet is the crossover error rate (CER), also called the equal error rate (EER).</p>
<p>Lower CER is better. If one fingerprint reader has a CER of 2% and another has 4%, the first is the more accurate device. CER is the standard way to compare biometric systems from different vendors. For pure security, a Type II error is the worse one because it admits an impostor.</p>
<p>Beyond accuracy, expect questions on enrollment time, throughput (how many people per minute can pass), and user acceptance.</p>

<h2>How should identities be registered, proofed and managed?</h2>
<p>Identity proofing is verifying that a person is who they claim to be before you issue them a credential. Registration collects their details, proofing checks those details against evidence such as a government ID or an in-person visit, and establishment binds the verified person to an account and credential.</p>
<p>NIST SP 800-63 is the reference to know, and its current version is SP 800-63-4, finalized in 2025. It separates identity assurance levels (IAL1 to IAL3, how strongly identity was proofed), authenticator assurance levels (AAL1 to AAL3, how strong the login is) and federation assurance levels (FAL1 to FAL3, how strongly a federated assertion is protected).</p>
<p>Credential management covers how secrets are issued, stored, changed and revoked. NIST SP 800-63B moved away from forced periodic password changes and complexity rules, and the 2025 revision now forbids requiring them. It favors longer passwords, screening new passwords against lists of breached ones, and changing a password when there’s evidence of compromise. Password vaults (password managers) store credentials encrypted behind one strong master secret and let users keep a unique password for every site. Enterprise privileged access management tools go further by checking out administrator passwords, rotating them after use and recording sessions.</p>

<h2>How do you control physical and logical access to assets?</h2>
<p>Physical access control protects facilities and devices with things like badges, locks, guards and access control vestibules (mantraps). Logical access control protects information, systems, applications and services through accounts, permissions, network controls and encryption. The exam treats both as the same discipline with the same goals: only authorized subjects reach the asset, and every access can be traced.</p>
<p>A few points come up often. Tailgating (following someone through a door) defeats badges, which is why vestibules and turnstiles exist. For logical access, assets include more than files. Application programming interfaces, cloud services, mobile devices and Internet of Things gear all need an owner, an access policy and some way to log use. The principle of least privilege applies to all of it, and need to know narrows it further to the specific data a task requires.</p>

<h2>What is the difference between DAC, MAC, RBAC, rule-based and ABAC?</h2>
<p>The models differ in who decides access and what the decision is based on.</p>
<table>
<thead><tr><th>Model</th><th>Who controls access</th><th>Based on</th><th>Typical example</th></tr></thead>
<tbody>
<tr><td>Discretionary (DAC)</td><td>The data owner</td><td>Identity, using access control lists</td><td>Sharing a folder on Windows NTFS or setting Unix file permissions</td></tr>
<tr><td>Mandatory (MAC)</td><td>The system, following central policy</td><td>Security labels on objects and clearances on subjects</td><td>Military classification levels, SELinux</td></tr>
<tr><td>Role-based (RBAC)</td><td>Central administration</td><td>The subject’s job role</td><td>All nurses on a ward can read patient charts</td></tr>
<tr><td>Rule-based</td><td>Central administration</td><td>Global rules applied to every subject equally</td><td>Firewall rules, a rule blocking logins outside 7 a.m. to 7 p.m.</td></tr>
<tr><td>Attribute-based (ABAC)</td><td>Central policy</td><td>Attributes of the subject, object, action and environment</td><td>Managers in the finance department may approve invoices under $10,000 from a managed device</td></tr>
<tr><td>Risk-based</td><td>A policy engine</td><td>A real-time risk score built from context</td><td>Prompting for MFA when a login comes from a new country</td></tr>
</tbody>
</table>
<p>DAC is the most flexible and the weakest, because owners can hand out access freely and malware running as the user inherits all of it. MAC is the strictest. Users can’t change labels or grant access, and the system enforces rules such as Bell-LaPadula’s “no read up, no write down.” RBAC and rule-based models are both nondiscretionary, so watch the wording. “Role” points to job functions. “Rule” points to conditions that apply to everyone, like a time window.</p>
<p>ABAC is the most granular and is often described with Extensible Access Control Markup Language (XACML). Risk-based control is a form of adaptive access that steps up authentication or blocks access when the score crosses a threshold.</p>

<h2>How do policy decision points and policy enforcement points work?</h2>
<p>The policy decision point (PDP) evaluates a request against policy and decides allow or deny. The policy enforcement point (PEP) sits in front of the resource, intercepts the request, asks the PDP, and carries out the answer.</p>
<p>A simple example is a web gateway in front of an internal app. A user’s request hits the gateway (the PEP), which sends the user’s identity, device posture and the requested resource to the policy engine (the PDP). The engine returns “permit” and the gateway lets the traffic through.</p>
<p>Two supporting parts appear in the XACML model: the policy administration point (PAP), where policies are written, and the policy information point (PIP), which supplies attributes like department or clearance. Zero trust architecture, described in NIST SP 800-207, is built on this same split. If a question asks which component makes the decision, the answer is the PDP. If it asks which component blocks or allows the traffic, the answer is the PEP.</p>

<h2>What is the difference between single sign-on and federated identity management?</h2>
<p>Single sign-on (SSO) lets a user authenticate once and reach many systems inside one organization. Federated identity management (FIM) extends that trust across organizational boundaries, so a user authenticated by one organization can use services run by another.</p>
<p>In a federation, the identity provider (IdP) authenticates the user and vouches for them. The service provider, also called the relying party, trusts the IdP’s assertion instead of keeping its own password for that user. The trust is set up ahead of time through exchanged metadata and signing certificates.</p>
<p>Objective 5.3 asks about deployment models. An on-premises federation uses an IdP the organization runs itself, often tied to its own directory. A cloud model uses identity as a service (IDaaS) from a third party. A hybrid model keeps the authoritative directory on premises and synchronizes identities to a cloud IdP, which is how many companies connect an internal directory to software as a service apps. With a third-party IdP, due diligence on the provider matters, because its outage or breach affects every connected app.</p>
<p>The convenience of SSO and federation is also their weakness. One stolen credential opens every connected app, so MFA at the IdP is close to mandatory. Just-in-time (JIT) provisioning is a related idea in federation: the service provider creates a local account automatically the first time a federated user signs in, using attributes from the assertion.</p>

<h2>What is the difference between SAML, OAuth and OpenID Connect?</h2>
<p>Security Assertion Markup Language (SAML) and OpenID Connect (OIDC) handle authentication. Open Authorization (OAuth) handles authorization. That single sentence answers a large share of the exam questions on this topic.</p>
<table>
<thead><tr><th>Feature</th><th>SAML 2.0</th><th>OAuth 2.0</th><th>OpenID Connect</th></tr></thead>
<tbody>
<tr><td>Main purpose</td><td>Authentication and SSO</td><td>Delegated authorization</td><td>Authentication on top of OAuth 2.0</td></tr>
<tr><td>Data format</td><td>XML assertions</td><td>Access tokens, often JSON Web Tokens (JWT)</td><td>ID token as a JWT, plus OAuth tokens</td></tr>
<tr><td>Main parties</td><td>Principal, identity provider, service provider</td><td>Resource owner, client, authorization server, resource server</td><td>End user, OpenID provider, relying party</td></tr>
<tr><td>Typical use</td><td>Employees signing into enterprise web apps with corporate credentials</td><td>Letting an app read your calendar without giving it your password</td><td>“Sign in with” buttons on consumer websites and mobile apps</td></tr>
</tbody>
</table>
<p>SAML assertions come in three kinds: authentication statements, attribute statements and authorization decision statements. The IdP signs the assertion and the user’s browser carries it to the service provider.</p>
<p>OAuth 2.0 is defined in RFC 6749. A user (resource owner) approves a client app, and the authorization server issues an access token with a limited scope, such as read only access to photos. The token says what the client may do. It doesn’t reliably say who the user is, which is why using raw OAuth for login caused real security problems and why OIDC was created.</p>
<p>OIDC adds the ID token and a standard user info endpoint. On the exam, if the scenario is about granting a third-party app limited access to data, pick OAuth. If it’s about logging in, pick SAML or OIDC, with SAML more likely for enterprise web SSO.</p>

<h2>How does Kerberos work?</h2>
<p>Kerberos is a ticket-based authentication protocol that uses symmetric key cryptography and a trusted third party, the key distribution center (KDC), so passwords never cross the network. It runs on port 88 over both TCP and UDP and is the default authentication protocol in Microsoft Active Directory.</p>
<p>The KDC has two services: the authentication service (AS) and the ticket-granting service (TGS). The exchange works in these steps.</p>
<ol>
<li>The user logs in, and the client sends an authentication request to the AS naming the user. The password itself is not sent.</li>
<li>The AS looks up the user’s secret key, which is derived from their password. It returns a ticket-granting ticket (TGT) encrypted with the TGS’s own key, plus a session key encrypted with the user’s key. Only the real user can decrypt that session key.</li>
<li>When the user wants a service, such as a file server, the client sends the TGT and a time-stamped authenticator to the TGS.</li>
<li>The TGS validates the TGT and issues a service ticket encrypted with the file server’s secret key, along with a new session key for the client and server to share.</li>
<li>The client presents the service ticket and a fresh authenticator to the file server. The server decrypts the ticket with its own key, checks the timestamp, and grants access. Mutual authentication is optional and lets the client verify the server too.</li>
</ol>
<p>Timestamps stop replay attacks, which is why clocks must stay in sync. Active Directory allows 5 minutes of skew by default. If a server’s clock drifts beyond that, authentication fails for everyone using it.</p>
<p>Kerberos weaknesses show up on the exam regularly.</p>
<ul>
<li>The KDC is a single point of failure, so it needs redundancy.</li>
<li>The KDC holds every secret key, so compromising it exposes every account it serves.</li>
<li>It depends on accurate time across all systems.</li>
<li>Weak user passwords still allow offline guessing against captured tickets, and Kerberoasting targets service accounts with weak passwords.</li>
<li>Tickets cached on a client can be stolen and reused in pass-the-ticket attacks, and a stolen KDC account key allows forged “golden tickets.”</li>
</ul>

<h2>What is the difference between RADIUS and TACACS+?</h2>
<p>Remote Authentication Dial-In User Service (RADIUS) uses UDP and encrypts only the password, while Terminal Access Controller Access Control System Plus (TACACS+) uses TCP and encrypts the whole payload.</p>
<table>
<thead><tr><th>Feature</th><th>RADIUS</th><th>TACACS+</th></tr></thead>
<tbody>
<tr><td>Transport</td><td>UDP, ports 1812 (authentication) and 1813 (accounting)</td><td>TCP, port 49</td></tr>
<tr><td>Encryption</td><td>Password only</td><td>Entire packet body</td></tr>
<tr><td>AAA handling</td><td>Combines authentication and authorization</td><td>Separates authentication, authorization and accounting</td></tr>
<tr><td>Origin</td><td>Open standard, IETF RFC 2865</td><td>Developed by Cisco</td></tr>
<tr><td>Common use</td><td>Network access such as Wi-Fi with 802.1X and VPNs</td><td>Administrator access to routers and switches with per-command authorization</td></tr>
</tbody>
</table>
<p>You may see the older RADIUS ports 1645 and 1646 in some environments. Because TACACS+ separates the three A’s, an organization can authenticate admins one way and authorize each command they type on a switch, then log every command. That’s why it’s the usual answer for device administration. RADIUS is the usual answer for authenticating large numbers of users onto the network. Diameter is a newer AAA protocol designed as the successor to RADIUS, widely used in mobile carrier networks.</p>

<h2>What is session management and why does it matter?</h2>
<p>Session management controls what happens after a user authenticates: how the session is tracked, how long it lasts and how it ends. A web session usually rides on a session token stored in a cookie. If an attacker steals that token, they skip authentication entirely, so the token is worth as much as the password.</p>
<p>Good practice includes long random session identifiers, cookies marked Secure and HttpOnly, sending tokens only over TLS, issuing a new session ID after login to stop session fixation, idle timeouts, absolute session time limits and a logout that destroys the session on the server. For sensitive actions such as changing a payout bank account, many systems force reauthentication even inside an active session.</p>

<h2>How does the identity and access provisioning lifecycle work?</h2>
<p>The lifecycle has three main phases: provisioning access when someone joins, adjusting it when their role changes, and removing it when they leave. Reviews run across all three.</p>
<p>Onboarding should grant access based on an approved role, not by copying another employee’s account. Copying is how one new hire inherits ten years of someone else’s leftover permissions. Transfers are where things usually go wrong. The new access gets added, the old access never gets removed, and the person slowly collects rights from every job they’ve held. That’s privilege creep, and it violates least privilege. Offboarding should disable accounts at or before the time the person is told, especially for a hostile termination, and then remove or archive them under the retention policy.</p>
<p>Access reviews (also called recertification) catch what the process misses. A manager or data owner looks at each person’s access and confirms it’s still needed. Reviews should cover user accounts, system accounts and service accounts, and privileged accounts deserve a shorter review cycle than standard ones. Role definition and transition fit here too: roles need owners, should be reviewed as the business changes, and should be designed so a single role doesn’t combine duties that ought to be separated.</p>

<h2>How should privileged and service accounts be managed?</h2>
<p>Privileged access should be temporary, approved and logged. Admins should use a normal account for email and browsing and a separate privileged account for administration, so a phishing link doesn’t run with domain admin rights.</p>
<p>On Linux and Unix, sudo is the standard way to grant controlled privilege escalation. The /etc/sudoers file, edited with visudo, defines which users may run which commands as root or as another user. Granting specific commands is far better than giving everyone the root password, because sudo ties each action to an individual and records it in the system logs. Those logs only help if someone reviews them, ideally by forwarding them to a SIEM and alerting on unusual use.</p>
<p>Just-in-time (JIT) access takes this further. Instead of permanent admin rights, a user requests elevation for a task, gets it for a set window such as one hour, and loses it automatically.</p>
<p>Service accounts run applications and scheduled jobs rather than people. They’re a common weak point because they often have broad rights, passwords that never change and no clear owner. Assign each one an owner, give it only the rights the service needs, deny interactive logon, store its credentials in a vault or use managed service accounts that rotate passwords automatically, and include it in access reviews.</p>`,
    },
    {
      id: 'exam-tips',
      label: 'Exam Tips',
      html: `
<h2>What are the most common Domain 5 mistakes?</h2>
<ul>
<li>Calling two of the same factor type MFA. A password and a PIN, or two passwords, are still single factor.</li>
<li>Swapping Type I and Type II errors. Type I is false rejection, Type II is false acceptance, and Type II is the bigger security problem.</li>
<li>Picking the biometric with the higher CER. Lower CER means a more accurate system.</li>
<li>Treating OAuth as an authentication protocol. OAuth grants authorization. OIDC adds authentication on top of it.</li>
<li>Confusing role-based with rule-based access control. Roles follow job functions, rules apply equally to everyone.</li>
<li>Forgetting the KDC is a single point of failure, or that Kerberos breaks when clocks drift.</li>
<li>Assuming RADIUS encrypts everything. It encrypts only the password.</li>
<li>Fixing privilege creep with a one-time cleanup instead of a recurring access review process.</li>
</ul>

<h2>How does ISC2 frame identity and access questions?</h2>
<p>Many Domain 5 questions describe a business need and ask which model, protocol or control fits. Look for the clue word. “Labels” or “clearance” means MAC. “Owner decides” means DAC. “Job function” means RBAC. “Time of day, location and device” points to ABAC or risk-based control. “Third-party app needs access to user data” means OAuth. “Enterprise web SSO with XML” means SAML.</p>
<p>Lifecycle questions lean on management judgment. When a user changes jobs, the best answer removes old access as part of the transfer, not months later. Access for a fired employee goes away before or at the moment they’re told. If an auditor finds excess access, the best long-term answer is a regular review process owned by managers or data owners. Deleting the accounts the auditor found only fixes today’s list. For a question about what makes accountability possible, unique user IDs come before logging, because logs are useless if you can’t tie them to a person.</p>

<h2>Which Domain 5 facts need exact memorization?</h2>
<ul>
<li>The three factor types (know, have, are) plus somewhere you are and something you do</li>
<li>Type I error is FRR, Type II error is FAR, and lower CER is better</li>
<li>Kerberos uses port 88, the KDC contains the AS and TGS, and the TGT is encrypted with the TGS key</li>
<li>RADIUS uses UDP 1812 and 1813 and encrypts only the password</li>
<li>TACACS+ uses TCP 49, encrypts the full body and separates AAA</li>
<li>SAML uses XML, OAuth 2.0 is authorization, OIDC is authentication built on OAuth 2.0</li>
<li>The PDP decides, the PEP enforces</li>
<li>Bell-LaPadula under MAC is “no read up, no write down”</li>
</ul>`,
    },
    {
      id: 'practice',
      label: 'Practice Questions',
      html: `
<h2>Domain 5 practice questions</h2>
<p>Try each one before opening the answer. These are written for this course in the style of the exam.</p>

<div class="question">
<p><strong>1.</strong> A security team raises the sensitivity of the fingerprint readers on the data center doors so impostors are less likely to get in. What side effect should they expect?</p>
<ol type="A"><li>The crossover error rate drops to zero</li><li>More authorized employees will be rejected</li><li>The false acceptance rate will rise</li><li>Enrollment will take less time</li></ol>
<details><summary>Show answer</summary><p>B. Higher sensitivity lowers the false acceptance rate (Type II) but raises the false rejection rate (Type I), so more valid employees get turned away. Option C has it backward, since the change was made to reduce false acceptances.</p></details>
</div>

<div class="question">
<p><strong>2.</strong> You’re comparing four iris scanners. Scanner W has a CER of 4%, X has 2.5%, Y has 0.8% and Z has 3%. Which scanner is the most accurate?</p>
<ol type="A"><li>Scanner W</li><li>Scanner X</li><li>Scanner Y</li><li>Scanner Z</li></ol>
<details><summary>Show answer</summary><p>C. The lower the crossover error rate, the more accurate the system, so 0.8% wins. Picking W because the number is highest is the classic mistake, since CER measures errors, not quality.</p></details>
</div>

<div class="question">
<p><strong>3.</strong> A bank’s login page asks for a password and then for a six digit PIN the customer chose at enrollment. How should this be described?</p>
<ol type="A"><li>Two-factor authentication</li><li>Multi-factor authentication using Type 1 and Type 2 factors</li><li>Passwordless authentication</li><li>Single-factor authentication</li></ol>
<details><summary>Show answer</summary><p>D. Both the password and the PIN are something you know, so this is one factor type used twice. Option A is tempting because there are two steps, but MFA requires factors from different types.</p></details>
</div>

<div class="question">
<p><strong>4.</strong> An audit finds that many long-tenured employees have access to systems from jobs they held years ago. What is the BEST long-term control?</p>
<ol type="A"><li>Regular access reviews by managers, with old access removed as part of every transfer</li><li>Deleting the accounts the auditor flagged</li><li>Requiring MFA on all accounts</li><li>Moving every application to single sign-on</li></ol>
<details><summary>Show answer</summary><p>A. Privilege creep comes from a broken transfer process, and recurring reviews plus deprovisioning on transfer fix the cause. Option B cleans up this finding but does nothing to stop the problem from coming back.</p></details>
</div>

<div class="question">
<p><strong>5.</strong> HR tells you a system administrator will be terminated for cause at 2 p.m. today. What should happen FIRST?</p>
<ol type="A"><li>Schedule an exit interview for tomorrow</li><li>Disable the administrator’s accounts and credentials at or just before the time of notification</li><li>Review the administrator’s last 90 days of logs</li><li>Change the shared root password next week</li></ol>
<details><summary>Show answer</summary><p>B. Access must be removed no later than the moment the person learns of the termination, especially for a privileged and possibly hostile user. Option C is a sensible follow-up, but it doesn’t stop damage from happening this afternoon.</p></details>
</div>

<div class="question">
<p><strong>6.</strong> After a domain controller is restored from an old virtual machine snapshot, users across the office can’t authenticate to file servers, though their passwords are correct. What is the MOST likely cause?</p>
<ol type="A"><li>The restored server’s clock is out of sync beyond the allowed Kerberos skew</li><li>Port 49 is blocked on the firewall</li><li>The SAML signing certificate expired</li><li>The users’ accounts were locked by a brute-force attack</li></ol>
<details><summary>Show answer</summary><p>A. Kerberos relies on timestamps, and Active Directory allows only 5 minutes of clock skew by default, so a server with the wrong time breaks ticket validation. Option B is wrong because port 49 is TACACS+, while Kerberos uses port 88.</p></details>
</div>

<div class="question">
<p><strong>7.</strong> A photo printing website wants permission to read a customer’s pictures stored with a cloud photo service, without ever learning the customer’s password. Which technology fits BEST?</p>
<ol type="A"><li>SAML 2.0</li><li>Kerberos</li><li>OAuth 2.0</li><li>RADIUS</li></ol>
<details><summary>Show answer</summary><p>C. OAuth 2.0 issues a scoped access token so a client app can reach a user’s data on their behalf. SAML is the tempting choice, but it’s built to authenticate a user to a service provider, not to delegate access between apps.</p></details>
</div>

<div class="question">
<p><strong>8.</strong> A company wants employees to sign into a cloud HR application with their corporate directory credentials. The vendor supports signed XML assertions passed through the browser. Which standard is being described?</p>
<ol type="A"><li>OAuth 2.0</li><li>TACACS+</li><li>Kerberos</li><li>SAML 2.0</li></ol>
<details><summary>Show answer</summary><p>D. SAML uses XML assertions signed by an identity provider and carried by the browser to the service provider. OAuth 2.0 is wrong because it handles authorization with tokens and doesn’t use XML assertions.</p></details>
</div>

<div class="question">
<p><strong>9.</strong> A network team needs to control which commands each engineer may run on core routers, log every command, and encrypt the full exchange with the AAA server. Which protocol should they choose?</p>
<ol type="A"><li>TACACS+</li><li>RADIUS</li><li>LDAP</li><li>Diameter</li></ol>
<details><summary>Show answer</summary><p>A. TACACS+ separates authentication, authorization and accounting, supports per-command authorization and encrypts the whole payload over TCP 49. RADIUS is the tempting wrong answer, but it combines authentication and authorization and encrypts only the password.</p></details>
</div>

<div class="question">
<p><strong>10.</strong> In a government system, every document carries a classification label and every user has a clearance. Users can’t change labels or share files at their own discretion. Which model is in use?</p>
<ol type="A"><li>Discretionary access control</li><li>Mandatory access control</li><li>Role-based access control</li><li>Rule-based access control</li></ol>
<details><summary>Show answer</summary><p>B. Labels, clearances and system enforcement are the signature of MAC. DAC is wrong because in DAC the owner decides who gets access, which is exactly what this system forbids.</p></details>
</div>

<div class="question">
<p><strong>11.</strong> A policy allows contractors to read engineering drawings only from company-managed laptops, only during business hours, and only from inside the country. Which model supports this BEST?</p>
<ol type="A"><li>Discretionary access control</li><li>Mandatory access control</li><li>Attribute-based access control</li><li>Role-based access control</li></ol>
<details><summary>Show answer</summary><p>C. ABAC evaluates attributes of the subject, the object, the action and the environment, such as device, time and location. RBAC is tempting because “contractor” sounds like a role, but RBAC alone can’t express the device, time and location conditions.</p></details>
</div>

<div class="question">
<p><strong>12.</strong> In a zero trust design, which component evaluates the access request against policy and returns permit or deny?</p>
<ol type="A"><li>Policy enforcement point</li><li>Policy information point</li><li>Policy administration point</li><li>Policy decision point</li></ol>
<details><summary>Show answer</summary><p>D. The PDP makes the decision. The PEP is the tempting wrong answer because it’s the part users run into, but it only enforces what the PDP decides.</p></details>
</div>

<div class="question">
<p><strong>13.</strong> A review finds a service account with domain admin rights, interactive logon allowed and a password unchanged for five years. Nobody knows who owns it. What should you do FIRST?</p>
<ol type="A"><li>Identify an owner and document what the account needs before reducing its rights</li><li>Delete the account immediately</li><li>Reset the password and email it to the application team</li><li>Add MFA to the account</li></ol>
<details><summary>Show answer</summary><p>A. You need to know what depends on the account and who is accountable before you change it, or you risk breaking a production service. Option B feels decisive, but deleting an unknown service account can take down a critical system, and the follow-up steps (least privilege, no interactive logon, vaulted and rotated credentials) all need an owner anyway.</p></details>
</div>

<div class="question">
<p><strong>14.</strong> Several Linux administrators currently share the root password. What is the BEST improvement?</p>
<ol type="A"><li>Change the root password every 30 days</li><li>Write the root password in a sealed envelope in a safe</li><li>Give each admin an individual account and grant needed commands through sudo, with logs reviewed</li><li>Disable logging to reduce noise</li></ol>
<details><summary>Show answer</summary><p>C. Individual accounts plus sudo restore accountability, because each privileged command is tied to a person and logged. Option A changes the secret more often but it’s still shared, so you still can’t tell who did what.</p></details>
</div>

<div class="question">
<p><strong>15.</strong> Two companies form a joint venture. Staff at each company need to use a handful of the other’s web apps without being issued new usernames and passwords. What is the BEST approach?</p>
<ol type="A"><li>Create local accounts for every partner user in each app</li><li>Share a single partner login for each application</li><li>Deploy a password vault for partner users</li><li>Establish federated identity so each company’s identity provider vouches for its own users</li></ol>
<details><summary>Show answer</summary><p>D. Federation lets each organization keep authenticating its own users while the partner’s apps trust the assertions. Option A works technically, but it creates a second set of credentials to manage and deprovision, which is the exact problem federation solves.</p></details>
</div>`,
    },
    {
      id: 'cheat-sheet',
      label: 'Cheat Sheet',
      html: `
<h2>Domain 5 cheat sheet</h2>
<table>
<tbody>
<tr><th>Exam weight</th><td>13%</td></tr>
<tr><th>Identity steps</th><td>Identification, authentication, authorization, accounting</td></tr>
<tr><th>Factor types</th><td>Know (Type 1), have (Type 2), are (Type 3), plus somewhere you are and something you do</td></tr>
<tr><th>MFA rule</th><td>Factors must come from different types. Two passwords are not MFA.</td></tr>
<tr><th>Type I error</th><td>False rejection rate (FRR)</td></tr>
<tr><th>Type II error</th><td>False acceptance rate (FAR), the bigger security risk</td></tr>
<tr><th>CER</th><td>Where FRR equals FAR. Lower is better.</td></tr>
<tr><th>DAC vs MAC</th><td>Owner decides vs system enforces labels and clearances</td></tr>
<tr><th>RBAC vs rule-based</th><td>Job role vs global rules for everyone</td></tr>
<tr><th>ABAC</th><td>Subject, object, action and environment attributes, often XACML</td></tr>
<tr><th>PDP vs PEP</th><td>Decides vs enforces</td></tr>
<tr><th>SAML</th><td>XML assertions, authentication and SSO, IdP and SP</td></tr>
<tr><th>OAuth 2.0 vs OIDC</th><td>Authorization with access tokens vs authentication with an ID token (JWT)</td></tr>
<tr><th>Kerberos</th><td>Port 88, KDC with AS and TGS, TGT then service ticket, needs time sync</td></tr>
<tr><th>RADIUS</th><td>UDP 1812 and 1813, encrypts password only, combines authentication and authorization</td></tr>
<tr><th>TACACS+</th><td>TCP 49, encrypts full body, separates AAA, per-command authorization</td></tr>
<tr><th>Privilege creep</th><td>Access piling up over transfers. Fix with access reviews and deprovisioning on transfer.</td></tr>
<tr><th>Termination</th><td>Disable access at or before notification</td></tr>
</tbody>
</table>`,
    },
  ],

  faq: [
    { q: 'What percentage of the CISSP exam is Domain 5?', a: 'Domain 5, Identity and Access Management, is 13% of the CISSP exam under the ISC2 outline effective April 2024. That ties it with Domains 3, 4 and 7.' },
    { q: 'Is a password and a security question considered MFA?', a: 'No. Both are something you know, so it’s still single-factor authentication. Real MFA combines different factor types, such as a password plus a hardware key or a fingerprint.' },
    { q: 'What is the difference between a Type I and Type II biometric error?', a: 'A Type I error is a false rejection, where a valid user is turned away. A Type II error is a false acceptance, where an impostor gets in, and it’s the more serious one for security.' },
    { q: 'Is OAuth used for authentication or authorization?', a: 'OAuth 2.0 is an authorization framework that lets an app access resources on a user’s behalf. OpenID Connect adds an authentication layer on top of OAuth 2.0, and SAML is the other common authentication standard.' },
    { q: 'What port does Kerberos use?', a: 'Kerberos uses port 88 over both TCP and UDP. It also depends on synchronized clocks, and Active Directory allows 5 minutes of skew by default.' },
  ],
};
