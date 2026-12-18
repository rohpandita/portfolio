import type { Project } from '../data'

/** Animated SVG illustrations, one per project. */
export default function ProjectArt({ id }: { id: Project['id'] }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={`${id} illustration`}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <filter id={`glow-${id}`}>
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {id === 'booking' && <Booking />}
      {id === 'vantage' && <Vantage />}
      {id === 'blog' && <Blog />}
      {id === 'threat' && <Threat />}
      {id === 'sentinel' && <Sentinel />}
    </svg>
  )
}

function Booking() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <g fontFamily="JetBrains Mono, monospace">
      {/* calendar */}
      <rect x="30" y="40" width="220" height="200" rx="16" fill="#0b1224" stroke="url(#g-booking)" strokeWidth="2" />
      <rect x="30" y="40" width="220" height="40" rx="16" fill="url(#g-booking)" opacity="0.85" />
      <text x="50" y="66" fill="#fff" fontSize="14" fontWeight="700">SESSIONS · DEC</text>
      {days.map((d, i) => (
        <text key={i} x={52 + i * 28} y="100" fill="#64748b" fontSize="10">{d}</text>
      ))}
      {Array.from({ length: 28 }).map((_, i) => {
        const x = 46 + (i % 7) * 28
        const y = 110 + Math.floor(i / 7) * 30
        const booked = [5, 6, 12, 13, 19, 20].includes(i)
        const sel = i === 13
        return (
          <g key={i}>
            <rect x={x} y={y} width="22" height="22" rx="5" fill={sel ? '#22d3ee' : booked ? '#a855f733' : '#1e293b'} stroke={booked ? '#a855f7' : 'none'}>
              {sel && <animate attributeName="opacity" values="1;0.4;1" dur="1.6s" repeatCount="indefinite" />}
            </rect>
            <text x={x + 11} y={y + 15} fill={sel ? '#05060f' : '#94a3b8'} fontSize="9" textAnchor="middle">{i + 1}</text>
          </g>
        )
      })}
      {/* time slots */}
      <g>
        {['8:00 PM', '8:30 PM', '9:00 PM'].map((t, i) => (
          <g key={t} transform={`translate(270 ${60 + i * 42})`}>
            <rect width="100" height="32" rx="8" fill={i === 1 ? '#22d3ee22' : '#0b1224'} stroke={i === 1 ? '#22d3ee' : '#334155'} />
            <text x="50" y="20" fill={i === 1 ? '#a5f3fc' : '#94a3b8'} fontSize="11" textAnchor="middle">{t}</text>
          </g>
        ))}
      </g>
      {/* payment card */}
      <g transform="translate(262 196)">
        <animateTransform attributeName="transform" type="translate" values="262 196;262 188;262 196" dur="3s" repeatCount="indefinite" />
        <rect width="118" height="70" rx="10" fill="url(#g-booking)" filter="url(#glow-booking)" />
        <rect x="12" y="14" width="18" height="13" rx="3" fill="#fde68a" />
        <text x="12" y="48" fill="#fff" fontSize="9">•••• 4242</text>
        <text x="12" y="61" fill="#fff" fontSize="8" opacity="0.8">PAID ✓</text>
      </g>
      {/* confirmation ping */}
      <circle cx="372" cy="40" r="10" fill="#a3e635">
        <animate attributeName="r" values="8;14;8" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x="372" y="44" fill="#05060f" fontSize="10" textAnchor="middle" fontWeight="800">✓</text>
    </g>
  )
}

