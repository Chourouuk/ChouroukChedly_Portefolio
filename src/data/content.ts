/**
 * All portfolio text lives here, based on the CV (December 2026).
 * No invented metrics: every figure below comes from the CV.
 * Skill levels are qualitative: adjust any level that does not match reality.
 */

export type Level = 'applied' | 'working' | 'learning'

export const levelLabel: Record<Level, string> = {
  applied: 'Applied in projects',
  working: 'Working knowledge',
  learning: 'Learning',
}

export type Skill = { name: string; level: Level; usedIn?: string }
export type SkillCategory = {
  id: string
  title: string
  short: string
  color: string
  blurb: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'soc',
    title: 'Security & SOC',
    short: 'SOC',
    color: '#00E5FF',
    blurb: 'Detect, analyse, test: from SIEM alerts to application security testing.',
    skills: [
      { name: 'Wazuh (SIEM)', level: 'applied', usedIn: 'SentinelBank · Mini Data Center' },
      { name: 'Snort (IDS)', level: 'applied', usedIn: 'SentinelBank SOC' },
      { name: 'pfSense', level: 'applied', usedIn: 'SentinelBank' },
      { name: 'Zabbix', level: 'applied', usedIn: 'Mini Data Center' },
      { name: 'MITRE ATT&CK', level: 'applied', usedIn: 'Insimplo internship' },
      { name: 'OWASP Top 10', level: 'applied', usedIn: 'XSS, access control & API tests' },
      { name: 'Nmap', level: 'applied', usedIn: 'Insimplo internship' },
      { name: 'Wireshark', level: 'working' },
      { name: 'STRIDE', level: 'working' },
    ],
  },
  {
    id: 'devsecops',
    title: 'DevSecOps',
    short: 'DSO',
    color: '#7CF3FF',
    blurb: 'Security as blocking pipeline stages, not a report nobody reads.',
    skills: [
      { name: 'Jenkins (Pipeline as Code)', level: 'applied', usedIn: 'Dolce Candela' },
      { name: 'GitHub Actions', level: 'applied', usedIn: 'MedLink' },
      { name: 'GitLab CI', level: 'applied', usedIn: 'Insimplo internship' },
      { name: 'SonarQube', level: 'applied', usedIn: 'Dolce Candela' },
      { name: 'Trivy', level: 'applied', usedIn: 'Dolce Candela · MedLink' },
      { name: 'CodeQL', level: 'applied', usedIn: 'MedLink' },
      { name: 'OWASP Dependency-Check', level: 'applied', usedIn: 'Dolce Candela' },
      { name: 'Gitleaks', level: 'applied', usedIn: 'Dolce Candela' },
      { name: 'Cosign', level: 'applied', usedIn: 'MedLink' },
      { name: 'OWASP ZAP', level: 'applied', usedIn: 'MedLink' },
      { name: 'Nexus', level: 'working' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Containers',
    short: 'CLD',
    color: '#477BFF',
    blurb: 'From a private OpenStack cloud to production on AWS and Kubernetes.',
    skills: [
      { name: 'AWS (EC2)', level: 'applied', usedIn: 'MedLink in production' },
      { name: 'Kubernetes', level: 'applied', usedIn: 'Dolce Candela' },
      { name: 'Docker', level: 'applied' },
      { name: 'OpenStack', level: 'applied', usedIn: 'SentinelBank (MicroStack)' },
      { name: 'Prometheus', level: 'applied', usedIn: 'SentinelBank' },
      { name: 'Grafana', level: 'applied', usedIn: 'SentinelBank' },
      { name: 'Loki', level: 'applied', usedIn: 'SentinelBank' },
      { name: 'Nginx + WAF', level: 'applied', usedIn: 'MedLink' },
      { name: 'VMware', level: 'working' },
      { name: 'Vagrant', level: 'working' },
    ],
  },
  {
    id: 'net',
    title: 'Networking',
    short: 'NET',
    color: '#8067FF',
    blurb: 'Segmentation first: every flow should have a reason to exist.',
    skills: [
      { name: 'VLAN', level: 'applied', usedIn: 'Mini Data Center · SentinelBank' },
      { name: 'DMZ', level: 'applied', usedIn: 'Mini Data Center' },
      { name: 'Firewalls', level: 'applied' },
      { name: 'ACL', level: 'applied' },
      { name: 'VPN', level: 'working' },
      { name: 'Redundancy', level: 'applied', usedIn: 'Mini Data Center' },
      { name: 'Zero Trust', level: 'applied', usedIn: 'Mini Data Center' },
      { name: 'Cisco (CCNA)', level: 'applied', usedIn: 'Certified' },
      { name: 'GNS3', level: 'applied' },
    ],
  },
  {
    id: 'iam',
    title: 'Identity & Access',
    short: 'IAM',
    color: '#5FD0FF',
    blurb: 'Who can do what — and what happens when the identity provider goes down.',
    skills: [
      { name: 'Keycloak', level: 'applied', usedIn: 'MedLink · SentinelBank' },
      { name: 'MFA (TOTP)', level: 'applied', usedIn: 'MedLink' },
      { name: 'RBAC', level: 'applied', usedIn: 'MedLink' },
      { name: 'HashiCorp Vault', level: 'applied', usedIn: 'MedLink (OIDC)' },
      { name: 'JWT', level: 'applied' },
      { name: 'AES-256 encryption', level: 'applied', usedIn: 'MedLink' },
    ],
  },
  {
    id: 'dev',
    title: 'Systems & Development',
    short: 'DEV',
    color: '#A592FF',
    blurb: 'A software-engineering degree first — I read the code I secure.',
    skills: [
      { name: 'Linux', level: 'applied' },
      { name: 'Windows', level: 'working' },
      { name: 'Java / Spring Boot', level: 'applied', usedIn: 'MedLink · SentinelBank · Dolce Candela' },
      { name: 'JUnit', level: 'applied', usedIn: 'Dolce Candela' },
      { name: 'React', level: 'applied', usedIn: 'MedLink' },
      { name: 'Angular', level: 'applied', usedIn: 'SentinelBank' },
      { name: 'Kafka', level: 'applied', usedIn: 'SentinelBank' },
      { name: 'Python', level: 'working' },
      { name: 'Bash', level: 'working' },
      { name: 'SQL · PostgreSQL · MongoDB', level: 'working' },
      { name: 'Git · Scrum', level: 'applied' },
    ],
  },
]

export type DiagramId = 'pipeline' | 'medlink' | 'datacenter' | 'banking' | 'devsecops'

export type Project = {
  slug: string
  index: string
  title: string
  name: string
  tagline: string
  context: string
  period?: string
  team?: string
  highlights: string[]
  /** Figures stated on the CV — shown as "key results". */
  results?: { value: string; label: string }[]
  tech: string[]
  overview: string
  responsibilities: string[]
  challenges: { problem: string; solution: string }[]
  lessons: string[]
  diagram: DiagramId
  accent: string
  /** GitHub URL — leave undefined to hide the button (case study then offers "documentation on request"). */
  repo?: string
  /** Screenshots: put images in /public/projects/<slug>/ and list them here. Empty => gallery hidden. */
  screenshots?: { src: string; caption: string }[]
}

export const projects: Project[] = [
  {
    slug: 'dolce-candela-devsecops',
    index: '01',
    name: 'Dolce Candela',
    title: 'DevSecOps Pipeline — From Commit to Kubernetes',
    tagline: 'A 15-stage Jenkins pipeline where security checks are blocking, and a failed release rolls itself back.',
    context: 'Academic project',
    period: 'Nov – Dec 2026',
    team: 'Team of 3',
    highlights: ['15-stage Jenkins pipeline', 'Kubernetes rolling update', 'Automatic rollback', 'Blocking security gates', 'Protected Git flow'],
    results: [
      { value: '70 → 0', label: 'critical & high vulnerabilities' },
      { value: '15', label: 'pipeline stages' },
      { value: '71 %', label: 'JaCoCo test coverage' },
      { value: '21', label: 'reviewed pull requests' },
    ],
    tech: ['Jenkins', 'Kubernetes', 'Docker', 'Spring Boot', 'JUnit', 'JaCoCo', 'SonarQube', 'Gitleaks', 'OWASP Dependency-Check', 'Trivy'],
    overview:
      'A complete CI/CD chain for the Dolce Candela application, from the developer’s commit to a Kubernetes cluster. The Jenkins pipeline (Pipeline as Code) runs 15 stages: build, tests, security analysis, image scanning, then a rolling-update deployment followed by smoke tests — and an automatic rollback if they fail. Security is integrated and blocking: secrets detection, a SonarQube Quality Gate, dependency analysis and container scanning can all stop a release.',
    responsibilities: [
      'Designing the 15-stage Jenkins pipeline as code',
      'Integrating blocking security gates: Gitleaks, SonarQube Quality Gate, OWASP Dependency-Check, Trivy',
      'Kubernetes deployment with rolling update, smoke tests and automatic rollback',
      'Spring Boot backend with 29 JUnit tests and JaCoCo coverage reporting',
      'Working in a protected Git flow: 21 pull requests reviewed before merging',
    ],
    challenges: [
      {
        problem: 'Security scans that only warn are ignored, and vulnerable images still reach production.',
        solution: 'Every security stage is a gate: a leaked secret, a failed Quality Gate or a critical CVE stops the pipeline.',
      },
      {
        problem: 'Reaching zero critical and high vulnerabilities in the dependencies and image.',
        solution: 'Using the Dependency-Check and Trivy reports to upgrade or replace components — from 70 critical and high findings to 0.',
      },
      {
        problem: 'A deployment can pass every test and still break in the cluster.',
        solution: 'Smoke tests after each rolling update, with an automatic rollback to the previous version if they fail.',
      },
    ],
    lessons: [
      'A security tool only protects you when it is allowed to fail the build.',
      'Rollback is a feature: designing it upfront makes deployments calm.',
      'Code review and protected branches are security controls too.',
    ],
    diagram: 'pipeline',
    accent: '#00E5FF',
  },
  {
    slug: 'medlink',
    index: '02',
    name: 'MedLink',
    title: 'Secure Multi-Clinic Health Portal — In Production on AWS',
    tagline: 'A Spring Boot / React portal for 3 clinics, released to production on AWS with a full DevSecOps chain.',
    context: 'Academic project — production release v1.2.0',
    period: 'Sep – Nov 2026',
    team: 'Team of 6 · Scrum, 5 sprints',
    highlights: ['Production on AWS EC2', 'Keycloak RBAC', 'Audit log & API', 'Signed images (Cosign)', 'Secrets in Vault (OIDC)'],
    results: [
      { value: 'v1.2.0', label: 'released to production on AWS' },
      { value: '3', label: 'clinics served by one portal' },
      { value: '5', label: 'Scrum sprints · team of 6' },
    ],
    tech: ['Spring Boot', 'React', 'Keycloak', 'AWS EC2', 'GitHub Actions', 'CodeQL', 'OWASP ZAP', 'Trivy', 'Cosign', 'HashiCorp Vault'],
    overview:
      'MedLink is a secure health portal shared by three clinics, built with Spring Boot and React and released to production (v1.2.0) on AWS EC2 by a team of six working in Scrum. I worked on identity and account management with Keycloak, on the audit trail of sensitive actions, and on the DevSecOps chain that builds, analyses, signs and ships the application.',
    responsibilities: [
      'Keycloak account management: RBAC, activation, deactivation with session termination',
      'Keeping account management reliable even when Keycloak is unavailable',
      'Audit log of sensitive actions and its API',
      'Export of anonymised statistics, React screens and scenario testing',
      'DevSecOps with GitHub Actions: CodeQL, OWASP ZAP, Trivy, signed image (Cosign), secrets in Vault via OIDC',
    ],
    challenges: [
      {
        problem: 'Deactivating an account must take effect immediately, not when the token expires.',
        solution: 'Deactivation also terminates the user’s active Keycloak sessions.',
      },
      {
        problem: 'The portal depends on Keycloak, which can go down.',
        solution: 'Account management designed to stay consistent and reliable even when Keycloak is unavailable.',
      },
      {
        problem: 'Health data: every sensitive action must be traceable, while statistics must not expose patients.',
        solution: 'A dedicated audit log with its own API, and statistics exported in anonymised form.',
      },
      {
        problem: 'Secrets and images must be trustworthy from CI to production.',
        solution: 'Secrets fetched from Vault via OIDC instead of being stored in the pipeline, and images signed with Cosign.',
      },
    ],
    lessons: [
      'Production changes everything: logs, failures and rollbacks become real.',
      'Identity is the core of a health application’s security model.',
      'In a team of six, clear sprint goals matter as much as code.',
    ],
    diagram: 'medlink',
    accent: '#5FD0FF',
  },
  {
    slug: 'mini-secure-data-center',
    index: '03',
    name: 'MiniDatacenter',
    title: 'Secure & Redundant Mini Data Center',
    tagline: 'A segmented, redundant and monitored data center across 3 buildings, simulated end-to-end in GNS3.',
    context: 'Academic project',
    period: 'Sep – Nov 2026',
    highlights: ['3-building architecture', 'VLAN · DMZ · firewalls', 'Redundancy', 'Zero Trust', 'Zabbix + Wazuh SIEM', 'SSH brute-force detection'],
    tech: ['GNS3', 'QEMU', 'VLAN', 'ACL', 'Firewall / DMZ', 'Zabbix', 'Wazuh', 'TrueNAS'],
    overview:
      'Design and simulation of a secure, redundant data center in GNS3, built building by building (IT, technical and logistics). Traffic is segmented into VLANs, public-facing services sit in a DMZ behind firewalls, and the design follows Zero Trust principles. The infrastructure is monitored on two levels — availability with Zabbix and security with the Wazuh SIEM — and validated with resilience tests and SSH brute-force detection.',
    responsibilities: [
      'Logical architecture, VLAN segmentation and IP addressing plan',
      'Cabling design across the three buildings',
      'DMZ, firewall rules and redundancy, following Zero Trust principles',
      'Deploying and configuring TrueNAS storage',
      'Zabbix and Wazuh monitoring, resilience tests and SSH brute-force detection',
    ],
    challenges: [
      {
        problem: 'A flat network lets one compromised host reach everything.',
        solution: 'Per-building and per-function VLANs with ACLs, so each zone only accepts the flows it needs.',
      },
      {
        problem: 'Public services must be reachable without exposing the internal network.',
        solution: 'A dedicated DMZ between the edge firewall and the internal zones.',
      },
      {
        problem: 'Running a full data center simulation on limited RAM.',
        solution: 'Testing scenario by scenario, starting only the nodes each test requires.',
      },
      {
        problem: 'Knowing that an attack is happening, not just that a server is up.',
        solution: 'Separating availability monitoring (Zabbix) from security monitoring (Wazuh) and testing a real brute-force scenario.',
      },
    ],
    lessons: [
      'Segmentation is the cheapest security control — and the easiest to get wrong without an addressing plan.',
      'Monitoring only matters if alerts are tested against real attack scenarios.',
      'Redundancy has to be tested by actually breaking things.',
    ],
    diagram: 'datacenter',
    accent: '#477BFF',
  },
  {
    slug: 'sentinelbank',
    index: '04',
    name: 'SentinelBank',
    title: 'Secure E-Banking Platform — Microservices, Private Cloud & SOC',
    tagline: 'Banking microservices on a private OpenStack cloud, watched by a SOC built on Wazuh and Snort.',
    context: 'Academic project',
    period: 'Jan – Apr 2026',
    team: 'Team of 5 · Scrum',
    highlights: ['Spring Boot / Angular microservices', 'Keycloak · Gateway · Eureka · Kafka', 'Segmented GNS3 network', 'OpenStack private cloud', 'SOC: Wazuh + Snort'],
    tech: ['Spring Boot', 'Angular', 'Keycloak', 'Spring Cloud Gateway', 'Eureka', 'Kafka', 'Cisco NX-OS', 'pfSense', 'OpenStack (MicroStack)', 'Wazuh', 'Snort', 'Prometheus', 'Loki', 'Grafana'],
    overview:
      'SentinelBank is a secure e-banking platform built as Spring Boot / Angular microservices — accounts, transactions, cards and KYC — behind Spring Cloud Gateway, with Keycloak for identity, Eureka for service discovery and Kafka for messaging. The platform runs on a private OpenStack cloud (MicroStack) over a GNS3 network segmented into VLANs, and is monitored by a SOC combining the Wazuh SIEM with the Snort IDS on pfSense, plus Prometheus, Loki and Grafana.',
    responsibilities: [
      'Developing the Account microservice',
      'Integrating with Keycloak, Spring Cloud Gateway, Eureka and Kafka',
      'Segmented GNS3 network in VLANs (Cisco NX-OS, pfSense)',
      'Deployment on a private OpenStack cloud (MicroStack)',
      'SOC: Wazuh SIEM coupled with the Snort IDS on pfSense; monitoring with Prometheus, Loki and Grafana',
    ],
    challenges: [
      {
        problem: 'More services means more exposed endpoints and a larger attack surface.',
        solution: 'A single gateway as the public entry point, with centralised authentication through Keycloak.',
      },
      {
        problem: 'Banking services must stay decoupled but consistent.',
        solution: 'Service discovery with Eureka and asynchronous events with Kafka between microservices.',
      },
      {
        problem: 'Detecting attacks at both the host and the network level.',
        solution: 'Wazuh for host and log analysis, Snort on pfSense for network intrusion detection, metrics and logs in Grafana.',
      },
    ],
    lessons: [
      'Security decisions are architecture decisions — cheaper on day one than after deployment.',
      'A SOC needs both network and host visibility to tell a real story.',
      'Running on a private cloud teaches what managed cloud services usually hide.',
    ],
    diagram: 'banking',
    accent: '#8067FF',
  },
  {
    slug: 'devsecops-internship',
    index: '05',
    name: 'Insimplo SARL',
    title: 'Cybersecurity & DevSecOps Engineering Internship',
    tagline: 'Threat analysis mapped to MITRE ATT&CK, an awareness platform, and application security testing.',
    context: 'Internship — Insimplo SARL, Tunisia',
    period: 'Jul – Aug 2026',
    highlights: ['MITRE ATT&CK threat analysis', 'Awareness platform (22 sheets)', 'XSS · access control · API tests', 'GitLab CI/CD review'],
    results: [{ value: '22', label: 'awareness sheets created' }],
    tech: ['MITRE ATT&CK', 'OWASP', 'Nmap', 'Nikto', 'Swagger', 'GitLab CI/CD'],
    overview:
      'A two-month engineering internship combining threat analysis and application security. I analysed cyber threats using the MITRE ATT&CK framework and created a security awareness platform of 22 sheets. I also ran application security tests — XSS, access control and APIs — and reviewed a GitLab CI/CD chain with pentest tools.',
    responsibilities: [
      'Analysing cyber threats and mapping techniques to MITRE ATT&CK',
      'Creating a security awareness platform (22 sheets)',
      'Application security testing: XSS, access control, APIs',
      'Reviewing a GitLab CI/CD chain with pentest tools',
    ],
    challenges: [
      {
        problem: 'Threat reports are hard to compare and act on in raw form.',
        solution: 'Using MITRE ATT&CK as a common vocabulary to map and compare techniques.',
      },
      {
        problem: 'Security knowledge must reach non-specialists.',
        solution: 'Turning the analysis into 22 short, practical awareness sheets.',
      },
      {
        problem: 'APIs expose more than the user interface shows.',
        solution: 'Enumerating endpoints from the API documentation before testing access control on each one.',
      },
    ],
    lessons: [
      'Working in a professional team: scope, documentation and reporting matter as much as findings.',
      'Understanding the attacker’s techniques makes defensive work more precise.',
      'Security has to fit the developers’ workflow to be adopted.',
    ],
    diagram: 'devsecops',
    accent: '#A592FF',
  },
]

export type TimelineItem = { period: string; title: string; org: string; place?: string; kind: 'education' | 'experience'; text: string }

export const timeline: TimelineItem[] = [
  {
    period: '2024 — 2027',
    title: 'Engineering Degree — Cloud Computing & Cybersecurity',
    org: 'ESPRIM',
    place: 'Monastir, Tunisia',
    kind: 'education',
    text: 'Final year 2026–2027. Network security, cloud architecture, DevSecOps, SOC, digital forensics, data center design.',
  },
  {
    period: 'Jul — Aug 2026',
    title: 'Cybersecurity & DevSecOps Engineering Intern',
    org: 'Insimplo SARL',
    place: 'Tunisia',
    kind: 'experience',
    text: 'MITRE ATT&CK threat analysis, awareness platform (22 sheets), XSS / access control / API testing, GitLab CI/CD review.',
  },
  {
    period: 'Feb — May 2024',
    title: 'Bachelor’s Final Project — Full-Stack Developer',
    org: 'Supadata',
    place: 'Tunisia',
    kind: 'experience',
    text: 'Web application for managing digital business cards (Laravel, PHP, Bootstrap, UML).',
  },
  {
    period: '2021 — 2024',
    title: "Bachelor's Degree in Software Engineering",
    org: 'Faculty of Sciences of Sfax',
    place: 'Sfax, Tunisia',
    kind: 'education',
    text: 'Software engineering foundations: programming, databases, web development, software design.',
  },
]

export type Cert = { code: string; name: string; issuer: string; url: string }

/** Only certifications actually obtained. Replace each `url` with your verification link. */
export const certifications: Cert[] = [
  { code: 'CCNA', name: 'Cisco Certified Network Associate', issuer: 'Cisco', url: '#certifications' },
  { code: 'CRTOM', name: 'CRTOM', issuer: '', url: '#certifications' },
  { code: 'CPPS', name: 'CPPS', issuer: '', url: '#certifications' },
  { code: 'CCSC', name: 'CCSC', issuer: '', url: '#certifications' },
  { code: 'Cybersecurity', name: 'Microsoft & LinkedIn Learning (2025)', issuer: 'Microsoft · LinkedIn', url: '#certifications' },
]

export const achievements = [{ value: '2nd', label: 'place in a CTF competition' }]

export const lookingFor = [
  'Final Year Project Internship (PFE)',
  'SOC / Network Security Internship',
  'Pentest & Application Security Internship',
  'Cloud Security Internship',
  'DevSecOps Internship',
]

export const languages = ['Arabic (native)', 'French', 'English', 'Turkish']
