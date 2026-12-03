/* Simplified architecture diagrams (SVG, animated flows). Illustrative — adjust labels to match your exact implementation. */

type N = { x: number; y: number; w: number; h: number; label: string; sub?: string; c?: string; dashed?: boolean }

function Node({ x, y, w, h, label, sub, c = '#477BFF', dashed }: N) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} fill="#0D1424" stroke={c} strokeOpacity={0.75} strokeDasharray={dashed ? '4 4' : undefined} />
      <rect x={x} y={y} width={3} height={h} rx={1.5} fill={c} />
      <text x={x + w / 2 + 1} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} textAnchor="middle" fill="#F5F7FA" fontSize="11" fontFamily="Inter, sans-serif" fontWeight={500}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2 + 1} y={y + h / 2 + 12} textAnchor="middle" fill="#8A94A8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          {sub}
        </text>
      )}
    </g>
  )
}

function Flow({ d, c = '#00E5FF', o = 0.8 }: { d: string; c?: string; o?: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke={c} strokeOpacity={0.18} strokeWidth={1.2} />
      <path d={d} fill="none" stroke={c} strokeOpacity={o} strokeWidth={1.2} className="flow-line" />
    </g>
  )
}

function Zone({ x, y, w, h, label, c }: { x: number; y: number; w: number; h: number; label: string; c: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={c} fillOpacity={0.04} stroke={c} strokeOpacity={0.3} strokeDasharray="3 5" />
      <text x={x + 12} y={y + 16} fill={c} fontSize="8.5" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
        {label}
      </text>
    </g>
  )
}

export function PipelineDiagram() {
  const stages = [
    { l: 'Commit', s: 'protected flow', c: '#477BFF' },
    { l: 'Gitleaks', s: 'secrets', c: '#00E5FF' },
    { l: 'Build + JUnit', s: 'JaCoCo 71 %', c: '#477BFF' },
    { l: 'SonarQube', s: 'Quality Gate', c: '#00E5FF' },
    { l: 'Dependency', s: 'OWASP DC', c: '#00E5FF' },
    { l: 'Trivy', s: 'image scan', c: '#00E5FF' },
  ]
  return (
    <svg viewBox="0 0 600 340" className="h-full w-full" role="img" aria-label="Jenkins DevSecOps pipeline: commit, secret detection, build and tests, SonarQube quality gate, dependency check, image scan, then Kubernetes rolling update, smoke tests and automatic rollback">
      <Zone x={10} y={22} w={580} h={128} label="JENKINS · PIPELINE AS CODE · 15 STAGES" c="#00E5FF" />
      {stages.map((s, i) => (
        <g key={s.l}>
          <Node x={20 + i * 96} y={62} w={84} h={48} label={s.l} sub={s.s} c={s.c} />
          {i < stages.length - 1 && <Flow d={`M${104 + i * 96} 86 H${116 + i * 96}`} />}
        </g>
      ))}
      <text x={300} y={136} textAnchor="middle" fill="#8A94A8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">EVERY SECURITY STAGE IS BLOCKING</text>
      <Flow d="M550 110 V176 H470 V196" />
      <Zone x={10} y={170} w={580} h={156} label="KUBERNETES CLUSTER" c="#8067FF" />
      <Node x={400} y={200} w={140} h={48} label="Rolling update" sub="new version" c="#8067FF" />
      <Node x={230} y={200} w={130} h={48} label="Smoke tests" sub="post-deploy" c="#8067FF" />
      <Flow d="M400 224 H360" c="#8067FF" />
      <Node x={40} y={200} w={150} h={48} label="Live ✓" sub="tests pass" c="#00E5FF" />
      <Flow d="M230 224 H190" c="#00E5FF" />
      <Node x={230} y={268} w={130} h={40} label="Automatic rollback" sub="tests fail" c="#ff6b8a" dashed />
      <Flow d="M295 248 V268" c="#ff6b8a" />
      <text x={470} y={296} textAnchor="middle" fill="#00E5FF" fontSize="13" fontFamily="Sora, sans-serif" fontWeight={600}>70 → 0</text>
      <text x={470} y={310} textAnchor="middle" fill="#8A94A8" fontSize="8" fontFamily="JetBrains Mono, monospace">CRITICAL + HIGH VULNS</text>
    </svg>
  )
}