function Vantage() {
  const tiles = [
    { x: 150, y: 22, l: 'LOBBY', live: true },
    { x: 272, y: 22, l: 'PARKING', live: true },
    { x: 150, y: 120, l: 'WAREHOUSE', live: false },
    { x: 272, y: 120, l: 'DOCK', live: true },
  ]
  return (
    <g fontFamily="JetBrains Mono, monospace">
      {/* camera */}
      <g transform="translate(18 74)">
        <rect width="70" height="44" rx="10" fill="#0b1224" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="35" cy="22" r="13" fill="#020617" stroke="#818cf8" strokeWidth="2" />
        <circle cx="35" cy="22" r="5" fill="#38bdf8">
          <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <rect x="26" y="44" width="18" height="22" fill="#1e293b" />
        <circle cx="60" cy="9" r="3" fill="#f43f5e">
          <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
        </circle>
        <text x="35" y="84" fill="#7dd3fc" fontSize="9" textAnchor="middle">rtsp://</text>
      </g>
      {/* frames flowing to the wall */}
      <path d="M92 96 C 115 96, 120 96, 146 96" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5 5">
        <animate attributeName="stroke-dashoffset" values="20;0" dur="0.8s" repeatCount="indefinite" />
      </path>
      {[0, 0.4, 0.8].map((b) => (
        <rect key={b} y="91" width="10" height="10" rx="2" fill="#818cf8">
          <animate attributeName="x" values="92;140" dur="1.2s" begin={`${b}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="1.2s" begin={`${b}s`} repeatCount="indefinite" />
        </rect>
      ))}
      {/* video wall */}
      {tiles.map((t, i) => (
        <g key={t.l} transform={`translate(${t.x} ${t.y})`}>
          <rect width="114" height="90" rx="8" fill="#020617" stroke={t.live ? '#334155' : '#f59e0b'} />
          {t.live ? (
            <>
              {/* scene: horizon and moving object */}
              <rect x="1" y="58" width="112" height="31" rx="7" fill="#0f172a" />
              <rect y="48" width="16" height="10" rx="2" fill={i % 2 ? '#a5b4fc' : '#7dd3fc'} opacity="0.85">
                <animate attributeName="x" values="8;90;8" dur={`${4 + i}s`} repeatCount="indefinite" />
              </rect>
              <rect x="1" width="112" height="2" fill="#38bdf8" opacity="0.25">
                <animate attributeName="y" values="2;86;2" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
              </rect>
              <rect x="6" y="6" width="34" height="13" rx="3" fill="#dc2626" />
              <circle cx="12" cy="12.5" r="2.5" fill="#fff">
                <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />
              </circle>
              <text x="26" y="16" fill="#fff" fontSize="7" textAnchor="middle" fontWeight="700">LIVE</text>
            </>
          ) : (
            <>
              <circle cx="57" cy="40" r="11" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="40 30">
                <animateTransform attributeName="transform" type="rotate" values="0 57 40;360 57 40" dur="1s" repeatCount="indefinite" />
              </circle>
              <text x="57" y="66" fill="#fcd34d" fontSize="7" textAnchor="middle">RECONNECTING · 4s</text>
            </>
          )}
          <text x="6" y="84" fill="#94a3b8" fontSize="7">{t.l}</text>
          {t.live && <text x="108" y="84" fill="#64748b" fontSize="7" textAnchor="end">15 fps</text>}
        </g>
      ))}
      {/* pipeline */}
      {['RTSP', 'FFMPEG', 'WS', 'CANVAS'].map((s, i) => (
        <g key={s} transform={`translate(${20 + i * 94} 236)`}>
          <rect width="76" height="28" rx="8" fill="#0b1224" stroke={i % 2 ? '#818cf8' : '#38bdf8'} />
          <text x="38" y="18" fill="#e0f2fe" fontSize="9" textAnchor="middle">{s}</text>
          {i < 3 && (
            <text x="85" y="18" fill="#64748b" fontSize="10" textAnchor="middle">
              →
              <animate attributeName="fill" values="#64748b;#38bdf8;#64748b" dur="1.6s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </text>
          )}
        </g>
      ))}
      <text x="200" y="284" fill="#7dd3fc" fontSize="9" textAnchor="middle">~2 s to first frame · Go + React</text>
    </g>
  )
}

function Blog() {
  return (
    <g fontFamily="JetBrains Mono, monospace">
      {/* article sheets */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 18} ${50 + i * 14}) rotate(${-6 + i * 4})`}>
          <rect width="150" height="190" rx="10" fill="#0f0a1f" stroke={i === 2 ? 'url(#g-blog)' : '#3b0764'} strokeWidth="2" />
          {i === 2 && (
            <>
              <rect x="16" y="18" width="90" height="10" rx="3" fill="#e879f9" />
              {Array.from({ length: 7 }).map((_, k) => (
                <rect key={k} x="16" y={42 + k * 16} width={k % 3 === 2 ? 70 : 118} height="6" rx="3" fill="#64748b">
                  <animate attributeName="width" values={`0;${k % 3 === 2 ? 70 : 118}`} dur="2.4s" begin={`${k * 0.25}s`} repeatCount="indefinite" />
                </rect>
              ))}
              <text x="16" y="172" fill="#a5f3fc" fontSize="9">#nestjs #redis</text>
            </>
          )}
        </g>
      ))}
      {/* API nodes: primary / replica / sentinel */}
      {[
        { x: 300, y: 70, l: 'PRIMARY', c: '#22d3ee' },
        { x: 300, y: 150, l: 'REPLICA', c: '#a855f7' },
        { x: 300, y: 230, l: 'SENTINEL', c: '#f43f5e' },
      ].map((n, i) => (
        <g key={n.l}>
          <path d={`M232 ${150} C 260 150, 260 ${n.y}, ${n.x - 40} ${n.y}`} fill="none" stroke={n.c} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.8">
            <animate attributeName="stroke-dashoffset" values="20;0" dur="1s" repeatCount="indefinite" />
          </path>
          <rect x={n.x - 40} y={n.y - 18} width="90" height="36" rx="8" fill="#0b1224" stroke={n.c} />
          <circle cx={n.x - 26} cy={n.y} r="4" fill={n.c}>
            <animate attributeName="opacity" values="1;0.2;1" dur="1.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </circle>
          <text x={n.x + 8} y={n.y + 4} fill="#e2e8f0" fontSize="10" textAnchor="middle">{n.l}</text>
        </g>
      ))}
      <rect x="196" y="20" width="90" height="24" rx="12" fill="#e879f922" stroke="#e879f9" />
      <text x="241" y="36" fill="#f5d0fe" fontSize="10" textAnchor="middle">JWT 🔒</text>
    </g>
  )
}

