/**
 * All portfolio text lives here. Edit freely — no fake metrics, no invented results.
 * Skill levels are qualitative on purpose: adjust any level that does not match reality.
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
    id: 'cyber',
    title: 'Cybersecurity',
    short: 'SEC',
    color: '#00E5FF',
    blurb: 'Offensive testing to understand attacks, defensive monitoring to detect them.',
    skills: [
      { name: 'Penetration Testing', level: 'working', usedIn: 'DevSecOps internship' },
      { name: 'Vulnerability Assessment', level: 'applied', usedIn: 'DevSecOps internship' },
      { name: 'Burp Suite', level: 'working' },
      { name: 'Nmap', level: 'applied', usedIn: 'DevSecOps internship' },
      { name: 'OWASP', level: 'applied', usedIn: 'Auth & XSS testing' },
      { name: 'MITRE ATT&CK', level: 'applied', usedIn: 'Attack & malware analysis' },
      { name: 'Wazuh', level: 'applied', usedIn: 'Mini Secure Data Center' },
      { name: 'SIEM', level: 'working', usedIn: 'Mini Secure Data Center' },
      { name: 'Security Auditing', level: 'working' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    short: 'CLD',
    color: '#477BFF',
    blurb: 'Designing infrastructure that stays available, isolated and observable.',
    skills: [
      { name: 'AWS', level: 'working' },
      { name: 'Microsoft Azure', level: 'learning' },
      { name: 'Cloud Architecture', level: 'working' },
      { name: 'Virtualization', level: 'applied', usedIn: 'GNS3 / QEMU data center' },
      { name: 'Docker', level: 'applied', usedIn: 'Microservices & CI/CD' },
      { name: 'Kubernetes', level: 'learning' },
    ],
  },
  {
    id: 'net',
    title: 'Networking',
    short: 'NET',
    color: '#8067FF',
    blurb: 'Segmentation first: every flow should have a reason to exist.',
    skills: [
      { name: 'CCNA', level: 'applied', usedIn: 'Certified' },
      { name: 'GNS3', level: 'applied', usedIn: 'Mini Secure Data Center' },
      { name: 'VLAN', level: 'applied', usedIn: 'Mini Secure Data Center' },
      { name: 'VPN', level: 'working' },
      { name: 'Firewalls', level: 'applied', usedIn: 'DMZ architecture' },
      { name: 'ACL', level: 'applied', usedIn: 'Inter-VLAN filtering' },
      { name: 'Network Security', level: 'applied' },
      { name: 'DMZ', level: 'applied', usedIn: 'Mini Secure Data Center' },
    ],
  },
  {
    id: 'dev',
    title: 'DevSecOps & Development',
    short: 'DEV',
    color: '#7CF3FF',
    blurb: 'A software-engineering background, so security can be built into the pipeline.',
    skills: [
      { name: 'GitLab CI/CD', level: 'applied', usedIn: 'DevSecOps internship' },
      { name: 'Git', level: 'applied' },
      { name: 'Docker', level: 'applied' },
      { name: 'Linux', level: 'applied' },
      { name: 'Angular', level: 'applied', usedIn: 'SentinelBank' },
      { name: '.NET', level: 'working' },
      { name: 'Blazor', level: 'working' },
      { name: 'Python', level: 'working' },
    ],
  },
]

export type Project = {
  slug: string
  index: string
  title: string
  name: string
  tagline: string
  context: string
  period?: string
  highlights: string[]
  tech: string[]
  overview: string
  responsibilities: string[]
  challenges: { problem: string; solution: string }[]
  lessons: string[]
  diagram: 'banking' | 'datacenter' | 'devsecops'
  accent: string
  /** GitHub URL — leave undefined to hide the button (case study then offers "code on request"). */
  repo?: string
  /** Screenshots: put images in /public/projects/<slug>/ and list them here. Empty => gallery hidden. */
  screenshots?: { src: string; caption: string }[]
}