export function MedLinkDiagram() {
  return (
    <svg viewBox="0 0 600 340" className="h-full w-full" role="img" aria-label="MedLink architecture: three clinics use a React front end through Nginx and a WAF, a Spring Boot backend secured by Keycloak, with audit log and anonymised statistics, deployed on AWS EC2 by a GitHub Actions DevSecOps chain">
      {['Clinic A', 'Clinic B', 'Clinic C'].map((c, i) => (
        <g key={c}>
          <Node x={14} y={40 + i * 56} w={92} h={40} label={c} c="#8A94A8" dashed />
          <Flow d={`M106 ${60 + i * 56} C126 ${60 + i * 56} 126 116 146 116`} c="#5FD0FF" o={0.6} />
        </g>
      ))}
      <Zone x={136} y={18} w={452} h={196} label="AWS EC2 · PRODUCTION v1.2.0" c="#5FD0FF" />
      <Node x={150} y={92} w={96} h={48} label="Nginx + WAF" sub="HTTPS" c="#00E5FF" />
      <Node x={266} y={44} w={110} h={44} label="React app" sub="UI" c="#5FD0FF" />
      <Node x={266} y={110} w={110} h={48} label="Spring Boot API" sub="backend" c="#477BFF" />
      <Flow d="M246 108 C256 108 256 66 266 66" />
      <Flow d="M246 124 H266" />
      <Node x={400} y={40} w={170} h={44} label="Keycloak" sub="RBAC · MFA TOTP · sessions" c="#8067FF" />
      <Node x={400} y={100} w={170} h={40} label="Audit log + API" sub="sensitive actions" c="#00E5FF" />
      <Node x={400} y={154} w={170} h={40} label="Anonymised stats" sub="export" c="#477BFF" />
      <Flow d="M376 126 C388 126 388 62 400 62" c="#8067FF" />
      <Flow d="M376 130 H400" c="#00E5FF" />
      <Flow d="M376 136 C388 136 388 174 400 174" c="#477BFF" />
      <Zone x={14} y={232} w={574} h={96} label="GITHUB ACTIONS · DEVSECOPS" c="#8067FF" />
      {[
        ['CodeQL', 'SAST'],
        ['OWASP ZAP', 'DAST'],
        ['Trivy', 'image scan'],
        ['Cosign', 'signed image'],
        ['Vault', 'secrets · OIDC'],
      ].map(([l, sb], i) => (
        <g key={l}>
          <Node x={28 + i * 112} y={262} w={98} h={44} label={l} sub={sb} c="#8067FF" />
          {i < 4 && <Flow d={`M${126 + i * 112} 284 H${140 + i * 112}`} c="#8067FF" />}
        </g>
      ))}
      <Flow d="M538 262 C560 240 560 230 560 214" c="#5FD0FF" o={0.6} />
    </svg>
  )
}

export function DatacenterDiagram() {
  return (
    <svg viewBox="0 0 600 340" className="h-full w-full" role="img" aria-label="Mini secure data center: edge firewall, DMZ, redundant core, segmented VLANs per building, monitoring and storage">
      <Node x={250} y={10} w={100} h={34} label="Internet" c="#8A94A8" dashed />
      <Node x={235} y={64} w={130} h={40} label="Edge firewall" sub="filtering · NAT" c="#00E5FF" />
      <Flow d="M300 44 V64" />
      <Zone x={420} y={54} w={165} h={70} label="DMZ" c="#00E5FF" />
      <Node x={436} y={76} w={134} h={36} label="Public services" c="#00E5FF" />
      <Flow d="M365 84 H436" />
      <Node x={190} y={128} w={100} h={40} label="Core A" sub="HA pair" c="#477BFF" />
      <Node x={310} y={128} w={100} h={40} label="Core B" sub="HA pair" c="#477BFF" />
      <Flow d="M290 148 H310" c="#477BFF" />
      <Flow d="M280 104 L250 128" c="#477BFF" />
      <Flow d="M320 104 L350 128" c="#477BFF" />
      <Zone x={14} y={196} w={572} h={132} label="SEGMENTED VLANS · ACL BETWEEN ZONES" c="#8067FF" />
      {[
        ['IT building', 'VLAN'],
        ['Technical bldg', 'VLAN'],
        ['Logistics bldg', 'VLAN'],
      ].map(([l, s], i) => (
        <g key={l}>
          <Node x={30 + i * 118} y={222} w={104} h={40} label={l} sub={s} c="#8067FF" />
          <Flow d={`M${82 + i * 118} 222 C${82 + i * 118} 190 300 196 300 168`} c="#8067FF" o={0.5} />
        </g>
      ))}
      <Node x={386} y={222} w={88} h={40} label="Zabbix" sub="availability" c="#00E5FF" />
      <Node x={484} y={222} w={88} h={40} label="Wazuh" sub="SIEM · alerts" c="#00E5FF" />
      <Node x={386} y={276} w={186} h={36} label="TrueNAS storage" c="#477BFF" />
      <Flow d="M430 222 C430 190 360 196 360 168" c="#00E5FF" o={0.5} />
      <Flow d="M528 222 C528 186 380 190 380 168" c="#00E5FF" o={0.5} />
      <text x={30} y={300} fill="#8A94A8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ZERO TRUST: DENY BY DEFAULT,</text>
      <text x={30} y={313} fill="#8A94A8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ALLOW ONLY REQUIRED FLOWS</text>
    </svg>
  )
}