function Threat() {
  const pts = Array.from({ length: 30 }, (_, i) => {
    const spike = i === 21 ? 90 : i === 22 ? 50 : 0
    return `${20 + i * 12},${210 - (20 + ((i * 47) % 30) + spike)}`
  }).join(' ')
  const nodes = [
    [70, 70], [140, 40], [200, 90], [120, 120], [260, 50], [320, 100], [250, 130], [360, 50],
  ]
  const edges = [[0, 1], [1, 2], [0, 3], [2, 3], [2, 4], [4, 5], [5, 6], [2, 6], [4, 7], [5, 7]]
  return (
    <g fontFamily="JetBrains Mono, monospace">
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#10b981" strokeOpacity="0.4" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 5 ? 9 : 6} fill={i === 5 ? '#f43f5e' : '#34d399'}>
          {i === 5 && <animate attributeName="r" values="7;13;7" dur="1.2s" repeatCount="indefinite" />}
        </circle>
      ))}
      <text x="332" y="128" fill="#fda4af" fontSize="9">ANOMALY</text>
      {/* signal chart */}
      <rect x="14" y="150" width="372" height="130" rx="12" fill="#04130f" stroke="#064e3b" />
      <polyline points={pts} fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="600" strokeDashoffset="600" filter="url(#glow-threat)">
        <animate attributeName="stroke-dashoffset" values="600;0" dur="3s" repeatCount="indefinite" />
      </polyline>
      <line x1="14" y1="170" x2="386" y2="170" stroke="#f43f5e" strokeDasharray="4 4" opacity="0.6" />
      <text x="24" y="166" fill="#fda4af" fontSize="8">threshold ≥ 0.65</text>
      <text x="300" y="272" fill="#6ee7b7" fontSize="9">10K ev/s · 96%</text>
      {/* scanning lens */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;250 0;0 0" dur="6s" repeatCount="indefinite" />
        <circle cx="60" cy="215" r="26" fill="#10b98111" stroke="#6ee7b7" strokeWidth="2" />
        <line x1="78" y1="233" x2="94" y2="249" stroke="#6ee7b7" strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  )
}