export const projects: Project[] = [
  {
    slug: 'sentinelbank',
    index: '01',
    name: 'SentinelBank',
    title: 'Secure E-Banking Microservices',
    tagline: 'A banking platform split into isolated services, with security designed in from the start.',
    context: 'Academic project',
    period: 'Since January 2026',
    highlights: ['Banking microservices', 'Backend security', 'Angular integration', 'Network simulation', 'Secure communication'],
    tech: ['Microservices', 'Angular', 'Docker', 'REST APIs', 'TLS', 'Network simulation'],
    overview:
      'SentinelBank is a secure e-banking platform built on a microservices architecture. Each banking capability runs as its own service behind a single entry point, and the Angular front end talks to the backend only through that entry point. The underlying network is simulated so that service communication can be secured and tested in a realistic topology.',
    responsibilities: [
      'Designing the decomposition of banking features into independent services',
      'Securing the backend: authentication, authorization and input validation on exposed endpoints',
      'Integrating the Angular client with the backend APIs',
      'Simulating the network layer and securing communication between components',
    ],
    challenges: [
      {
        problem: 'More services means more exposed endpoints and a larger attack surface.',
        solution: 'A single gateway as the only public entry point; internal services are not reachable directly from the client.',
      },
      {
        problem: 'Sensitive banking data travels between services.',
        solution: 'Encrypted communication between components and centralized authentication instead of per-service logins.',
      },
      {
        problem: 'Testing security in a realistic environment, not just on localhost.',
        solution: 'A simulated network topology to observe and control the flows between the front end, services and data stores.',
      },
    ],
    lessons: [
      'Security decisions are architecture decisions — they are cheaper on day one than after deployment.',
      'Microservices only help if service boundaries and trust boundaries are designed together.',
      'Front-end integration surfaces API design flaws early.',
    ],
    diagram: 'banking',
    accent: '#00E5FF',
  },
  {
    slug: 'mini-secure-data-center',
    index: '02',
    name: 'MiniDatacenter',
    title: 'Mini Secure Data Center',
    tagline: 'A segmented, highly available and monitored data center, simulated end-to-end in GNS3.',
    context: 'Academic project',
    period: 'Validated November 2026',
    highlights: ['VLAN segmentation', 'DMZ architecture', 'High availability', 'Zero Trust principles', 'Zabbix monitoring', 'Wazuh security monitoring', 'SSH brute-force detection'],
    tech: ['GNS3', 'QEMU', 'VLAN', 'ACL', 'Firewall / DMZ', 'Zabbix', 'Wazuh', 'TrueNAS'],
    overview:
      'Design and simulation of a secure, highly available data center in GNS3, built building by building (IT, technical and logistics). Traffic is segmented into VLANs, public-facing services sit in a DMZ, and the infrastructure is monitored on two levels: availability with Zabbix and security events with Wazuh — including detection of SSH brute-force attempts.',
    responsibilities: [
      'Logical architecture, VLAN segmentation and IP addressing plan',
      'Cabling design across the three buildings',
      'DMZ and firewall rules between zones, following Zero Trust principles',
      'Deploying and configuring TrueNAS storage',
      'Setting up Wazuh and validating SSH brute-force detection',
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
      'Simulation constraints force you to understand exactly which components each service depends on.',
    ],
    diagram: 'datacenter',
    accent: '#477BFF',
  },
  {
    slug: 'devsecops-internship',
    index: '03',
    name: 'Insimplo SARL',
    title: 'Cybersecurity & DevSecOps Internship',
    tagline: 'Hands-on security work in a professional environment, from attack analysis to pipeline security.',
    context: 'Internship — Insimplo SARL',
    period: 'July – August 2026',
    highlights: ['Cyberattack & malware analysis', 'MITRE ATT&CK mapping', 'Security awareness platform', 'Application security testing', 'Nmap, Swagger, Nikto', 'Authentication & XSS testing', 'GitLab CI/CD'],
    tech: ['MITRE ATT&CK', 'Nmap', 'Nikto', 'Swagger', 'OWASP', 'GitLab CI/CD', 'Docker'],
    overview:
      'A two-month internship combining threat analysis and application security. The work covered analysing cyberattacks and malware and mapping their techniques to MITRE ATT&CK, contributing to a security awareness platform, and testing web applications — reconnaissance, API review, authentication and XSS testing — within a GitLab CI/CD workflow.',
    responsibilities: [
      'Analysing cyberattacks and malware behaviour',
      'Mapping observed techniques to the MITRE ATT&CK framework',
      'Contributing to a security awareness platform',
      'Application security testing with Nmap, Nikto and Swagger',
      'Testing authentication mechanisms and XSS exposure',
      'Working with GitLab CI/CD pipelines',
    ],
    challenges: [
      {
        problem: 'Attack reports are hard to compare and act on in raw form.',
        solution: 'Using MITRE ATT&CK as a common vocabulary to map and compare techniques.',
      },
      {
        problem: 'APIs expose more than the user interface shows.',
        solution: 'Reviewing the Swagger documentation to enumerate endpoints before testing them.',
      },
      {
        problem: 'Security checks that run once are forgotten.',
        solution: 'Approaching testing as part of the CI/CD workflow rather than a one-off audit.',
      },
    ],
    lessons: [
      'Working in a professional team: scope, documentation and reporting matter as much as findings.',
      'Understanding the attacker’s techniques makes defensive work more precise.',
      'Security has to fit the developers’ workflow to be adopted.',
    ],
    diagram: 'devsecops',
    accent: '#8067FF',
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
    text: 'Final year 2026–2027. Network security, cloud architecture, DevSecOps, digital forensics, data center design.',
  },
  {
    period: 'Jul — Aug 2026',
    title: 'Cybersecurity & DevSecOps Intern',
    org: 'Insimplo SARL',
    place: 'Tunisia',
    kind: 'experience',
    text: 'Attack & malware analysis, MITRE ATT&CK mapping, application security testing, GitLab CI/CD.',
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
]

export const lookingFor = [
  'Final Year Project Internship (PFE)',
  'Cybersecurity Internship',
  'Cloud Security Internship',
  'Network Security Internship',
  'DevSecOps Internship',
]

export const languages = ['Arabic', 'French', 'English', 'Turkish']
