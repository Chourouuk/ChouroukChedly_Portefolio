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

export function BankingDiagram() {
  return (
    <svg viewBox="0 0 600 340" className="h-full w-full" role="img" aria-label="SentinelBank simplified architecture: Angular client, secured gateway, banking microservices and isolated data stores">
      <Zone x={150} y={24} w={430} h={300} label="INTERNAL NETWORK · SIMULATED" c="#477BFF" />
      <Node x={18} y={140} w={110} h={52} label="Angular client" sub="HTTPS" c="#00E5FF" />
      <Node x={176} y={140} w={110} h={52} label="API Gateway" sub="auth · routing" c="#00E5FF" />
      <Flow d="M128 166 H176" />
      <Node x={330} y={52} w={112} h={44} label="Auth service" sub="tokens" c="#8067FF" />
      <Node x={330} y={116} w={112} h={44} label="Accounts" sub="service" />
      <Node x={330} y={180} w={112} h={44} label="Transactions" sub="service" />
      <Node x={330} y={244} w={112} h={44} label="Notifications" sub="service" />
      {[74, 138, 202, 266].map((y) => (
        <Flow key={y} d={`M286 166 C308 166 308 ${y} 330 ${y}`} c="#477BFF" />
      ))}
      {[116, 180].map((y, i) => (
        <g key={y}>
          <Node x={482} y={y} w={84} h={44} label={i ? 'Tx DB' : 'Accounts DB'} c="#8A94A8" dashed />
          <Flow d={`M442 ${y + 22} H482`} c="#8067FF" o={0.6} />
        </g>
      ))}
      <text x={300} y={334} textAnchor="middle" fill="#8A94A8" fontSize="8" fontFamily="JetBrains Mono, monospace">SIMPLIFIED VIEW — ONE DATA STORE PER SERVICE · ENCRYPTED CHANNELS</text>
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

export function DevSecOpsDiagram() {
  const steps = [
    { l: 'Code', s: 'Git' },
    { l: 'GitLab CI/CD', s: 'pipeline' },
    { l: 'Recon', s: 'Nmap · Nikto' },
    { l: 'API review', s: 'Swagger' },
    { l: 'App tests', s: 'Auth · XSS' },
  ]
  return (
    <svg viewBox="0 0 600 340" className="h-full w-full" role="img" aria-label="DevSecOps workflow: code, GitLab CI/CD, reconnaissance, API review and application tests, plus threat analysis mapped to MITRE ATT&CK">
      <Zone x={10} y={26} w={580} h={120} label="APPLICATION SECURITY WORKFLOW" c="#00E5FF" />
      {steps.map((s, i) => (
        <g key={s.l}>
          <Node x={24 + i * 114} y={66} w={98} h={48} label={s.l} sub={s.s} c={i < 2 ? '#477BFF' : '#00E5FF'} />
          {i < steps.length - 1 && <Flow d={`M${122 + i * 114} 90 H${138 + i * 114}`} />}
        </g>
      ))}
      <Zone x={10} y={170} w={580} h={156} label="THREAT ANALYSIS & AWARENESS" c="#8067FF" />
      <Node x={30} y={214} w={140} h={48} label="Attacks & malware" sub="analysis" c="#8067FF" />
      <Node x={230} y={214} w={140} h={48} label="MITRE ATT&CK" sub="technique mapping" c="#8067FF" />
      <Node x={430} y={214} w={140} h={48} label="Awareness platform" sub="contribution" c="#8067FF" />
      <Flow d="M170 238 H230" c="#8067FF" />
      <Flow d="M370 238 H430" c="#8067FF" />
      <text x={300} y={302} textAnchor="middle" fill="#8A94A8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">TWO WORKSTREAMS · INSIMPLO SARL · JUL–AUG 2026</text>
    </svg>
  )
}

export const diagrams = { banking: BankingDiagram, datacenter: DatacenterDiagram, devsecops: DevSecOpsDiagram }
