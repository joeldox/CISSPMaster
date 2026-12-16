// CISSP Domain 3 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 3,
  metaTitle: 'CISSP Domain 3: Security Architecture and Engineering',
  description: 'Free CISSP master class lesson on Domain 3, Security Architecture and Engineering: security models, cryptography, PKI, fire classes and practice questions.',
  h1: 'CISSP Domain 3: Security Architecture and Engineering',
  intro: `<p class="lead">Domain 3 is Security Architecture and Engineering, worth 13% of your CISSP score under the ISC2 exam outline in effect for 2026. It covers secure design principles, formal security models, Common Criteria, hardware security, system vulnerabilities from the cloud to industrial controls, cryptography, physical and facility security, and the system lifecycle.</p>
<p>This is the widest domain on the exam. One question asks about Bell-LaPadula, the next about which key verifies a signature, the next about sprinklers in a server room. Few of these topics are hard on their own, but there are a lot of them, and the cryptography sections punish fuzzy memory. If you can say exactly which key does what and which model protects which goal, you’ll pick up points that other candidates give away.</p>`,

  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      html: `
<h2>What does CISSP Domain 3 cover?</h2>
<p>The ISC2 outline splits Domain 3 into 10 objectives. Here’s each one in plain language.</p>
<table>
<thead><tr><th>Objective</th><th>What it means for the exam</th></tr></thead>
<tbody>
<tr><td>3.1 Secure design principles</td><td>Threat modeling, least privilege, defense in depth, secure defaults, fail securely, segregation of duties, keep it simple and small, zero trust, privacy by design, shared responsibility and secure access service edge (SASE)</td></tr>
<tr><td>3.2 Security models</td><td>Bell-LaPadula, Biba, the star properties, Clark-Wilson, Brewer-Nash and the abstract models behind them</td></tr>
<tr><td>3.3 Controls from system requirements</td><td>Choosing and evaluating controls, including Common Criteria and evaluation assurance levels</td></tr>
<tr><td>3.4 Security capabilities of systems</td><td>Memory protection, the Trusted Platform Module (TPM) and encryption and decryption. Hardware security modules (HSM) are added in the 2027 outline.</td></tr>
<tr><td>3.5 Vulnerabilities of architectures</td><td>Weak points in clients, servers, databases, crypto systems, industrial control systems, cloud, IoT, containers, serverless, embedded, edge and virtualized systems</td></tr>
<tr><td>3.6 Cryptographic solutions</td><td>Symmetric, asymmetric, elliptic curve and quantum methods, PKI, key management, digital signatures, certificates and hashing</td></tr>
<tr><td>3.7 Cryptanalytic attacks</td><td>Brute force, known and chosen plaintext or ciphertext, side-channel, fault injection, timing, man in the middle, pass the hash, Kerberos attacks and ransomware</td></tr>
<tr><td>3.8 Site and facility design</td><td>Applying security principles to buildings, including crime prevention through environmental design (CPTED)</td></tr>
<tr><td>3.9 Site and facility controls</td><td>Wiring closets, server rooms, media and evidence storage, restricted areas, HVAC, power and fire protection</td></tr>
<tr><td>3.10 Information system lifecycle</td><td>Stakeholder needs through requirements, design, development, integration, verification, transition, operations and retirement</td></tr>
</tbody>
</table>

<h2>How hard is Domain 3?</h2>
<p>It’s the domain with the most memorization and the most technical vocabulary. Engineers often feel at home with the cryptography and virtualization material and then get caught by the security models, which feel academic until you see how often ISC2 asks about them. Managers usually find the facility and lifecycle sections easy and the crypto hard. In return, the questions are more direct than in Domain 1. If you know the fact, the right answer is usually clear.</p>

<h2>How should you study this domain?</h2>
<ol>
<li>Learn the security model table until you can state each rule from memory.</li>
<li>Drill the symmetric and asymmetric key rules, especially which key signs, verifies, encrypts and decrypts.</li>
<li>Memorize the exact numbers: AES block and key sizes, hash output lengths, fire classes and the key count formula.</li>
<li>Read the facility section once with a floor plan of your own office in mind. It sticks better that way.</li>
<li>Work the practice questions and read every explanation.</li>
</ol>`,
    },
    {
      id: 'concepts',
      label: 'Key Concepts',
      html: `
<h2>What secure design principles does the CISSP expect you to know?</h2>
<p>ISC2 expects you to recognize about a dozen principles and pick the one that fits a scenario. Threat modeling comes first because it tells you what you’re designing against. Methods such as STRIDE and PASTA belong here as much as in Domain 1.</p>
<ul>
<li>Least privilege gives each user and process only the access it needs for its job, for only as long as it needs it.</li>
<li>Defense in depth layers different controls so one failure doesn’t expose the asset. A firewall, host hardening and encryption together is the classic example.</li>
<li>Secure defaults means a system ships locked down. Default passwords and open services are the opposite.</li>
<li>Fail securely means a failure leaves the system in a safe state. A firewall that blocks all traffic when it crashes fails closed, which protects confidentiality. A fire exit door that unlocks during a power loss fails safe, which protects people. Life safety always wins that tradeoff.</li>
<li>Segregation of duties splits a sensitive task so no single person can complete it alone.</li>
<li>Keep it simple and small reduces the attack surface. Less code and fewer features mean fewer bugs.</li>
<li>Zero trust removes implicit trust based on network location and checks every request. NIST SP 800-207 describes it with a policy decision point (PDP) and a policy enforcement point (PEP). The older phrase “trust but verify” still appears on the outline.</li>
<li>Privacy by design builds privacy into the system from the start, with privacy as the default setting rather than an option users have to find.</li>
<li>Shared responsibility splits security duties between a cloud provider and its customer.</li>
<li>Secure access service edge (SASE) combines networking such as SD-WAN with cloud-delivered security like a secure web gateway, cloud access security broker (CASB), zero trust network access (ZTNA) and firewall as a service.</li>
</ul>

<h2>How do Bell-LaPadula, Biba and the other security models work?</h2>
<p>Security models are formal rule sets that describe how a system should control access. Bell-LaPadula protects confidentiality and Biba protects integrity, and most exam questions come down to knowing which is which and what each rule blocks. ISC2 doesn’t define the outline’s “Star Model,” but it most likely refers to the star (*) properties in these models.</p>
<table>
<thead><tr><th>Model</th><th>Goal</th><th>Key rules</th></tr></thead>
<tbody>
<tr><td>Bell-LaPadula</td><td>Confidentiality</td><td>Simple security property: no read up. Star (*) property: no write down. Strong star property: read and write only at your own level. Discretionary security property: an access matrix also applies.</td></tr>
<tr><td>Biba</td><td>Integrity</td><td>Simple integrity property: no read down. Star (*) integrity property: no write up. Invocation property: a subject can’t invoke a subject at a higher integrity level.</td></tr>
<tr><td>Clark-Wilson</td><td>Integrity</td><td>Users reach constrained data items (CDIs) only through transformation procedures (TPs), forming an access triple of subject, program and object. Integrity verification procedures (IVPs) check the data. Enforces well-formed transactions and separation of duties.</td></tr>
<tr><td>Brewer-Nash (Chinese Wall)</td><td>Conflict of interest</td><td>Access changes based on what a user has already accessed. Once you see one client’s data, competitors’ data in the same conflict class is blocked.</td></tr>
<tr><td>Take-Grant</td><td>Rights transfer</td><td>A directed graph with four rules: take, grant, create and remove.</td></tr>
<tr><td>Graham-Denning</td><td>Secure creation and deletion</td><td>Eight protection rules for creating and deleting subjects and objects and granting, transferring and deleting rights.</td></tr>
</tbody>
</table>
<p>A few abstract ideas sit under these models. A state machine model says a system that starts secure and only moves through secure transitions stays secure. An information flow model controls how data moves between security levels, and it’s where covert channels come up. A noninterference model says actions at a higher level must not affect what lower-level users can see.</p>
<p>A memory trick for the arrows: in Bell-LaPadula, secrets can’t leak down, so you can’t write down. In Biba, dirty data can’t flow up, so you can’t write up and you shouldn’t read down. Expect ISC2 to describe the rule in words and ask for its name.</p>
<p>These models also rely on the trusted computing base (TCB), the hardware, firmware and software that enforce security. The reference monitor is the concept that mediates every access, and the security kernel is its implementation. It must be tamperproof, always invoked and small enough to verify.</p>

<h2>What is Common Criteria and what do the EAL levels mean?</h2>
<p>Common Criteria (ISO/IEC 15408) is the international framework for evaluating the security of IT products. A buyer or government group writes a Protection Profile (PP) describing the security needs for a type of product. The vendor writes a Security Target (ST) describing what its product claims to do. The product under test is the Target of Evaluation (TOE).</p>
<table>
<thead><tr><th>Level</th><th>Name</th></tr></thead>
<tbody>
<tr><td>EAL1</td><td>Functionally tested</td></tr>
<tr><td>EAL2</td><td>Structurally tested</td></tr>
<tr><td>EAL3</td><td>Methodically tested and checked</td></tr>
<tr><td>EAL4</td><td>Methodically designed, tested and reviewed</td></tr>
<tr><td>EAL5</td><td>Semiformally designed and tested</td></tr>
<tr><td>EAL6</td><td>Semiformally verified design and tested</td></tr>
<tr><td>EAL7</td><td>Formally verified design and tested</td></tr>
</tbody>
</table>
<p>A higher EAL means more assurance that the evaluation was thorough. It says nothing about how many security features the product has, and questions test exactly that confusion. When you select controls for a system, start from its security requirements, then look at certification and accreditation evidence such as these ratings.</p>

<h2>How do memory protection, TPMs and HSMs protect a system?</h2>
<p>Hardware gives the operating system tools to enforce security that software alone can’t. Memory protection keeps one process from reading or changing another’s memory. Processors use protection rings, with ring 0 for the kernel and ring 3 for user applications. Address space layout randomization (ASLR) moves memory locations around to frustrate exploits, and data execution prevention (DEP) marks memory regions as non-executable.</p>
<p>A Trusted Platform Module (TPM) is a chip on the motherboard defined by the Trusted Computing Group, with TPM 2.0 as the current version. It stores keys, records boot measurements in platform configuration registers (PCRs) for measured boot, and can seal a key so it’s released only when the system is in a known good state. BitLocker uses a TPM this way.</p>
<p>A hardware security module (HSM) is a dedicated, tamper-resistant device for generating, storing and using keys at high volume. Banks, certificate authorities and payment processors use them. They’re validated under FIPS 140-3. Older FIPS 140-2 certificates moved to NIST’s historical list in September 2026, so new purchases should carry a 140-3 validation. The simple way to separate them is that a TPM protects one device, and an HSM protects keys for an enterprise or a service. Self-encrypting drives and processor instruction sets such as AES-NI round out the built-in encryption features.</p>

<h2>What vulnerabilities come with clients, servers and databases?</h2>
<p>Each layer has its own classic weaknesses. Clients are exposed to malicious downloads, unpatched browsers and mobile code such as old ActiveX controls and Java applets. Servers face data flow control problems, unpatched services and weak configuration. Database questions focus on two problems that are easy to mix up.</p>
<ul>
<li>Aggregation is combining many pieces of low-sensitivity data into something more sensitive. Troop shipment records that are harmless one at a time can reveal a deployment plan together.</li>
<li>Inference is deducing sensitive information from data you’re allowed to see. Comparing a department’s salary total before and after one person joins reveals that person’s salary.</li>
</ul>
<p>Countermeasures include polyinstantiation (different versions of a record at different classification levels), cell suppression, adding noise or perturbation to results, and database views that limit what each user sees. Also know the ACID properties of transactions: atomicity, consistency, isolation and durability.</p>
<p>Cryptographic systems fail more often through implementation than through math. Weak random number generators, hardcoded keys and deprecated algorithms such as DES, RC4 and MD5 are the usual culprits.</p>

<h2>How do you secure industrial control systems, IoT and embedded devices?</h2>
<p>Operational technology (OT) puts availability and safety first, which is the reverse of the confidentiality focus in most IT. Industrial control systems (ICS) include supervisory control and data acquisition (SCADA) systems that span wide areas, distributed control systems (DCS) inside a plant, and programmable logic controllers (PLC) that run individual machines. Many run old protocols such as Modbus with no authentication, and you can’t patch them on a Tuesday because a reboot can halt production. Segmentation, often based on the Purdue model, and the ISA/IEC 62443 standards are the main defenses. Patches get tested in a lab first.</p>
<p>Internet of Things (IoT) and embedded systems share similar problems: default credentials, no update path and long service lives. Put them on their own network segment and change default passwords before deployment. Edge computing pushes processing close to where data is created, which spreads more devices into places with weak physical security. High-performance computing (HPC) clusters trade some security for speed and often run shared, multi-user workloads, so isolation between jobs and protection of the scheduler matter. Distributed systems add the risk that a compromise of one node or of the communication between them affects the whole system.</p>

<h2>How do cloud, virtualization, containers and serverless change security?</h2>
<p>The more the provider manages, the less the customer secures, but the customer always keeps responsibility for its data and for who can access it. NIST SP 800-145 defines the three service models.</p>
<table>
<thead><tr><th>Model</th><th>Provider manages</th><th>Customer manages</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Infrastructure as a service (IaaS)</td><td>Physical hardware, network, hypervisor</td><td>Operating system, middleware, applications, data, access</td><td>Rented virtual machines</td></tr>
<tr><td>Platform as a service (PaaS)</td><td>Everything up through the runtime</td><td>Applications, data, access</td><td>A managed application platform or database</td></tr>
<tr><td>Software as a service (SaaS)</td><td>Everything except customer data and user settings</td><td>Data, user accounts, access configuration</td><td>Hosted email or CRM</td></tr>
</tbody>
</table>
<p>A Type 1 hypervisor runs directly on hardware (bare metal) and a Type 2 hypervisor runs on top of a host operating system. Type 1 is the more secure choice for servers. The big virtualization risks are VM escape, where code breaks out of a guest into the hypervisor, and VM sprawl, where forgotten unpatched machines pile up.</p>
<p>Containers share the host kernel, so they’re lighter than virtual machines but isolate less. A kernel exploit in one container can reach the host. Scan images, run containers without root privileges and keep orchestrator access tight. Microservices split an application into small services that talk over APIs, which means API authentication and service-to-service encryption become your perimeter. Serverless functions remove server management entirely, but each function needs least privilege permissions, and event inputs need validation like any other user input.</p>

<h2>What is the difference between symmetric and asymmetric encryption?</h2>
<p>Symmetric encryption uses one shared secret key to encrypt and decrypt, while asymmetric encryption uses a mathematically related key pair, one public and one private. Symmetric is fast and good for bulk data. Asymmetric solves key distribution and enables digital signatures but is far slower.</p>
<table>
<thead><tr><th>Feature</th><th>Symmetric</th><th>Asymmetric</th></tr></thead>
<tbody>
<tr><td>Keys</td><td>One shared secret key</td><td>Public and private key pair</td></tr>
<tr><td>Speed</td><td>Fast</td><td>Slow, often 1,000 times or more slower</td></tr>
<tr><td>Key distribution</td><td>Hard, needs a secure out-of-band channel</td><td>Easy, public keys can be shared openly</td></tr>
<tr><td>Scalability</td><td>Poor, n(n − 1)/2 keys</td><td>Good, 2n keys</td></tr>
<tr><td>Services</td><td>Confidentiality</td><td>Confidentiality, authentication, nonrepudiation, key exchange</td></tr>
<tr><td>Examples</td><td>AES, DES, 3DES, ChaCha20, Twofish, RC4</td><td>RSA, Diffie-Hellman, ECC, ElGamal, DSA</td></tr>
</tbody>
</table>
<p>Know these details exactly. AES (Rijndael) uses a 128-bit block with 128, 192 or 256-bit keys and 10, 12 or 14 rounds. DES uses a 64-bit block and a 56-bit effective key over 16 rounds. 3DES runs DES three times and gives about 112 bits of effective strength because of the meet-in-the-middle attack, and NIST disallowed it for encryption after 2023, allowing only decryption of legacy data. RSA’s security rests on the difficulty of factoring the product of two large primes, with 2048 bits as a common minimum key size.</p>
<p>Diffie-Hellman is a key agreement protocol. It lets two parties create a shared secret over an open network, but it doesn’t encrypt data and doesn’t authenticate anyone, so unauthenticated Diffie-Hellman is open to man in the middle attacks. Elliptic curve cryptography (ECC) gets the same strength from much smaller keys. A 256-bit ECC key is roughly as strong as a 3072-bit RSA key, which is why phones and smart cards like it.</p>
<p>Worked example of the key count formula: a team of 10 people who all need to talk privately with symmetric keys needs 10 × 9 ÷ 2 = 45 keys. Grow that to 100 people and it becomes 100 × 99 ÷ 2 = 4,950 keys. With asymmetric encryption, those same 100 people need only 200 keys, one pair each. That jump is why real systems use a hybrid. TLS uses asymmetric methods to agree on a session key and then switches to a symmetric cipher such as AES for the data.</p>
<p>Block cipher modes come up too. Electronic Codebook (ECB) encrypts identical blocks to identical ciphertext and leaks patterns, so avoid it. Cipher Block Chaining (CBC) chains each block to the one before. Counter (CTR) mode turns a block cipher into a stream. Galois/Counter Mode (GCM) adds authentication to encryption.</p>

<h2>How do hashing, digital signatures and certificates provide integrity and nonrepudiation?</h2>
<p>A hash function turns any input into a fixed-length digest, and any change to the input changes the digest, which proves integrity. Hashes are one-way and use no key. MD5 produces 128 bits and SHA-1 produces 160 bits, and both are broken for collision resistance. The SHA-2 family includes SHA-224, SHA-256, SHA-384 and SHA-512. SHA-3 is a separate design based on Keccak. A hash-based message authentication code (HMAC) mixes a secret key into the hash, which proves integrity and origin between two parties who share the key, but it can’t give nonrepudiation because both hold the same key.</p>
<p>A digital signature does give nonrepudiation. The sender hashes the message and encrypts the hash with the sender’s private key. The receiver decrypts it with the sender’s public key and compares hashes. For confidentiality you do the opposite and encrypt with the recipient’s public key so only the recipient’s private key can open it. Get these four combinations straight and a whole category of questions becomes free points.</p>
<p>Public key infrastructure (PKI) ties public keys to identities with X.509 certificates. A certificate authority (CA) signs certificates, often through intermediate CAs below an offline root. A registration authority (RA) verifies identity before the CA issues. Revoked certificates are listed on a certificate revocation list (CRL) or checked in real time with the Online Certificate Status Protocol (OCSP). OCSP stapling lets the server attach a fresh signed status so clients don’t have to ask the CA.</p>

<h2>How should cryptographic keys be managed?</h2>
<p>Keys follow a lifecycle of generation, distribution, storage, use, rotation, archival and destruction, and NIST SP 800-57 is the main guidance. Generate keys with a strong random source, store them away from the data they protect, rotate them on a schedule and destroy them so they can’t be recovered. Split knowledge means no single person knows the whole key. Dual control means two people must act together to use it. Key escrow places a copy with a trusted third party, and key recovery lets authorized staff restore a lost key. Algorithm selection is part of the lifecycle too. Algorithms age, so plan to replace them, a quality called crypto agility.</p>
<p>Quantum computing is the reason crypto agility now matters. Shor’s algorithm on a large enough quantum computer would break RSA, Diffie-Hellman and ECC. Grover’s algorithm roughly halves the effective strength of symmetric keys, which is why AES-256 is considered safe. NIST published its first post-quantum standards in 2024: FIPS 203 (ML-KEM) for key establishment, and FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) for signatures. Quantum key distribution (QKD) is a different idea that uses physics to detect eavesdropping on key exchange.</p>

<h2>Which cryptanalytic attacks are on the CISSP exam?</h2>
<p>Most attack names describe what the attacker has to work with. Read the scenario for that detail and the name usually follows.</p>
<table>
<thead><tr><th>Attack</th><th>What the attacker does</th></tr></thead>
<tbody>
<tr><td>Brute force</td><td>Tries every possible key. Longer keys are the defense.</td></tr>
<tr><td>Ciphertext only</td><td>Has only ciphertext and tries to recover plaintext or the key. The hardest case for the attacker.</td></tr>
<tr><td>Known plaintext</td><td>Has matching plaintext and ciphertext pairs</td></tr>
<tr><td>Chosen plaintext</td><td>Can encrypt plaintext of their choice and study the output</td></tr>
<tr><td>Chosen ciphertext</td><td>Can have ciphertext of their choice decrypted</td></tr>
<tr><td>Frequency analysis</td><td>Counts letter patterns to break substitution ciphers. E is the most common letter in English.</td></tr>
<tr><td>Side-channel</td><td>Measures power use, electromagnetic emissions, sound or timing rather than attacking the math</td></tr>
<tr><td>Timing</td><td>A side-channel attack that infers secrets from how long operations take</td></tr>
<tr><td>Fault injection</td><td>Causes errors with voltage glitches, heat or lasers to make the device leak key material</td></tr>
<tr><td>Implementation</td><td>Exploits flaws in how the algorithm is coded or deployed</td></tr>
<tr><td>Birthday</td><td>Finds hash collisions in about 2<sup>n/2</sup> tries for an n-bit hash</td></tr>
<tr><td>Man in the middle</td><td>Sits between two parties and relays or alters their traffic</td></tr>
</tbody>
</table>
<p>Pass the hash steals a password hash, usually an NTLM hash in Windows, and reuses it to authenticate without ever cracking it. Kerberos exploitation includes Kerberoasting (requesting service tickets and cracking the service account password offline), golden tickets (forging ticket-granting tickets with the KRBTGT account hash) and silver tickets (forging service tickets with a service account hash). Ransomware is on the list because it turns cryptography against you, encrypting your data and demanding payment for the key. Tested offline backups are the defense ISC2 wants to see.</p>

<h2>What is CPTED and how does it shape facility design?</h2>
<p>Crime prevention through environmental design (CPTED) uses the layout of a site to discourage crime before guards or locks get involved. It has three main strategies. Natural surveillance places windows, lighting and open sight lines so people can see what happens. Natural access control guides people toward controlled entrances with walkways, landscaping and barriers. Territorial reinforcement uses fences, signs and design to make it clear who owns a space. Maintenance is often listed as a fourth, since a cared-for site signals that someone is watching.</p>
<p>Site selection comes before any of that. Look at crime rates, flood risk, distance from emergency services and neighbors. Data centers should sit in the interior of a building, away from exterior walls, top floors and basements. Fence height matters too. Three to four feet deters casual trespassers, six to seven feet is hard to climb, and eight feet with barbed wire deters determined intruders.</p>

<h2>How do you protect server rooms, wiring closets and storage areas?</h2>
<p>Sensitive areas need layered access control, logging and the right environment. Server rooms and data centers should have a single controlled entry, no windows, badge or biometric access with logging, and mantraps where the risk justifies them. Wiring closets often get forgotten, but anyone with access can tap or disrupt the network, so lock them and don’t share them with janitorial storage. Media storage needs inventory control and environmental protection. Evidence storage needs strict access logs to preserve chain of custody. Restricted work areas, such as a sensitive compartmented information facility (SCIF), add stronger entry controls and sometimes shielding against emanations.</p>
<p>For HVAC, ASHRAE recommends a server inlet temperature of about 64.4 to 80.6°F (18 to 27°C). Humidity that’s too low causes static discharge, and humidity that’s too high causes condensation and corrosion. Data centers use positive air pressure so smoke and dust get pushed out, not in. Use water detection sensors under raised floors.</p>
<table>
<thead><tr><th>Power problem</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Fault</td><td>Momentary loss of power</td></tr>
<tr><td>Blackout</td><td>Prolonged loss of power</td></tr>
<tr><td>Sag (dip)</td><td>Momentary low voltage</td></tr>
<tr><td>Brownout</td><td>Prolonged low voltage</td></tr>
<tr><td>Spike</td><td>Momentary high voltage</td></tr>
<tr><td>Surge</td><td>Prolonged high voltage</td></tr>
<tr><td>Inrush</td><td>Initial surge when equipment powers on</td></tr>
</tbody>
</table>
<p>A UPS covers short outages and conditions power. A generator covers long ones. The memory trick is that momentary problems have short, sharp names and prolonged ones sound bigger.</p>

<h2>Which fire suppression agent matches each fire class?</h2>
<p>Fire needs heat, fuel and oxygen, plus the chemical chain reaction that makes it a tetrahedron. Each suppression agent removes one of those. Water removes heat and CO2 removes oxygen. Halon and chemical agents like it interrupt the chain reaction, while inert gas replacements such as Inergen and argon work by lowering the oxygen level. The US classes are below.</p>
<table>
<thead><tr><th>Class</th><th>Fuel</th><th>Suppression choices</th></tr></thead>
<tbody>
<tr><td>A</td><td>Ordinary combustibles such as wood, paper, cloth</td><td>Water, foam, soda acid</td></tr>
<tr><td>B</td><td>Flammable liquids and gases</td><td>CO2, foam, dry chemical, clean agents</td></tr>
<tr><td>C</td><td>Energized electrical equipment</td><td>CO2, clean agents such as FM-200, dry chemical. Never water.</td></tr>
<tr><td>D</td><td>Combustible metals such as magnesium and sodium</td><td>Dry powder</td></tr>
<tr><td>K</td><td>Cooking oils and fats</td><td>Wet chemical</td></tr>
</tbody>
</table>
<p>Halon production stopped under the Montreal Protocol because it damages the ozone layer. Replacements include FM-200 (HFC-227ea), Inergen, argon and FE-13. CO2 is effective but can kill people in an enclosed room, so it belongs in unoccupied spaces or needs an evacuation alarm first.</p>
<p>Sprinkler systems come in four types. Wet pipe holds water in the pipes at all times and is the cheapest and most common. Dry pipe holds pressurized air and suits freezing areas. Preaction needs a detector to fill the pipes before heads open, which gives a chance to stop a false alarm, and it’s the usual best answer for data centers. Deluge opens every head at once for high-hazard areas. Detectors include ionization and photoelectric smoke detectors, fixed temperature and rate of rise heat detectors, and flame detectors that sense infrared or ultraviolet light.</p>

<h2>What are the stages of the information system lifecycle?</h2>
<p>The outline follows the systems engineering lifecycle described in ISO/IEC/IEEE 15288 and NIST SP 800-160. Security has a job in every stage.</p>
<ol>
<li>Stakeholder needs and requirements: capture what the business and users need, including security and privacy needs.</li>
<li>Requirements analysis: turn those needs into specific, testable system requirements.</li>
<li>Architectural design: define components and interfaces, and apply the secure design principles above.</li>
<li>Development and implementation: build or buy the components.</li>
<li>Integration: put components together and test that they work as a whole.</li>
<li>Verification and validation: verification asks if you built the system right, matching the specifications. Validation asks if you built the right system, meeting stakeholder needs.</li>
<li>Transition: deploy into production, train users and hand off to operations, often after formal authorization.</li>
<li>Operations and maintenance: patch, monitor and manage change.</li>
<li>Retirement or disposal: migrate or archive data per retention rules, sanitize media and remove the system from inventory.</li>
</ol>
<p>Security is cheapest to add early. Fixing a design flaw in requirements costs far less than fixing it in production, and ISC2 answers favor building security in from the first stage.</p>`,
    },
    {
      id: 'exam-tips',
      label: 'Exam Tips',
      html: `
<h2>What are the most common Domain 3 mistakes?</h2>
<ul>
<li>Swapping Bell-LaPadula and Biba. Bell-LaPadula is confidentiality with no read up and no write down. Biba flips it for integrity.</li>
<li>Signing with the wrong key. You sign with your own private key, and others verify with your public key.</li>
<li>Thinking a higher EAL means more security features. It means more assurance in the evaluation.</li>
<li>Calling Diffie-Hellman an encryption algorithm. It’s a key agreement method.</li>
<li>Forgetting to divide by 2 in the symmetric key formula.</li>
<li>Choosing water for a Class C fire or CO2 for an occupied room.</li>
<li>Mixing up aggregation and inference. Aggregation combines data, inference deduces from it.</li>
<li>Assuming the cloud provider handles access control in SaaS. The customer always owns its data and user access.</li>
</ul>

<h2>How does ISC2 frame Domain 3 questions?</h2>
<p>Domain 3 has more direct recall questions than most domains, often a rule described in plain words where you have to name the model, attack or property. Scenario questions tend to ask for the best design choice, and the winning answer usually applies a principle such as defense in depth, least privilege or fail secure. When safety conflicts with security, as with door locks or CO2 in an occupied room, protect people first. When a question about industrial control systems mentions patching, expect the answer to involve testing or vendor coordination before deployment, since availability comes first in OT.</p>
<p>Watch for the word “nonrepudiation.” Only digital signatures and asymmetric keys provide it. Symmetric encryption and HMAC can’t, because more than one party holds the key.</p>

<h2>Which Domain 3 facts need exact memorization?</h2>
<ul>
<li>Bell-LaPadula and Biba rules by name, plus what Clark-Wilson and Brewer-Nash protect</li>
<li>The seven EAL names in order</li>
<li>AES: 128-bit block, 128, 192 or 256-bit keys</li>
<li>DES: 64-bit block, 56-bit key, 16 rounds</li>
<li>Symmetric key count n(n − 1)/2 and asymmetric key count 2n</li>
<li>MD5 128 bits, SHA-1 160 bits, SHA-2 sizes 224, 256, 384 and 512</li>
<li>Which key encrypts, decrypts, signs and verifies</li>
<li>Fire classes A, B, C, D and K and their agents</li>
<li>The four sprinkler types and why preaction suits data centers</li>
<li>Power terms: fault, blackout, sag, brownout, spike, surge</li>
<li>The three CPTED strategies</li>
</ul>`,
    },
    {
      id: 'practice',
      label: 'Practice Questions',
      html: `
<h2>Domain 3 practice questions</h2>
<p>Try each one before opening the answer. These are written for this course in the style of the exam.</p>

<div class="question">
<p><strong>1.</strong> A project team of 30 people needs every member to communicate privately with every other member using symmetric encryption. How many unique keys are required?</p>
<ol type="A"><li>60</li><li>870</li><li>435</li><li>900</li></ol>
<details><summary>Show answer</summary><p>C. The formula is n(n − 1)/2, so 30 × 29 ÷ 2 = 435. Option B is 30 × 29 without dividing by 2, which counts every pair twice. Option A is the 2n count you’d use for asymmetric key pairs.</p></details>
</div>

<div class="question">
<p><strong>2.</strong> A user cleared for Secret tries to save a summary of a Secret report into a Confidential file. Under Bell-LaPadula, which rule should block this?</p>
<ol type="A"><li>Star (*) property</li><li>Simple security property</li><li>Simple integrity property</li><li>Discretionary security property</li></ol>
<details><summary>Show answer</summary><p>A. Writing to a lower classification is a write down, which the star property forbids to stop secrets from leaking. The simple security property is tempting, but it covers reading up, not writing down. Simple integrity belongs to Biba.</p></details>
</div>

<div class="question">
<p><strong>3.</strong> A company is building a staffed data center and wants water-based fire protection that reduces the chance of accidental discharge on equipment. Which system is the BEST choice?</p>
<ol type="A"><li>Deluge</li><li>Wet pipe</li><li>Halon 1301</li><li>Preaction</li></ol>
<details><summary>Show answer</summary><p>D. Preaction keeps the pipes dry until a detector fires, then a sprinkler head must also open, so a single failure won’t soak the equipment. Wet pipe is common and cheap, but a damaged head releases water immediately. Halon is no longer produced and isn’t water-based.</p></details>
</div>

<div class="question">
<p><strong>4.</strong> Alice digitally signs a contract and sends it to Bob. Which key does Bob use to verify the signature?</p>
<ol type="A"><li>Alice’s private key</li><li>Alice’s public key</li><li>Bob’s private key</li><li>Bob’s public key</li></ol>
<details><summary>Show answer</summary><p>B. Alice signs with her private key, and anyone can verify with her public key. Alice’s private key is the tempting choice because it created the signature, but only Alice holds it, which is exactly what gives nonrepudiation.</p></details>
</div>

<div class="question">
<p><strong>5.</strong> An analyst can see a department’s total payroll. After a new manager joins, she compares the before and after totals and works out the manager’s salary. What is this called?</p>
<ol type="A"><li>Aggregation</li><li>Polyinstantiation</li><li>Inference</li><li>Covert channel</li></ol>
<details><summary>Show answer</summary><p>C. Inference is deducing sensitive information from data you’re allowed to access. Aggregation means combining many low-sensitivity items into a more sensitive whole, and nothing was combined here. Polyinstantiation is a countermeasure, not an attack.</p></details>
</div>

<div class="question">
<p><strong>6.</strong> A vendor releases a critical patch for the programmable logic controllers on a manufacturing line. What should the security architect do FIRST?</p>
<ol type="A"><li>Test the patch in a lab or staging environment that mirrors the control system</li><li>Apply the patch to all controllers immediately because it is critical</li><li>Disconnect the plant network from the internet permanently</li><li>Replace the controllers with newer models</li></ol>
<details><summary>Show answer</summary><p>A. In operational technology, availability and safety come first, and an untested patch can halt production or create a hazard. Patching immediately is tempting for a critical fix and is often right in IT, but on a control system it skips the testing that protects safe operation.</p></details>
</div>

<div class="question">
<p><strong>7.</strong> An attacker dumps NTLM password hashes from a workstation and uses them to log on to a file server without cracking any password. Which attack is this?</p>
<ol type="A"><li>Kerberoasting</li><li>Golden ticket</li><li>Rainbow table</li><li>Pass the hash</li></ol>
<details><summary>Show answer</summary><p>D. Pass the hash reuses the hash itself as the credential. A rainbow table attack also involves hashes, but it cracks them back to passwords, and here nothing was cracked.</p></details>
</div>

<div class="question">
<p><strong>8.</strong> Under Common Criteria, which document does a vendor write to describe the security claims of its specific product?</p>
<ol type="A"><li>Protection Profile</li><li>Security Target</li><li>Target of Evaluation</li><li>Evaluation Assurance Level</li></ol>
<details><summary>Show answer</summary><p>B. The Security Target states what the vendor’s product claims to do. The Protection Profile is tempting, but it’s written by a customer or community to describe needs for a class of products. The Target of Evaluation is the product itself.</p></details>
</div>

<div class="question">
<p><strong>9.</strong> A payment processor needs to generate and store signing keys for millions of transactions a day in a tamper-resistant, FIPS 140-3 validated device. Which solution BEST fits?</p>
<ol type="A"><li>Hardware security module</li><li>Trusted Platform Module</li><li>Software key vault on an application server</li><li>Self-encrypting drives</li></ol>
<details><summary>Show answer</summary><p>A. An HSM is built for high-volume key generation, storage and use across an enterprise. A TPM also protects keys in hardware, but it’s tied to a single device and isn’t designed for this throughput.</p></details>
</div>

<div class="question">
<p><strong>10.</strong> A company moves its customer database to a SaaS platform. Auditors ask who is responsible for user access reviews. What should the security manager do FIRST?</p>
<ol type="A"><li>Tell auditors the provider handles all security in SaaS</li><li>Install host intrusion detection on the provider’s servers</li><li>Review the contract and shared responsibility documentation to confirm which controls the customer owns</li><li>Encrypt the data with keys held by the provider</li></ol>
<details><summary>Show answer</summary><p>C. The customer keeps responsibility for its data and user access even in SaaS, and the contract defines the split. Option A is the tempting shortcut, but it’s wrong because no cloud model moves data ownership or access management fully to the provider. Option B isn’t possible in SaaS.</p></details>
</div>

<div class="question">
<p><strong>11.</strong> Which statement about the Advanced Encryption Standard (AES) is correct?</p>
<ol type="A"><li>It uses a 256-bit block and a 128-bit key</li><li>It uses a 128-bit block with 128, 192 or 256-bit keys</li><li>It uses a 64-bit block and a 56-bit key</li><li>It is an asymmetric algorithm based on factoring</li></ol>
<details><summary>Show answer</summary><p>B. AES always uses a 128-bit block, with key sizes of 128, 192 or 256 bits. Option C describes DES and catches people who blur the two. Option D describes RSA.</p></details>
</div>

<div class="question">
<p><strong>12.</strong> A facility team wants to discourage loitering in a parking lot without hiring guards. Which CPTED approach BEST matches adding lighting and placing office windows to overlook the lot?</p>
<ol type="A"><li>Territorial reinforcement</li><li>Natural access control</li><li>Target hardening</li><li>Natural surveillance</li></ol>
<details><summary>Show answer</summary><p>D. Lighting and sight lines make people feel watched, which is natural surveillance. Territorial reinforcement uses signs, fences and design to show ownership of a space, which is a different goal from visibility. Target hardening is the opposite approach, adding locks and barriers.</p></details>
</div>

<div class="question">
<p><strong>13.</strong> A legacy server that held customer records is scheduled for retirement. What should be done FIRST?</p>
<ol type="A"><li>Confirm data retention requirements and migrate or archive the data accordingly</li><li>Physically destroy the hard drives</li><li>Remove the server from the asset inventory</li><li>Notify customers that the system is being retired</li></ol>
<details><summary>Show answer</summary><p>A. Before anything is destroyed, you need to know what must be kept, for how long and where it goes. Destroying the drives is tempting because sanitization is part of disposal, but doing it first could break legal retention duties or lose data the business still needs.</p></details>
</div>

<div class="question">
<p><strong>14.</strong> A consulting firm wants to stop an analyst who has worked on one airline’s files from then opening a competing airline’s files. Which model BEST enforces this?</p>
<ol type="A"><li>Biba</li><li>Clark-Wilson</li><li>Brewer-Nash</li><li>Take-Grant</li></ol>
<details><summary>Show answer</summary><p>C. Brewer-Nash, the Chinese Wall model, changes access based on what a user has already seen to prevent conflicts of interest. Clark-Wilson is tempting because it handles separation of duties, but its rules are fixed and don’t change with access history.</p></details>
</div>

<div class="question">
<p><strong>15.</strong> A data center’s monitoring shows the incoming voltage stayed well below normal for several minutes. Which term describes this?</p>
<ol type="A"><li>Sag</li><li>Brownout</li><li>Fault</li><li>Blackout</li></ol>
<details><summary>Show answer</summary><p>B. A brownout is prolonged low voltage. A sag is the same kind of drop but only momentary, and this one lasted minutes. Fault and blackout are losses of power, not low voltage.</p></details>
</div>`,
    },
    {
      id: 'cheat-sheet',
      label: 'Cheat Sheet',
      html: `
<h2>Domain 3 cheat sheet</h2>
<table>
<tbody>
<tr><th>Exam weight</th><td>13%</td></tr>
<tr><th>Bell-LaPadula</th><td>Confidentiality. No read up, no write down.</td></tr>
<tr><th>Biba</th><td>Integrity. No read down, no write up.</td></tr>
<tr><th>Clark-Wilson</th><td>Integrity through well-formed transactions, access triple and separation of duties</td></tr>
<tr><th>Brewer-Nash</th><td>Chinese Wall, prevents conflicts of interest</td></tr>
<tr><th>Common Criteria</th><td>ISO/IEC 15408, PP from buyer, ST from vendor, TOE is the product, EAL1 to EAL7</td></tr>
<tr><th>TPM vs HSM</th><td>TPM protects one device, HSM serves keys at enterprise scale</td></tr>
<tr><th>Symmetric keys</th><td>n(n − 1)/2, so 100 users need 4,950</td></tr>
<tr><th>Asymmetric keys</th><td>2n, so 100 users need 200</td></tr>
<tr><th>AES</th><td>128-bit block, 128, 192 or 256-bit key</td></tr>
<tr><th>DES</th><td>64-bit block, 56-bit key, 16 rounds</td></tr>
<tr><th>Diffie-Hellman</th><td>Key agreement only, no authentication on its own</td></tr>
<tr><th>Hash sizes</th><td>MD5 128, SHA-1 160, SHA-2 224 to 512 bits</td></tr>
<tr><th>Signatures</th><td>Sign with sender’s private key, verify with sender’s public key</td></tr>
<tr><th>Fire classes (US)</th><td>A ordinary, B liquids, C electrical, D metals, K cooking oil</td></tr>
<tr><th>Data center sprinkler</th><td>Preaction</td></tr>
<tr><th>CPTED</th><td>Natural surveillance, natural access control, territorial reinforcement</td></tr>
<tr><th>Database threats</th><td>Aggregation combines, inference deduces</td></tr>
</tbody>
</table>`,
    },
  ],

  faq: [
    { q: 'What percentage of the CISSP exam is Domain 3?', a: 'Domain 3, Security Architecture and Engineering, is 13% of the CISSP exam under the ISC2 outline effective April 2024. It ties with Domains 4, 5 and 7 as the second-heaviest after Domain 1.' },
    { q: 'How much cryptography do I need to know for the CISSP?', a: 'You need concepts and exact key facts, not the math. Know which key does what, the main algorithm block and key sizes, hash output lengths and the symmetric key count formula.' },
    { q: 'What is the difference between Bell-LaPadula and Biba?', a: 'Bell-LaPadula protects confidentiality with no read up and no write down. Biba protects integrity and reverses the rules, with no read down and no write up.' },
    { q: 'How many keys do 100 users need with symmetric encryption?', a: 'They need 4,950 keys, from the formula n(n − 1)/2, which is 100 × 99 ÷ 2. With asymmetric encryption the same group needs only 200 keys, one public and one private key per person.' },
    { q: 'What fire suppression system is best for a data center?', a: 'A preaction sprinkler system is the usual CISSP answer because the pipes stay dry until a detector triggers. Gas clean agents such as FM-200 are also common for protecting equipment without water.' },
  ],
};
