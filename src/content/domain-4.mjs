// CISSP Domain 4 course content. Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
export default {
  domain: 4,
  metaTitle: 'CISSP Domain 4: Communication and Network Security (2026)',
  description: 'Free CISSP master class lesson on Domain 4, Communication and Network Security: OSI model, ports, IPsec, firewalls, Wi-Fi, attacks and practice questions.',
  h1: 'CISSP Domain 4: Communication and Network Security',
  intro: `<p class="lead">Domain 4 covers how networks are designed, built and protected, and it’s 13% of your CISSP score under the ISC2 exam outline in effect for 2026. It spans the OSI and TCP/IP models, IPv4 and IPv6, secure protocols like IPsec and TLS, segmentation and zero trust, wireless and cellular networks, network components such as firewalls and NAC, and secure channels for voice, remote access and third parties.</p>
<p>This is the domain where network engineers feel at home and everyone else feels buried in acronyms. Both groups get caught out. The exam doesn’t ask you to configure a router, but it does expect you to know which layer a control works at, which port a protocol uses and which design choice reduces risk the most. Engineers tend to overthink vendor details. Managers tend to skip the fundamentals. Learn the models and the protocols first, then think about design from a risk point of view.</p>`,

  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      html: `
<h2>What does CISSP Domain 4 cover?</h2>
<p>The ISC2 outline splits Domain 4 into three objectives. The first one is huge, so the table breaks it out in more detail.</p>
<table>
<thead><tr><th>Objective</th><th>What it means for the exam</th></tr></thead>
<tbody>
<tr><td>4.1 Apply secure design principles in network architectures</td><td>The OSI and TCP/IP models, IPv4 and IPv6 addressing (unicast, broadcast, multicast, anycast), secure protocols such as IPsec, SSH and TLS, multilayer and converged protocols, topology and the data, control and management planes, switching methods, performance metrics, traffic flows, segmentation, micro-segmentation, edge networks, wireless and cellular networks, CDNs, SDN and SD-WAN, virtual private cloud, and monitoring</td></tr>
<tr><td>4.2 Secure network components</td><td>Running infrastructure safely (redundant power, warranty, support), protecting transmission media, network access control (NAC) and host-based endpoint security</td></tr>
<tr><td>4.3 Implement secure communication channels according to design</td><td>Voice, video and collaboration tools, remote access and network administration, data communications and third-party connectivity such as telecom providers and hardware support vendors</td></tr>
</tbody>
</table>

<h2>How hard is Domain 4?</h2>
<p>It’s the most technical domain on the exam, and for many people it’s the one with the most to memorize. Still, the questions rarely go deeper than a solid networking fundamentals course. You won’t subnet a /19 under time pressure or read packet captures. You will need to place protocols and devices on the right OSI layer, recall common ports, tell AH from ESP and pick the more secure design between two options. If you come from a non-network background, budget extra time here. If you’re a network engineer, your risk is the opposite. You’ll know so much that you argue with the question instead of answering it.</p>

<h2>How should you study this domain?</h2>
<ol>
<li>Learn the OSI model cold, including the PDU name and typical devices at each layer. Many questions in this domain lean on it.</li>
<li>Drill the port table until you can recall each port in a couple of seconds.</li>
<li>Study the comparison tables in Key Concepts (firewall types, AH vs ESP, WPA2 vs WPA3) and be able to explain each row out loud.</li>
<li>Work the 15 practice questions and read every explanation, especially for the wrong answers you were tempted by.</li>
<li>Return to the Exam Tips and Cheat Sheet tabs in the last week before your exam.</li>
</ol>`,
    },
    {
      id: 'concepts',
      label: 'Key Concepts',
      html: `
<h2>How do the OSI and TCP/IP models compare?</h2>
<p>The OSI model has seven layers and the TCP/IP model has four, and the exam uses OSI as the common language for placing protocols, devices and attacks. OSI is a reference model published as ISO/IEC 7498. TCP/IP is the model the internet actually runs on. A classic memory aid from the bottom up is “Please Do Not Throw Sausage Pizza Away.”</p>
<table>
<thead><tr><th>OSI layer</th><th>Example protocols and standards</th><th>Typical devices</th><th>PDU</th><th>TCP/IP layer</th></tr></thead>
<tbody>
<tr><td>7 Application</td><td>HTTP, SMTP, DNS, FTP, SNMP, LDAP</td><td>Application proxy, WAF, application gateway</td><td>Data</td><td>Application</td></tr>
<tr><td>6 Presentation</td><td>Data formats and encoding such as ASCII, JPEG, MIME, plus encryption and compression</td><td>Gateway (software)</td><td>Data</td><td>Application</td></tr>
<tr><td>5 Session</td><td>NetBIOS, RPC, SOCKS</td><td>Circuit-level proxy</td><td>Data</td><td>Application</td></tr>
<tr><td>4 Transport</td><td>TCP, UDP</td><td>Layer 4 load balancer, stateful firewall</td><td>Segment (TCP) or datagram (UDP)</td><td>Transport (host to host)</td></tr>
<tr><td>3 Network</td><td>IPv4, IPv6, ICMP, IPsec, OSPF, IGMP</td><td>Router, layer 3 switch, packet filter</td><td>Packet</td><td>Internet</td></tr>
<tr><td>2 Data Link</td><td>Ethernet (802.3), Wi-Fi (802.11), ARP, PPP, 802.1Q VLAN tags</td><td>Switch, bridge, wireless access point</td><td>Frame</td><td>Network access (link)</td></tr>
<tr><td>1 Physical</td><td>Cabling, connectors, signaling, radio frequencies</td><td>Hub, repeater, cable, modem</td><td>Bits</td><td>Network access (link)</td></tr>
</tbody>
</table>
<p>Layer 2 has two sublayers worth knowing. Logical Link Control (LLC) talks to layer 3, and Media Access Control (MAC) handles hardware addressing and access to the medium. Encapsulation means each layer wraps the data from the layer above in its own header as it moves down the stack, and the receiver strips those headers off on the way back up.</p>

<h2>Which well-known ports do you need to memorize?</h2>
<p>You should know the default ports for common protocols because ISC2 uses them in firewall and hardening scenarios. These are the ones that come up most.</p>
<table>
<thead><tr><th>Port</th><th>Protocol</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>20, 21</td><td>FTP</td><td>20 is data, 21 is control. Cleartext credentials.</td></tr>
<tr><td>22</td><td>SSH</td><td>Also carries SFTP and SCP</td></tr>
<tr><td>23</td><td>Telnet</td><td>Cleartext, replace with SSH</td></tr>
<tr><td>25</td><td>SMTP</td><td>Mail transfer between servers</td></tr>
<tr><td>49</td><td>TACACS+</td><td>TCP</td></tr>
<tr><td>53</td><td>DNS</td><td>UDP for most queries, TCP for zone transfers and large responses</td></tr>
<tr><td>67, 68</td><td>DHCP</td><td>UDP, 67 server and 68 client</td></tr>
<tr><td>69</td><td>TFTP</td><td>UDP, no authentication</td></tr>
<tr><td>80</td><td>HTTP</td><td>Cleartext web</td></tr>
<tr><td>88</td><td>Kerberos</td><td>Ticket-based authentication</td></tr>
<tr><td>110</td><td>POP3</td><td>995 for POP3 over TLS</td></tr>
<tr><td>123</td><td>NTP</td><td>UDP, time sync matters for logs and Kerberos</td></tr>
<tr><td>137 to 139</td><td>NetBIOS</td><td>Legacy Windows networking</td></tr>
<tr><td>143</td><td>IMAP</td><td>993 for IMAP over TLS</td></tr>
<tr><td>161, 162</td><td>SNMP</td><td>UDP, 162 is for traps. Use SNMPv3.</td></tr>
<tr><td>389</td><td>LDAP</td><td>Directory queries</td></tr>
<tr><td>443</td><td>HTTPS</td><td>HTTP over TLS</td></tr>
<tr><td>445</td><td>SMB</td><td>Windows file sharing, should never face the internet</td></tr>
<tr><td>514</td><td>Syslog</td><td>UDP by default</td></tr>
<tr><td>636</td><td>LDAPS</td><td>LDAP over TLS</td></tr>
<tr><td>1433</td><td>Microsoft SQL Server</td><td>Database</td></tr>
<tr><td>1812, 1813</td><td>RADIUS</td><td>UDP, authentication and accounting</td></tr>
<tr><td>3389</td><td>RDP</td><td>Remote Desktop, a favorite target</td></tr>
<tr><td>5060, 5061</td><td>SIP</td><td>5061 is SIP over TLS</td></tr>
</tbody>
</table>
<p>Ports 0 to 1023 are the well-known range, 1024 to 49151 are registered ports and 49152 to 65535 are dynamic or ephemeral ports.</p>

<h2>What is the difference between IPv4 and IPv6?</h2>
<p>IPv4 uses 32-bit addresses written as four decimal octets, and IPv6 uses 128-bit addresses written as eight groups of four hexadecimal digits. That jump removes the address shortage that pushed IPv4 networks onto network address translation (NAT).</p>
<p>Know the four delivery types. Unicast goes to one host. Broadcast goes to every host on a segment. Multicast goes to a group that has joined (IPv4 uses 224.0.0.0/4 for this). Anycast sends to the nearest of several hosts sharing one address, which is how DNS root servers and CDNs spread load. IPv6 has no broadcast at all. It uses multicast instead, and Neighbor Discovery Protocol (NDP) replaces ARP.</p>
<p>A few IPv4 ranges show up constantly. The RFC 1918 private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. 127.0.0.1 is loopback and 169.254.0.0/16 is automatic private addressing when DHCP fails. In IPv6, ::1 is loopback and fe80::/10 is link-local.</p>
<p>The security angle ISC2 likes is the transition period. Dual-stack hosts and tunneling methods like 6to4 and Teredo can carry IPv6 traffic that an IPv4-only firewall or IDS never inspects. If your organization hasn’t planned for IPv6, it may already be running on your network without monitoring.</p>
<p>Subnet math stays light. A /24 gives 254 usable hosts, a /26 gives 62 and a /30 gives 2. The formula is 2 to the power of the host bits, minus 2 for the network and broadcast addresses.</p>

<h2>How does IPsec work, and what is the difference between AH and ESP?</h2>
<p>IPsec is a suite of protocols that secures traffic at layer 3, and its two main protocols differ on confidentiality. Authentication Header (AH) gives integrity, data origin authentication and anti-replay protection but no encryption. Encapsulating Security Payload (ESP) adds encryption and can also provide integrity and authentication.</p>
<table>
<thead><tr><th></th><th>AH</th><th>ESP</th></tr></thead>
<tbody>
<tr><td>IP protocol number</td><td>51</td><td>50</td></tr>
<tr><td>Confidentiality</td><td>No</td><td>Yes</td></tr>
<tr><td>Integrity and authentication</td><td>Yes, including most of the outer IP header</td><td>Yes, for the payload</td></tr>
<tr><td>Works through NAT</td><td>No, because NAT changes the header AH protects</td><td>Yes, with NAT traversal on UDP 4500</td></tr>
</tbody>
</table>
<p>The two modes matter just as much. Transport mode protects the payload and keeps the original IP header, so it’s used host to host. Tunnel mode encrypts the entire original packet and wraps it in a new IP header, so it’s used gateway to gateway in site-to-site VPNs and hides internal addresses. Keys and parameters are negotiated by Internet Key Exchange (IKE) on UDP 500. Each security association (SA) is one-way, so a two-way conversation needs two, and each is identified by a Security Parameter Index (SPI).</p>
<p>The other secure protocols in 4.1 are simpler. SSH on port 22 replaced Telnet, rlogin and FTP for remote administration and file transfer. SSL is fully deprecated, and TLS 1.0 and 1.1 are deprecated too. TLS 1.3 dropped static RSA key exchange, so every full handshake uses ephemeral Diffie-Hellman and gets forward secrecy.</p>

<h2>What are multilayer and converged protocols?</h2>
<p>A multilayer protocol is one that spans or tunnels across several layers, and a converged protocol carries a specialty traffic type over standard IP or Ethernet networks. The benefit is cost. The risk is that encapsulation can hide traffic from filters and create covert channels.</p>
<p>Distributed Network Protocol 3 (DNP3), used in SCADA and utility systems, is the usual multilayer example. It was built for serial links and is now often carried over TCP/IP, which exposes industrial control traffic to IP-based attacks it was never designed to resist. The converged protocols to know are below.</p>
<ul>
<li>Internet Small Computer Systems Interface (iSCSI) sends storage commands over TCP/IP, by default on TCP 3260. Put it on an isolated storage network and use CHAP authentication.</li>
<li>Fibre Channel over Ethernet (FCoE) carries Fibre Channel frames directly in Ethernet without IP, so it isn’t routable and needs lossless Ethernet.</li>
<li>Voice over IP (VoIP) uses SIP for call setup and RTP for the media stream. Secure versions are SIP over TLS and Secure RTP (SRTP).</li>
<li>InfiniBand over Ethernet, better known as RDMA over Converged Ethernet (RoCE), gives remote direct memory access across Ethernet for high-performance computing and storage.</li>
<li>Compute Express Link (CXL) is a cache-coherent interconnect built on the PCIe physical layer that links CPUs, memory and accelerators inside or between servers.</li>
<li>Multiprotocol Label Switching (MPLS) forwards traffic by short labels instead of IP lookups. Carriers sell it for private WAN links, and people often call it layer 2.5.</li>
</ul>

<h2>What are the types and generations of firewalls?</h2>
<p>Firewalls are best learned by the layer they inspect, because generation numbering varies between sources while the capabilities don’t.</p>
<table>
<thead><tr><th>Type</th><th>OSI layer</th><th>How it works</th><th>Tradeoff</th></tr></thead>
<tbody>
<tr><td>Static packet filter</td><td>3 and 4</td><td>Allows or blocks on source, destination, port and protocol using an ACL. Stateless.</td><td>Fast, but easy to fool and can’t tell if a packet belongs to a real session</td></tr>
<tr><td>Stateful inspection</td><td>3 and 4</td><td>Keeps a state table of active connections and only allows return traffic that matches</td><td>The standard choice, but blind to application content</td></tr>
<tr><td>Circuit-level proxy</td><td>5</td><td>Relays sessions without looking inside them. SOCKS is the example.</td><td>Hides internal hosts, little content inspection</td></tr>
<tr><td>Application-level proxy</td><td>7</td><td>Terminates the connection and inspects the content of a specific protocol</td><td>Most thorough, slowest, needs a proxy per protocol</td></tr>
<tr><td>Next-generation firewall (NGFW)</td><td>3 to 7</td><td>Stateful plus application awareness, user identity, IPS and often TLS inspection</td><td>Powerful but costly and complex to tune</td></tr>
<tr><td>Web application firewall (WAF)</td><td>7</td><td>Filters HTTP and HTTPS to stop attacks like SQL injection and cross-site scripting</td><td>Protects web apps only</td></tr>
</tbody>
</table>
<p>Placement matters as much as type. A screened subnet (DMZ) puts public servers between an outer and inner firewall, or on a third interface of one firewall. A bastion host is a hardened system exposed to untrusted networks. Firewall rules should end with an implicit or explicit deny all.</p>

<h2>What are the data, control and management planes?</h2>
<p>Network devices do three jobs, and separating them is a design principle the exam now tests directly. The data plane forwards traffic. The control plane decides where traffic should go by running routing protocols like OSPF and BGP and building tables. The management plane is how administrators configure and monitor the device through SSH, SNMP, APIs or a console. Protect the management plane first, because anyone who controls it controls everything else.</p>
<p>Software-defined networking (SDN) pulls the control plane out of each device into a central controller. The controller talks down to switches through a southbound interface such as OpenFlow and up to applications through northbound APIs. That makes the controller a very high-value target. SD-WAN applies the same idea to branch connectivity, building encrypted overlays across broadband, MPLS and cellular links and steering traffic by policy. A virtual private cloud (VPC) is a logically isolated network inside a public cloud, with its own subnets, route tables and security groups.</p>
<p>Switching methods also appear. Store-and-forward receives the whole frame and checks its frame check sequence before forwarding, so it drops corrupted frames at the cost of latency. Cut-through forwards as soon as it reads the destination MAC address, which is faster but passes bad frames along. Fragment-free sits between them by reading the first 64 bytes.</p>
<p>For topology, know bus, ring, star and mesh. A full mesh gives the most redundancy, and a star is simple but its central device is a single point of failure.</p>

<h2>How do you measure and monitor network performance?</h2>
<p>Five performance metrics show up in Domain 4, and the trick is not confusing them.</p>
<ul>
<li>Bandwidth is the maximum capacity of a link, such as 1 Gbps.</li>
<li>Throughput is what you actually get, which is always lower.</li>
<li>Latency is delay from sender to receiver. Geostationary satellite links add roughly half a second of round-trip delay.</li>
<li>Jitter is variation in latency between packets, and it’s what makes voice and video calls choppy.</li>
<li>Signal-to-noise ratio (SNR), measured in decibels, compares the wanted signal to background noise. Low SNR means errors and retransmissions, especially on wireless.</li>
</ul>
<p>Monitoring and management covers network observability, flow data, traffic shaping, capacity management and fault detection. NetFlow, IPFIX and sFlow export records of who talked to whom, when and how much, which is often enough to spot data exfiltration without full packet capture. Traffic shaping and quality of service (QoS) give priority to latency-sensitive traffic like voice. Capacity management tracks usage trends so links get upgraded before they saturate. Fault detection relies on SNMP traps, syslog and health checks. Use SNMPv3, since it’s the only version with authentication and encryption.</p>

<h2>How do segmentation and micro-segmentation reduce risk?</h2>
<p>Segmentation limits how far an attacker can move once inside, and the exam separates physical, logical and micro-segmentation.</p>
<p>Physical segmentation uses separate hardware. An air-gapped network has no connection to other networks at all, which is common for classified systems and some industrial control systems, though removable media can still bridge the gap. Out-of-band management uses a dedicated network for administration, while in-band management shares the production path.</p>
<p>Logical segmentation shares hardware but separates traffic. VLANs use 802.1Q tags to split one switch into many broadcast domains, with a limit of 4,094 usable VLAN IDs. VPNs create encrypted tunnels across shared networks. Virtual routing and forwarding (VRF) gives one router several independent routing tables. Virtual domains split one firewall into several logical firewalls with separate policies and administrators.</p>
<p>Micro-segmentation goes further and applies policy to individual workloads, often with a distributed firewall built into the hypervisor or host. Network overlays such as VXLAN encapsulate layer 2 frames in UDP (port 4789) and use a 24-bit identifier, which allows about 16 million segments. Distributed routers, firewalls and IDS/IPS sensors put enforcement close to each workload. This is the practical side of zero trust as described in NIST SP 800-207, where no traffic is trusted because of where it comes from.</p>
<p>Two traffic flow terms tie this together. North-south traffic enters or leaves the data center. East-west traffic moves between systems inside it, and that’s where lateral movement happens. Traditional perimeter firewalls watch north-south and often miss east-west, which is the gap micro-segmentation closes.</p>
<p>At the edge, filter both ingress and egress. Ingress filtering drops inbound packets with spoofed internal or private source addresses. Egress filtering, the idea behind BCP 38, stops your own network from sending spoofed traffic and limits malware calling home. Peering, where networks exchange traffic directly through BGP, brings route hijacking risk that RPKI route validation helps reduce.</p>

<h2>How does WPA3 differ from WPA2, and what other wireless risks matter?</h2>
<p>WPA3 replaces WPA2’s pre-shared key handshake with Simultaneous Authentication of Equals (SAE), which stops offline dictionary attacks against a captured handshake. That’s the headline difference ISC2 expects you to know.</p>
<table>
<thead><tr><th></th><th>WEP</th><th>WPA</th><th>WPA2</th><th>WPA3</th></tr></thead>
<tbody>
<tr><td>Encryption</td><td>RC4</td><td>RC4 with TKIP</td><td>AES-CCMP</td><td>AES-CCMP or AES-GCMP</td></tr>
<tr><td>Personal mode</td><td>Shared key</td><td>PSK</td><td>PSK, open to offline guessing</td><td>SAE, resists offline guessing and adds forward secrecy</td></tr>
<tr><td>Enterprise mode</td><td>None</td><td>802.1X</td><td>802.1X with EAP</td><td>802.1X, with an optional 192-bit security mode</td></tr>
<tr><td>Protected management frames</td><td>No</td><td>No</td><td>Optional</td><td>Required</td></tr>
<tr><td>Status</td><td>Broken</td><td>Deprecated</td><td>Acceptable with a strong passphrase</td><td>Preferred</td></tr>
</tbody>
</table>
<p>For enterprise Wi-Fi, EAP-TLS uses certificates on both client and server and is the strongest common choice. PEAP and EAP-TTLS need only a server certificate and wrap a password method in a TLS tunnel. Rogue access points and evil twins are the attacks to remember, and wireless IDS plus 802.1X are the answers.</p>
<p>Other wireless networks in 4.1 have their own quirks. Bluetooth attacks include bluejacking (unsolicited messages), bluesnarfing (data theft) and bluebugging (taking control of the device). Zigbee is a low-power mesh protocol for IoT built on IEEE 802.15.4, and its security depends heavily on how keys are distributed. Satellite links have high latency and wide signal footprints, so encryption is a must.</p>
<p>For cellular, 3G and 4G LTE added the mutual authentication that 2G lacked, and 5G adds network slicing and encrypts the subscriber’s permanent identifier to defeat IMSI catchers. Content distribution networks (CDNs) cache content on edge servers near users, which cuts latency and absorbs much of a DDoS attack before it reaches your origin servers.</p>

<h2>How do you secure network components like media, NAC and endpoints?</h2>
<p>Objective 4.2 is about keeping the hardware and wiring trustworthy and available. On the operations side, that means redundant power (dual power supplies, UPS units and generators), active warranties and vendor support contracts, and replacing devices before they reach end of life and stop getting security patches.</p>
<p>Transmission media differ in how easy they are to tap and how far signals travel.</p>
<table>
<thead><tr><th>Medium</th><th>Typical distance</th><th>Security notes</th></tr></thead>
<tbody>
<tr><td>Twisted pair (Cat 5e, Cat 6)</td><td>100 meters per run</td><td>Prone to EMI and crosstalk, easy to tap</td></tr>
<tr><td>Coaxial</td><td>Longer than twisted pair</td><td>Better shielding, still tappable</td></tr>
<tr><td>Fiber optic</td><td>Kilometers, especially single-mode</td><td>Immune to EMI, hardest to tap without detection</td></tr>
<tr><td>Wireless</td><td>Varies with power and antennas</td><td>Signal leaves the building, so rely on encryption</td></tr>
</tbody>
</table>
<p>Signal quality problems include attenuation (signal weakening over distance), crosstalk between wires and interference from EMI. Physical protection means locked wiring closets, conduit for cable runs and plenum-rated cable in air-handling spaces so a fire doesn’t release toxic smoke.</p>
<p>Network access control (NAC) checks devices before and after they join the network. The usual standard is IEEE 802.1X, with three roles: the supplicant (the device), the authenticator (the switch or access point) and the authentication server (usually RADIUS). Pre-admission NAC checks posture, like patch level and antivirus status, before granting access. Post-admission NAC keeps watching after the device connects. Devices that fail go to a quarantine or remediation VLAN.</p>
<p>Endpoint security is the host-based layer. Expect host firewalls, HIDS and HIPS, endpoint detection and response (EDR), anti-malware, application allowlisting, full disk encryption and timely patching. Endpoints are where users click, so network controls alone are never enough.</p>

<h2>How do you secure voice, remote access and third-party connections?</h2>
<p>Objective 4.3 asks you to build communication channels that match the security design, and the exam focuses on choosing the stronger option.</p>
<p>For voice, put VoIP phones on their own VLAN, use SIP over TLS (5061) with SRTP and lock down the PBX against toll fraud, where attackers place expensive calls through your system. Vishing, phishing by phone, is the social engineering angle. For video and collaboration tools, use meeting passcodes or waiting rooms, control screen sharing and recording, and treat chat file sharing as a data loss channel.</p>
<p>Remote access usually means a VPN, either IPsec or TLS-based. Full tunnel sends all traffic through the corporate network, and split tunneling sends only corporate traffic through the VPN. Split tunneling saves bandwidth but lets a compromised home network sit beside your corporate session, so ISC2 generally prefers full tunnel for sensitive work. Require MFA for every remote connection.</p>
<p>For AAA on network devices and remote access, compare RADIUS and TACACS+. RADIUS uses UDP 1812 and 1813, combines authentication and authorization, and encrypts only the password. TACACS+ uses TCP 49, separates authentication, authorization and accounting, and encrypts the whole payload, which makes it the usual choice for administrator access to network gear. Among older remote authentication protocols, PAP sends passwords in cleartext and CHAP uses a challenge and hashed response, so CHAP is the better of the two.</p>
<p>Administrative functions should go through a hardened jump box or privileged access management system, over SSH with key-based or MFA login, ideally on an out-of-band network.</p>
<p>Third-party connectivity includes telecom carriers, managed service providers and hardware support vendors who need remote access to equipment. Give them dedicated, logged and time-limited access to only the systems they support, never a general VPN account on your internal network. Document the connection in an interconnection security agreement (ISA), as NIST SP 800-47 describes, backed by contract terms and SLAs. Using two carriers with physically diverse paths avoids a single point of failure.</p>
<p>Data communications links you don’t own need the same thinking. A backhaul network carries traffic from remote sites, branch offices or cell towers back to the core, often over a carrier’s infrastructure. Satellite links reach places cables can’t but add high latency and broadcast over a wide area. Treat both as untrusted transport, encrypt everything that crosses them with IPsec or TLS, and plan for an outage with a backup path.</p>

<h2>Which network attacks show up on the CISSP exam?</h2>
<p>Most network attack questions ask you to recognize an attack from a short description and pick its countermeasure.</p>
<table>
<thead><tr><th>Attack</th><th>How it works</th><th>Main countermeasure</th></tr></thead>
<tbody>
<tr><td>SYN flood</td><td>Sends many SYNs and never completes the three-way handshake, filling the half-open connection table</td><td>SYN cookies, rate limiting, upstream DDoS filtering</td></tr>
<tr><td>Smurf</td><td>Spoofed ICMP echo requests sent to a broadcast address so every host replies to the victim</td><td>Disable directed broadcasts, ingress filtering</td></tr>
<tr><td>Fraggle</td><td>Same idea as smurf but with UDP</td><td>Disable directed broadcasts, block unneeded UDP services</td></tr>
<tr><td>Teardrop</td><td>Overlapping IP fragments crash the reassembly code</td><td>Patching</td></tr>
<tr><td>ARP poisoning</td><td>Fake ARP replies map the attacker’s MAC to another host’s IP for man-in-the-middle</td><td>Dynamic ARP Inspection, static ARP entries for critical hosts</td></tr>
<tr><td>MAC flooding</td><td>Overflows the switch CAM table so it floods frames out all ports like a hub</td><td>Port security limiting MAC addresses per port</td></tr>
<tr><td>DNS cache poisoning</td><td>Forged responses insert false records into a resolver’s cache</td><td>DNSSEC, source port randomization</td></tr>
<tr><td>VLAN hopping</td><td>Switch spoofing (negotiating a trunk) or double tagging to reach another VLAN</td><td>Disable auto trunking, set the native VLAN to an unused ID, tag the native VLAN</td></tr>
<tr><td>DNS amplification</td><td>Small spoofed queries produce large responses aimed at the victim</td><td>Disable open resolvers, BCP 38 filtering</td></tr>
</tbody>
</table>
<p>When you can’t remember a specific fix, sort the attack first. Interception attacks such as ARP poisoning usually fall to encryption and strong authentication, and availability attacks such as floods usually fall to redundancy and upstream filtering.</p>`,
    },
    {
      id: 'exam-tips',
      label: 'Exam Tips',
      html: `
<h2>What are the most common Domain 4 mistakes?</h2>
<ul>
<li>Mixing up AH and ESP. If the question needs confidentiality, AH is wrong every time.</li>
<li>Choosing transport mode for a site-to-site VPN. Gateway to gateway means tunnel mode.</li>
<li>Confusing bandwidth with throughput, or latency with jitter. Choppy calls point to jitter.</li>
<li>Putting ARP or switches on layer 3. Switches and frames are layer 2, routers and packets are layer 3.</li>
<li>Forgetting that IPv6 has no broadcast. Any answer that relies on IPv6 broadcast is wrong.</li>
<li>Picking RADIUS when the question wants full payload encryption or separate AAA functions. That’s TACACS+.</li>
<li>Assuming a perimeter firewall stops lateral movement. East-west traffic needs internal segmentation.</li>
</ul>

<h2>How does ISC2 frame network security questions?</h2>
<p>Domain 4 questions are technical on the surface but still about choosing the best design. When two answers both work, ISC2 usually prefers the one that removes a risk entirely over one that adds monitoring, and the one that uses an open standard over a proprietary trick. Replacing Telnet with SSH beats logging Telnet sessions, and segmenting a network usually beats adding another IDS sensor to watch it.</p>
<p>Watch for layer clues. If a question says “frame,” think layer 2 and switches. If it says “packet,” think layer 3 and routers. If it mentions a specific URL or SQL string, the control has to work at layer 7. Also read for scope. A question about protecting the management plane wants out-of-band management, MFA and SSH, not a bigger firewall at the edge.</p>
<p>Finally, don’t overthink vendor features. The exam is vendor neutral. If you catch yourself thinking “on my platform that works differently,” go back to the textbook answer.</p>

<h2>Which Domain 4 facts need exact memorization?</h2>
<ul>
<li>The seven OSI layers in order, with the PDU for layers 1 to 4 (bits, frames, packets, segments)</li>
<li>The port table, especially 20/21, 22, 23, 25, 53, 67/68, 80, 88, 110, 123, 143, 161/162, 389, 443, 445, 636 and 3389</li>
<li>AH is IP protocol 51 with no encryption, ESP is IP protocol 50 with encryption</li>
<li>IKE runs on UDP 500, NAT traversal on UDP 4500</li>
<li>IPv4 is 32 bits, IPv6 is 128 bits, and IPv6 has no broadcast</li>
<li>RFC 1918 ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16</li>
<li>WPA2 uses AES-CCMP and PSK, WPA3 uses SAE and requires protected management frames</li>
<li>802.1X roles: supplicant, authenticator, authentication server</li>
<li>RADIUS on UDP 1812/1813 encrypts only the password, TACACS+ on TCP 49 encrypts the whole payload</li>
</ul>`,
    },
    {
      id: 'practice',
      label: 'Practice Questions',
      html: `
<h2>Domain 4 practice questions</h2>
<p>Try each one before opening the answer. These are written for this course in the style of the exam.</p>

<div class="question">
<p><strong>1.</strong> A company is connecting two offices across the internet and wants to encrypt all traffic between them and hide the internal IP addresses of each site. Which IPsec configuration fits best?</p>
<ol type="A"><li>AH in transport mode</li><li>AH in tunnel mode</li><li>ESP in tunnel mode</li><li>ESP in transport mode</li></ol>
<details><summary>Show answer</summary><p>C. ESP provides encryption, and tunnel mode wraps the whole original packet in a new header, which hides internal addresses between gateways. ESP in transport mode also encrypts, but it keeps the original IP header and is meant for host-to-host links.</p></details>
</div>

<div class="question">
<p><strong>2.</strong> Users complain that VoIP calls sound choppy even though the link has plenty of spare bandwidth. Which metric should the network team investigate FIRST?</p>
<ol type="A"><li>Jitter</li><li>Bandwidth</li><li>Signal-to-noise ratio on the copper links</li><li>Throughput of file transfers</li></ol>
<details><summary>Show answer</summary><p>A. Jitter, the variation in packet delay, is what breaks up real-time voice. The question already rules out bandwidth by saying the link has spare capacity.</p></details>
</div>

<div class="question">
<p><strong>3.</strong> A network engineer assigns the subnet 192.168.10.0/26 to a lab. How many usable host addresses does it provide?</p>
<ol type="A"><li>30</li><li>62</li><li>64</li><li>126</li></ol>
<details><summary>Show answer</summary><p>B. A /26 leaves 6 host bits. 2 to the power of 6 is 64, minus the network and broadcast addresses gives 62. Option C forgets to subtract those two reserved addresses.</p></details>
</div>

<div class="question">
<p><strong>4.</strong> A penetration tester reaches a restricted VLAN by sending frames with two 802.1Q tags. What is the BEST way to prevent this?</p>
<ol type="A"><li>Enable port security to limit MAC addresses per port</li><li>Deploy Dynamic ARP Inspection</li><li>Add an IDS sensor to the restricted VLAN</li><li>Set trunk native VLANs to an unused VLAN ID and disable automatic trunk negotiation</li></ol>
<details><summary>Show answer</summary><p>D. Double tagging works because the outer tag matches the native VLAN, so moving the native VLAN to an unused ID and turning off auto trunking blocks VLAN hopping. Port security is a real switch defense, but it targets MAC flooding, not tag manipulation.</p></details>
</div>

<div class="question">
<p><strong>5.</strong> A hardware vendor needs remote access to maintain a storage array in your data center. What should the security manager do FIRST to support this?</p>
<ol type="A"><li>Define a dedicated, logged connection limited to the array, with MFA and an agreement covering the vendor’s responsibilities</li><li>Create a standard employee VPN account for the vendor</li><li>Open RDP on the firewall to the vendor’s office IP address</li><li>Ask the vendor to send its staff on site for every task</li></ol>
<details><summary>Show answer</summary><p>A. Third-party access should be scoped to only what the vendor supports, monitored and governed by an agreement. A standard VPN account is tempting because it’s easy, but it gives a third party broad access to the internal network.</p></details>
</div>

<div class="question">
<p><strong>6.</strong> At which OSI layer does a switch forward frames based on MAC addresses?</p>
<ol type="A"><li>Layer 1</li><li>Layer 3</li><li>Layer 2</li><li>Layer 4</li></ol>
<details><summary>Show answer</summary><p>C. Frames and MAC addresses belong to the Data Link layer. Layer 3 switches do exist, but they route packets by IP address, not frames by MAC.</p></details>
</div>

<div class="question">
<p><strong>7.</strong> A small office uses WPA2-Personal with a shared passphrase. The owner is worried that an attacker could capture the handshake and crack the passphrase offline. What is the BEST improvement?</p>
<ol type="A"><li>Hide the SSID</li><li>Move to WPA3-Personal with SAE</li><li>Enable MAC address filtering</li><li>Switch from AES-CCMP to TKIP</li></ol>
<details><summary>Show answer</summary><p>B. SAE replaces the PSK handshake and resists offline dictionary attacks. Hiding the SSID sounds protective but the network name still appears in probe traffic, so it does nothing against handshake capture.</p></details>
</div>

<div class="question">
<p><strong>8.</strong> A web server is overwhelmed by half-open TCP connections from thousands of spoofed addresses. Which countermeasure directly addresses this attack?</p>
<ol type="A"><li>DNSSEC</li><li>Port security on access switches</li><li>Disabling directed broadcasts</li><li>SYN cookies</li></ol>
<details><summary>Show answer</summary><p>D. This is a SYN flood, and SYN cookies let the server avoid storing state until the handshake completes. Disabling directed broadcasts is also a DoS defense, but it stops smurf and fraggle attacks.</p></details>
</div>

<div class="question">
<p><strong>9.</strong> An attacker who compromised one virtual machine moved laterally to other VMs on the same hypervisor without passing through the perimeter firewall. What is the BEST control to add?</p>
<ol type="A"><li>A larger perimeter firewall with more throughput</li><li>An additional internet service provider</li><li>Micro-segmentation with a distributed firewall enforcing policy per workload</li><li>A content distribution network</li></ol>
<details><summary>Show answer</summary><p>C. The attack moved east-west, which a perimeter device never sees, so policy needs to sit next to each workload. A bigger perimeter firewall still inspects only north-south traffic.</p></details>
</div>

<div class="question">
<p><strong>10.</strong> Why does IPsec Authentication Header (AH) fail when traffic passes through a NAT device?</p>
<ol type="A"><li>NAT changes IP header fields that AH includes in its integrity check</li><li>AH encrypts the IP header, so NAT can’t read it</li><li>AH runs only over TCP, and NAT rewrites TCP ports</li><li>NAT devices block IP protocol 50</li></ol>
<details><summary>Show answer</summary><p>A. AH authenticates most of the outer IP header, so when NAT rewrites the address the integrity check fails. Option B fails because AH doesn’t encrypt anything, and protocol 50 in option D is ESP, not AH.</p></details>
</div>

<div class="question">
<p><strong>11.</strong> During 802.1X authentication, a laptop is found to be missing several critical patches. What should the NAC system do FIRST?</p>
<ol type="A"><li>Grant full access and send an alert to the help desk</li><li>Place the device in a quarantine or remediation VLAN</li><li>Permanently block the device’s MAC address</li><li>Disable the switch port for all users</li></ol>
<details><summary>Show answer</summary><p>B. Pre-admission NAC sends noncompliant devices to a restricted network where they can be patched before joining production. Alerting the help desk while granting full access is tempting, but it lets a vulnerable device onto the network first.</p></details>
</div>

<div class="question">
<p><strong>12.</strong> What is the defining characteristic of software-defined networking (SDN)?</p>
<ol type="A"><li>It replaces Ethernet with InfiniBand</li><li>It encrypts all traffic by default</li><li>It removes the need for a management plane</li><li>It separates the control plane from the data plane and centralizes control in a controller</li></ol>
<details><summary>Show answer</summary><p>D. SDN moves routing decisions to a central controller while devices keep forwarding traffic. Option C is tempting because SDN changes how devices are managed, but administrators still need a management plane, and it now includes a high-value controller.</p></details>
</div>

<div class="question">
<p><strong>13.</strong> An audit finds that administrators manage core routers using Telnet over the production network. What is the BEST recommendation?</p>
<ol type="A"><li>Log all Telnet sessions to a central syslog server</li><li>Move Telnet to a nonstandard port</li><li>Replace Telnet with SSH and move device management to an out-of-band network</li><li>Add an IDS signature for Telnet password guessing</li></ol>
<details><summary>Show answer</summary><p>C. SSH removes the cleartext credential risk and out-of-band management isolates the management plane. Logging sessions adds visibility, but the passwords still cross the network in cleartext.</p></details>
</div>

<div class="question">
<p><strong>14.</strong> A network team wants an AAA protocol for administrator access to switches that encrypts the entire payload and separates authentication from authorization. Which protocol fits?</p>
<ol type="A"><li>TACACS+</li><li>RADIUS</li><li>PAP</li><li>LDAP</li></ol>
<details><summary>Show answer</summary><p>A. TACACS+ runs on TCP 49, encrypts the whole body and keeps authentication, authorization and accounting separate. RADIUS is the tempting answer since it’s also AAA, but it encrypts only the password and combines authentication with authorization.</p></details>
</div>

<div class="question">
<p><strong>15.</strong> Users of an internal DNS resolver are being sent to a fake banking site, and analysis shows forged records in the resolver’s cache. What is the BEST long-term defense?</p>
<ol type="A"><li>Increase the cache time to live for all records</li><li>Deploy DNSSEC validation</li><li>Move DNS from UDP 53 to TCP 53 only</li><li>Block ICMP at the perimeter</li></ol>
<details><summary>Show answer</summary><p>B. DNSSEC lets the resolver verify that records are signed by the authoritative zone, which defeats cache poisoning. Forcing TCP is tempting because it makes spoofing harder, but it doesn’t authenticate the data and breaks normal DNS behavior.</p></details>
</div>`,
    },
    {
      id: 'cheat-sheet',
      label: 'Cheat Sheet',
      html: `
<h2>Domain 4 cheat sheet</h2>
<table>
<tbody>
<tr><th>Exam weight</th><td>13%</td></tr>
<tr><th>OSI layers</th><td>Physical, Data Link, Network, Transport, Session, Presentation, Application</td></tr>
<tr><th>PDUs</th><td>Bits (1), frames (2), packets (3), segments or datagrams (4), data (5 to 7)</td></tr>
<tr><th>Key ports</th><td>FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, Kerberos 88, POP3 110, NTP 123, IMAP 143, SNMP 161/162, LDAP 389, HTTPS 443, SMB 445, LDAPS 636, RDP 3389</td></tr>
<tr><th>IPv4 vs IPv6</th><td>32-bit vs 128-bit, IPv6 has no broadcast and uses NDP instead of ARP</td></tr>
<tr><th>Private IPv4</th><td>10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16</td></tr>
<tr><th>AH</th><td>Protocol 51, integrity and authentication, no encryption, breaks with NAT</td></tr>
<tr><th>ESP</th><td>Protocol 50, encryption plus optional integrity</td></tr>
<tr><th>IPsec modes</th><td>Transport for host to host, tunnel for gateway to gateway</td></tr>
<tr><th>Firewall layers</th><td>Packet filter and stateful 3 and 4, circuit proxy 5, application proxy and WAF 7</td></tr>
<tr><th>Planes</th><td>Data forwards, control decides, management configures</td></tr>
<tr><th>Switching</th><td>Store-and-forward checks the whole frame, cut-through forwards after the destination MAC</td></tr>
<tr><th>WPA2 vs WPA3</th><td>PSK and AES-CCMP vs SAE, forward secrecy and required protected management frames</td></tr>
<tr><th>802.1X roles</th><td>Supplicant, authenticator, authentication server</td></tr>
<tr><th>RADIUS vs TACACS+</th><td>UDP 1812/1813, password only encrypted vs TCP 49, full payload encrypted</td></tr>
<tr><th>Traffic flows</th><td>North-south in and out, east-west internal and lateral</td></tr>
<tr><th>Attack fixes</th><td>SYN flood: SYN cookies. ARP poisoning: Dynamic ARP Inspection. DNS poisoning: DNSSEC. VLAN hopping: unused native VLAN, no auto trunking.</td></tr>
</tbody>
</table>`,
    },
  ],

  faq: [
    { q: 'What percentage of the CISSP exam is Domain 4?', a: 'Domain 4, Communication and Network Security, is 13% of the CISSP exam under the ISC2 outline effective April 2024. Three other domains share that same weight.' },
    { q: 'Do I need to memorize port numbers for the CISSP?', a: 'Yes, at least the common ones. Know ports like SSH 22, DNS 53, HTTPS 443, SMB 445, LDAPS 636 and RDP 3389, because they show up inside firewall and hardening scenarios.' },
    { q: 'Is CISSP Domain 4 too technical for non-network people?', a: 'It’s the most technical domain, but it stays at the fundamentals level. If you learn the OSI model, the main protocols and the comparison tables, you can handle it without hands-on network engineering experience.' },
    { q: 'What is the difference between AH and ESP in IPsec?', a: 'AH gives integrity and authentication but no encryption, and it breaks when traffic crosses NAT. ESP adds encryption, which is why nearly every real VPN uses ESP.' },
    { q: 'Which OSI layer do most CISSP questions focus on?', a: 'Layers 2, 3 and 7 come up most, since that’s where switches, routers and application firewalls live. Learn the device and PDU at each layer and many questions become simple placement problems.' },
  ],
};