export function BankingDiagram() {
  const svc = ['Accounts', 'Transactions', 'Cards', 'KYC']
  return (
    <svg viewBox="0 0 600 340" className="h-full w-full" role="img" aria-label="SentinelBank: Angular client, Spring Cloud Gateway with Keycloak, banking microservices with Eureka and Kafka, on OpenStack, monitored by a SOC with Wazuh, Snort on pfSense, Prometheus, Loki and Grafana">
      <Zone x={110} y={2} w={478} h={226} label="OPENSTACK PRIVATE CLOUD · MICROSTACK" c="#477BFF" />
      <Node x={12} y={96} w={88} h={48} label="Angular" sub="client" c="#00E5FF" />
      <Node x={124} y={96} w={104} h={48} label="Cloud Gateway" sub="single entry" c="#00E5FF" />
      <Flow d="M100 120 H124" />
      <Node x={124} y={36} w={104} h={40} label="Keycloak" sub="identity" c="#8067FF" />
      <Flow d="M176 96 V76" c="#8067FF" />
      <Node x={124} y={164} w={104} h={40} label="Eureka" sub="discovery" c="#8A94A8" />
      <Flow d="M176 144 V164" c="#8A94A8" o={0.6} />
      {svc.map((s, i) => (
        <g key={s}>
          <Node x={262} y={34 + i * 46} w={118} h={36} label={s === 'Accounts' ? 'Account ★' : s} sub={s === 'Accounts' ? 'my microservice' : 'service'} c={s === 'Accounts' ? '#00E5FF' : '#477BFF'} />
          <Flow d={`M228 120 C245 120 245 ${52 + i * 46} 262 ${52 + i * 46}`} c="#477BFF" />
        </g>
      ))}
      <Node x={410} y={88} w={164} h={60} label="Kafka" sub="events between services" c="#8067FF" />
      {[52, 98, 144, 190].map((y) => (
        <Flow key={y} d={`M380 ${y} C395 ${y} 395 118 410 118`} c="#8067FF" o={0.45} />
      ))}
      <Zone x={12} y={240} w={576} h={88} label="SOC · GNS3 NETWORK SEGMENTED IN VLANS (CISCO NX-OS · PFSENSE)" c="#00E5FF" />
      {[
        ['Wazuh', 'SIEM'],
        ['Snort', 'IDS on pfSense'],
        ['Prometheus', 'metrics'],
        ['Loki', 'logs'],
        ['Grafana', 'dashboards'],
      ].map(([l, sb], i) => (
        <Node key={l} x={26 + i * 112} y={268} w={98} h={44} label={l} sub={sb} c="#00E5FF" />
      ))}
    </svg>
  )
}

export function DevSecOpsDiagram() {
  return (
    <svg viewBox="0 0 600 340" className="h-full w-full" role="img" aria-label="Internship: threat analysis mapped to MITRE ATT&CK feeding an awareness platform of 22 sheets, plus application security tests and a GitLab CI/CD review">
      <Zone x={10} y={22} w={580} h={128} label="THREAT ANALYSIS & AWARENESS" c="#8067FF" />
      <Node x={30} y={64} w={150} h={50} label="Cyber threats" sub="analysis" c="#8067FF" />
      <Node x={225} y={64} w={150} h={50} label="MITRE ATT&CK" sub="technique mapping" c="#8067FF" />
      <Node x={420} y={64} w={150} h={50} label="Awareness platform" sub="22 sheets" c="#A592FF" />
      <Flow d="M180 89 H225" c="#8067FF" />
      <Flow d="M375 89 H420" c="#8067FF" />
      <Zone x={10} y={170} w={580} h={156} label="APPLICATION SECURITY TESTING" c="#00E5FF" />
      {[
        ['XSS', 'injection tests'],
        ['Access control', 'authorisation'],
        ['APIs', 'endpoint tests'],
      ].map(([l, sb], i) => (
        <Node key={l} x={30 + i * 150} y={210} w={130} h={46} label={l} sub={sb} c="#00E5FF" />
      ))}
      <Node x={480} y={204} w={96} h={58} label="GitLab CI/CD" sub="review" c="#477BFF" />
      <Node x={30} y={272} w={410} h={36} label="Pentest tooling — Nmap · Nikto · Swagger" c="#477BFF" dashed />
      <Flow d="M440 290 C470 290 528 290 528 262" c="#477BFF" o={0.6} />
      <text x={300} y={334} textAnchor="middle" fill="#8A94A8" fontSize="8" fontFamily="JetBrains Mono, monospace">INSIMPLO SARL · JUL–AUG 2026</text>
    </svg>
  )
}

export const diagrams = {
  pipeline: PipelineDiagram,
  medlink: MedLinkDiagram,
  datacenter: DatacenterDiagram,
  banking: BankingDiagram,
  devsecops: DevSecOpsDiagram,
}
