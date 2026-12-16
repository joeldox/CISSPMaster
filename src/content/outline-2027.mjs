// "What changes in April 2027" sections, added to the end of each domain's Key Concepts tab by build.mjs.
// Source: ISC2, "2027 CISSP Exam Outline Update", November 24, 2026
// (https://www.isc2.org/insights/2026/11/cissp-exam-outline-update). Only topics ISC2 named are taught here.
// When the 2027 outline takes effect, fold these into the main lessons and delete this file.
// Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.

export default {
  1: `<p>From April 15, 2027, Domain 1 becomes Security Governance and Risk Management, and its weight drops from 16% to 13.6%. The principles in this lesson carry over unchanged. ISC2 says the new outline puts more stress on keeping governance and risk management running over time, not just setting them up, and it names several topics you should be able to discuss at a manager’s level.</p>
<ul>
<li>Measuring whether awareness, education and training actually work. Completion rates alone don’t prove much. Better measures include how many staff report a simulated phish, how quickly they report it, and whether incidents caused by human error go down. Stakeholder engagement means managers and business leaders help set the goals and see the results.</li>
<li>AI ethics. When an organization builds or buys AI, governance has to cover fairness, transparency, accountability for decisions the system makes, and the privacy of data used to train it. The NIST AI Risk Management Framework (2023) and the EU AI Act (2024) are the reference points you’re most likely to see.</li>
<li>Supply chain reputational risk. A supplier’s breach, misconduct or poor labor practices can damage your brand even when your own systems are untouched, so vendor assessments should weigh reputation along with security.</li>
<li>Privacy regulations and risk mitigation strategies, which this lesson already covers in the laws table and the risk response section.</li>
</ul>`,

  2: `<p>Asset Security grows from 10% to 12% under the outline that starts April 15, 2027, so it deserves more study time than its old weight suggested. ISC2 says the update covers asset management more broadly, including asset management policies, retention and retirement, physical and digital asset handling, secure media destruction and data encryption. All of those are in this lesson already.</p>
<p>The new named technology is the cloud-native application protection platform (CNAPP). A CNAPP brings several cloud security tools into one platform. It usually combines cloud security posture management (finding misconfigured cloud resources, such as a public storage bucket), cloud workload protection (watching the virtual machines, containers and serverless functions themselves) and checks on permissions and infrastructure as code before deployment. For Domain 2, the point is visibility. You can’t classify, protect or retire assets you don’t know exist, and cloud assets appear and disappear quickly. A CNAPP gives the asset owner a live inventory of what’s running, where the data sits and which resources break policy.</p>`,

  3: `<p>Domain 3 moves from 13% to 12.8% on April 15, 2027, and ISC2 names several technologies that show how the existing design principles apply today.</p>
<table>
<thead><tr><th>Named topic</th><th>What to know</th></tr></thead>
<tbody>
<tr><td>Operational technology (OT)</td><td>The wider family that includes industrial control systems. Safety and availability come first, equipment runs for decades and often can’t be patched quickly, so segmentation and monitoring carry more of the load.</td></tr>
<tr><td>Autonomous systems</td><td>Drones, self-driving vehicles and robots that act without a human in the loop. Their sensors can be spoofed or jammed, so they need secure updates, authenticated commands and a defined safe state if something fails.</td></tr>
<tr><td>Post-quantum cryptography</td><td>The FIPS 203, 204 and 205 algorithms covered in the cryptography section. Attackers can record encrypted traffic now and decrypt it once quantum computers are strong enough, so long-lived secrets need to move first. Crypto agility, the ability to swap algorithms without redesigning systems, is the management goal.</td></tr>
<tr><td>Rotation of duties</td><td>Moving people through sensitive roles on a schedule, so no one keeps control long enough to hide fraud, and so knowledge isn’t locked in one person.</td></tr>
<tr><td>Two-person integrity</td><td>A critical action needs two authorized people present and acting together, such as a key ceremony or opening a vault. Separation of duties splits a task into parts done by different people, while two-person integrity has both people perform the same step together.</td></tr>
<tr><td>Hardware security modules (HSMs)</td><td>Covered in the security capabilities section. Expect them in questions about protecting signing and encryption keys at scale.</td></tr>
<tr><td>Adversarial AI and model poisoning</td><td>Attacks on machine learning systems. Evasion attacks feed crafted inputs that make a model misjudge them. Poisoning tampers with training data or model updates to plant a backdoor or bias. Defenses include controlling where training data comes from, testing models against hostile inputs and monitoring their behavior in production.</td></tr>
</tbody>
</table>`,

  4: `<p>Domain 4 moves from 13% to 12.8% on April 15, 2027. ISC2 describes the changes as refined terminology plus clearer placement of software-defined security within network architecture.</p>
<p>Software-defined security means the controls are defined in software and enforced by the network itself, rather than tied to a physical appliance in a fixed spot. Examples are security groups in a virtual private cloud, policies pushed from a software-defined networking controller, SD-WAN segmentation and secure access service edge services. Policy follows the workload wherever it runs, and it can be versioned, reviewed and deployed like code. The risk shifts to the controller and the management plane. Whoever controls the policy engine controls the network, so it needs strong authentication, change management and logging.</p>`,

  5: `<p>Identity and Access Management rises from 13% to 13.6% on April 15, 2027. ISC2 says the update clarifies who is responsible for access across the whole lifecycle (provisioning, controlling, reviewing and revoking access), reinforces the link between authentication and authorization, and reflects contemporary approaches to identity management.</p>
<p>Nothing here is new to this lesson, but the emphasis tells you where questions will go. Expect scenarios about access that was granted correctly and never removed, reviews that nobody acted on, and systems that authenticate a user well but then grant far more than the role needs. Contemporary approaches include passwordless and phishing-resistant authentication, federation across cloud services, just-in-time privileged access and the identity-centered checks behind zero trust.</p>`,

  6: `<p>Security Assessment and Testing moves from 12% to 11.2% on April 15, 2027. ISC2 says the update mainly refines terminology for the assessment, testing and reporting duties this domain already covers, so expect few if any new topics. Keep the outline’s location wording in mind, on premises, cloud and hybrid, since it shapes what an assessor can reach.</p>`,

  7: `<p>Security Operations moves from 13% to 12.8% on April 15, 2027, and ISC2 names several current tools and recovery practices.</p>
<table>
<thead><tr><th>Named topic</th><th>What to know</th></tr></thead>
<tbody>
<tr><td>Security orchestration, automation and response (SOAR)</td><td>Connects security tools and runs playbooks, such as isolating a host and disabling an account when an alert meets set conditions. It speeds up response, but a badly written playbook can take down production systems, so automated actions need testing and approval like any other change.</td></tr>
<tr><td>Endpoint detection and response (EDR)</td><td>An agent on each endpoint that records activity, detects suspicious behavior and lets responders isolate the device or kill a process remotely. Signature antivirus catches known malware, while EDR looks at behavior.</td></tr>
<tr><td>Extended detection and response (XDR)</td><td>Takes the EDR idea beyond endpoints, correlating data from endpoints, network, email, identity and cloud so one attack shows up as one incident rather than scattered alerts.</td></tr>
<tr><td>Immutable backups</td><td>Backups that can’t be changed or deleted until a set retention period ends, even by an administrator. Ransomware gangs go after backups first, so an immutable copy is often what makes recovery possible without paying.</td></tr>
<tr><td>Warm recovery sites</td><td>Already covered in the recovery site section. Partly equipped, recovers in hours to days, costs less than a hot site.</td></tr>
<tr><td>Recovery performance metrics</td><td>Measures of whether recovery works, such as the recovery time and recovery point actually achieved in a test compared with the RTO and RPO targets, and how often test restores succeed.</td></tr>
</tbody>
</table>`,

  8: `<p>Software Development Security grows from 10% to 11.2% on April 15, 2027, so give it more time than its old weight suggested. ISC2 names four topics.</p>
<ul>
<li>The Secure Software Development Framework (SSDF), NIST SP 800-218. It groups secure development practices into four areas: prepare the organization, protect the software, produce well-secured software, and respond to vulnerabilities. It doesn’t prescribe a development method, so it fits Waterfall, Agile or DevSecOps alike, and US federal agencies use it to judge their software suppliers.</li>
<li>Shift-left security. Moving security work earlier in the life cycle, into requirements, design reviews, threat modeling and automated testing in the pipeline, because a flaw found in design costs far less to fix than one found in production.</li>
<li>Memory-safe programming languages. Languages such as Rust, Go, Java, C# and Python manage memory for the developer, which removes whole classes of bugs like buffer overflows and use-after-free that are common in C and C++. CISA and the NSA have urged software makers to plan a move to memory-safe languages.</li>
<li>Function as a Service (FaaS), sometimes called serverless functions. Short-lived code that runs when an event triggers it, with the provider managing the servers. The provider secures the platform, but you still own the code, its dependencies and its permissions. The common mistakes are functions with far broader permissions than they need and untrusted event data passed straight into code.</li>
</ul>`,
};