function Sentinel() {
  return (
    <g fontFamily="JetBrains Mono, monospace">
      {/* container box */}
      <rect x="110" y="60" width="180" height="170" rx="14" fill="#140a0a" stroke="#fb7185" strokeWidth="2" strokeDasharray="8 4">
        <animate attributeName="stroke-dashoffset" values="0;24" dur="1.2s" repeatCount="indefinite" />
      </rect>
      <text x="200" y="52" fill="#fda4af" fontSize="10" textAnchor="middle">ISOLATED SANDBOX</text>
      {/* malware bug */}
      <g transform="translate(200 145)">
        <animateTransform attributeName="transform" type="translate" values="200 145;204 141;196 147;200 145" dur="0.6s" repeatCount="indefinite" />
        <ellipse rx="26" ry="32" fill="#f43f5e" opacity="0.9" />
        <circle cy="-34" r="14" fill="#f43f5e" />
        {[-18, 0, 18].map((y) => (
          <g key={y} stroke="#fda4af" strokeWidth="3" strokeLinecap="round">
            <line x1="-26" y1={y} x2="-44" y2={y - 8} />
            <line x1="26" y1={y} x2="44" y2={y - 8} />
          </g>
        ))}
        <line x1="0" y1="-26" x2="0" y2="30" stroke="#140a0a" strokeWidth="2" />
      </g>
      {/* scan line */}
      <rect x="112" y="62" width="176" height="4" fill="#fb923c" opacity="0.8" filter="url(#glow-sentinel)">
        <animate attributeName="y" values="62;224;62" dur="2.6s" repeatCount="indefinite" />
      </rect>
      {/* side readouts */}
      {['SHA256 ✓', 'ENTROPY 7.8', 'YARA: HIT'].map((t, i) => (
        <g key={t} transform={`translate(10 ${80 + i * 46})`}>
          <rect width="90" height="30" rx="7" fill="#1c1210" stroke="#7c2d12" />
          <text x="45" y="19" fill="#fdba74" fontSize="9" textAnchor="middle">{t}</text>
        </g>
      ))}
      {['T1055', 'T1059', 'T1486'].map((t, i) => (
        <g key={t} transform={`translate(300 ${80 + i * 46})`}>
          <rect width="90" height="30" rx="7" fill="#1f0a14" stroke="#9f1239" />
          <text x="45" y="19" fill="#fda4af" fontSize="9" textAnchor="middle">ATT&CK {t}</text>
        </g>
      ))}
      {/* threat score */}
      <rect x="110" y="246" width="180" height="12" rx="6" fill="#1e1b1b" />
      <rect x="110" y="246" width="150" height="12" rx="6" fill="url(#score-grad)">
        <animate attributeName="width" values="0;150" dur="2.6s" repeatCount="indefinite" />
      </rect>
      <defs>
        <linearGradient id="score-grad" x1="0" x2="1">
          <stop offset="0" stopColor="#fb923c" />
          <stop offset="1" stopColor="#f43f5e" />
        </linearGradient>
      </defs>
      <text x="200" y="280" fill="#fecdd3" fontSize="10" textAnchor="middle">THREAT SCORE 83 / 100</text>
    </g>
  )
}
