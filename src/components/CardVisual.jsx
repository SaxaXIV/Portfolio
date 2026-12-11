import { useState } from 'react';
import { getMediaAsset } from '../data/assets';

function PosterSvgArtwork({ cardId }) {
  switch (cardId) {
    case 2: // The Scholar
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="g2" cx="50%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#F5C400" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0D0D0D" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="300" height="320" fill="#0E0D0A" />
          <rect width="300" height="320" fill="url(#g2)" />
          <circle cx="150" cy="145" r="96" fill="none" stroke="#302916" strokeWidth="1" />
          <circle cx="150" cy="145" r="76" fill="none" stroke="#B89A55" strokeWidth="1" strokeDasharray="3 5" />
          {/* Architectural graduation crest */}
          <polygon points="150,64 236,104 150,144 64,104" fill="#18150D" stroke="#F5C400" strokeWidth="2.2" />
          <path d="M96 122V158C96 174 120 184 150 184C180 184 204 174 204 158V122" fill="none" stroke="#FFE082" strokeWidth="2" />
          <line x1="224" y1="110" x2="224" y2="162" stroke="#F5C400" strokeWidth="2" />
          <circle cx="224" cy="166" r="5" fill="#F5C400" />
          {/* Ledger bar */}
          <rect x="64" y="210" width="172" height="44" rx="4" fill="#14120D" stroke="#3A3118" />
          <text x="150" y="229" textAnchor="middle" fill="#B89A55" fontSize="10" fontFamily="monospace" letterSpacing="3">
            DEAN&apos;S LIST ×3
          </text>
          <text x="150" y="246" textAnchor="middle" fill="#FFE082" fontSize="15" fontFamily="monospace" fontWeight="bold">
            GPA 3.700 PEAK
          </text>
        </svg>
      );
    case 3: // The Tech Arsenal
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#0B0C0E" />
          <path d="M0 80H300M0 160H300M0 240H300M75 0V320M150 0V320M225 0V320" stroke="#1E1E22" strokeWidth="1" />
          <polygon points="150,42 238,94 238,198 150,250 62,198 62,94" fill="#121215" stroke="#B89A55" strokeWidth="1.5" />
          <polygon points="150,64 218,104 218,188 150,228 82,188 82,104" fill="#181611" stroke="#F5C400" strokeWidth="2" />
          {/* RPG Inventory Matrix Nodes */}
          {[
            [115, 118, 'FE'],
            [185, 118, 'BE'],
            [115, 174, 'DB'],
            [185, 174, 'UX'],
          ].map(([x, y, label]) => (
            <g key={label}>
              <rect x={x - 20} y={y - 16} width="40" height="32" rx="3" fill="#0C0C0C" stroke="#F5C400" strokeWidth="1.2" />
              <text x={x} y={y + 4} textAnchor="middle" fill="#FFE082" fontSize="11" fontFamily="monospace" fontWeight="bold">
                {label}
              </text>
            </g>
          ))}
          <text x="150" y="282" textAnchor="middle" fill="#A0A0A0" fontSize="10" fontFamily="monospace" letterSpacing="3">
            06 EQUIPPED LOADOUT SLOTS
          </text>
        </svg>
      );
    case 5: // The Animator
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#0C0B0A" />
          {/* Tilted filmstrip */}
          <g transform="rotate(-7 150 150)">
            <rect x="28" y="66" width="244" height="168" rx="4" fill="#151412" stroke="#B89A55" strokeWidth="1.8" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <g key={i}>
                <rect x={38 + i * 26} y="74" width="14" height="10" rx="1" fill="#2A261C" />
                <rect x={38 + i * 26} y="216" width="14" height="10" rx="1" fill="#2A261C" />
              </g>
            ))}
            <rect x="40" y="94" width="66" height="112" fill="#1B1914" stroke="#383223" />
            <rect x="117" y="94" width="66" height="112" fill="#211C0E" stroke="#F5C400" strokeWidth="1.8" />
            <rect x="194" y="94" width="66" height="112" fill="#1B1914" stroke="#383223" />
            {/* Motion arc across cel frames */}
            <path d="M56 172C95 110 155 186 244 118" fill="none" stroke="#FFE082" strokeWidth="2.2" />
            <circle cx="150" cy="144" r="18" fill="none" stroke="#F5C400" strokeWidth="2" />
          </g>
          <text x="150" y="284" textAnchor="middle" fill="#B89A55" fontSize="10" fontFamily="monospace" letterSpacing="3">
            24 FPS · CEL &amp; DIGITAL
          </text>
        </svg>
      );
    case 6: // The QA Tester
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#090D0B" />
          <rect x="34" y="48" width="232" height="196" rx="6" fill="#111614" stroke="#303834" strokeWidth="1.6" />
          <rect x="34" y="48" width="232" height="28" rx="6" fill="#181F1C" />
          <circle cx="52" cy="62" r="4.5" fill="#F5C400" />
          <circle cx="68" cy="62" r="4.5" fill="#B89A55" />
          <circle cx="84" cy="62" r="4.5" fill="#4B5550" />
          <text x="180" y="66" textAnchor="middle" fill="#A0A0A0" fontSize="9.5" fontFamily="monospace">
            SPARKED // QA_MATRIX
          </text>
          {[
            ['01 MANUAL', 'PASS', '#F5C400', 102],
            ['02 REGRESSION', 'VERIFIED', '#FFE082', 132],
            ['03 SMOKE', 'PASS', '#F5C400', 162],
            ['04 SANITY', 'PASS', '#F5C400', 192],
            ['05 EXPLORATORY', 'TRACE', '#B89A55', 222],
          ].map(([name, status, color, y]) => (
            <g key={name}>
              <text x="50" y={y} fill="#D4D4D4" fontSize="10" fontFamily="monospace">
                {name}
              </text>
              <rect x="192" y={y - 11} width="58" height="16" rx="2" fill="#080A09" stroke={color} strokeWidth="1" />
              <text x="221" y={y} textAnchor="middle" fill={color} fontSize="9" fontFamily="monospace" fontWeight="bold">
                {status}
              </text>
            </g>
          ))}
          <text x="150" y="280" textAnchor="middle" fill="#B89A55" fontSize="10" fontFamily="monospace" letterSpacing="2.5">
            TECHEDIFY · QUALITY ASSURANCE
          </text>
        </svg>
      );
    case 7: // The Testing Arsenal
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#0B0C0D" />
          <circle cx="150" cy="148" r="94" fill="none" stroke="#282828" strokeWidth="1.2" />
          <circle cx="150" cy="148" r="64" fill="none" stroke="#B89A55" strokeWidth="1.2" strokeDasharray="6 4" />
          <circle cx="150" cy="148" r="24" fill="#18150D" stroke="#F5C400" strokeWidth="2" />
          <text x="150" y="152" textAnchor="middle" fill="#F5C400" fontSize="11" fontFamily="monospace" fontWeight="bold">
            JSON
          </text>
          {[
            [72, 86, 'TESTRAIL'],
            [228, 86, 'JIRA'],
            [72, 210, 'CHROME'],
            [228, 210, 'DEVTOOLS'],
          ].map(([x, y, label]) => (
            <g key={label}>
              <line x1={x} y1={y} x2="150" y2="148" stroke="#3A3320" strokeWidth="1.2" />
              <rect x={x - 38} y={y - 14} width="76" height="28" rx="4" fill="#141414" stroke="#B89A55" strokeWidth="1.4" />
              <text x={x} y={y + 4} textAnchor="middle" fill="#FFE082" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                {label}
              </text>
            </g>
          ))}
          <text x="150" y="284" textAnchor="middle" fill="#A0A0A0" fontSize="10" fontFamily="monospace" letterSpacing="2.5">
            DEFECT &amp; API TELEMETRY
          </text>
        </svg>
      );
    case 8: // BiteBalance
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="g8" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#F5C400" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0A0C0B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="300" height="320" fill="#0B0D0C" />
          <rect width="300" height="320" fill="url(#g8)" />
          <rect x="64" y="34" width="172" height="236" rx="18" fill="#131614" stroke="#F5C400" strokeWidth="2" />
          <rect x="118" y="46" width="64" height="6" rx="3" fill="#2A2F2C" />
          <circle cx="150" cy="126" r="44" fill="none" stroke="#292F2B" strokeWidth="10" />
          <circle cx="150" cy="126" r="44" fill="none" stroke="#F5C400" strokeWidth="10" strokeDasharray="195 90" strokeLinecap="round" transform="rotate(-90 150 126)" />
          <text x="150" y="122" textAnchor="middle" fill="#F5F5F5" fontSize="13" fontFamily="sans-serif" fontWeight="bold">
            SYNC
          </text>
          <text x="150" y="139" textAnchor="middle" fill="#FFE082" fontSize="9.5" fontFamily="monospace">
            REAL-TIME
          </text>
          <rect x="86" y="192" width="128" height="18" rx="3" fill="#1D221F" />
          <rect x="86" y="218" width="96" height="12" rx="3" fill="#B89A55" opacity="0.65" />
          <rect x="86" y="238" width="112" height="12" rx="3" fill="#2A302D" />
        </svg>
      );
    case 9: // SAXA XIV Portfolio
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#090909" />
          <g transform="rotate(-11 108 155)">
            <rect x="62" y="68" width="96" height="146" rx="6" fill="#151515" stroke="#665836" strokeWidth="1.4" />
          </g>
          <g transform="rotate(11 192 155)">
            <rect x="142" y="68" width="96" height="146" rx="6" fill="#151515" stroke="#B89A55" strokeWidth="1.4" />
          </g>
          <rect x="96" y="56" width="108" height="164" rx="7" fill="#14120B" stroke="#F5C400" strokeWidth="2.4" />
          <text x="150" y="132" textAnchor="middle" fill="#FFE082" fontSize="13" fontFamily="monospace" letterSpacing="4">
            SAXA
          </text>
          <text x="150" y="168" textAnchor="middle" fill="#F5C400" fontSize="34" fontFamily="sans-serif" fontWeight="bold">
            XIV
          </text>
          <text x="150" y="266" textAnchor="middle" fill="#B89A55" fontSize="10" fontFamily="monospace" letterSpacing="3">
            COLLECTOR SYSTEM · V1
          </text>
        </svg>
      );
    case 10: // Beyond the Frames
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#0B0B0B" />
          {/* Bezier motion curve + keyframes */}
          <line x1="40" y1="226" x2="260" y2="226" stroke="#2D2D2D" strokeWidth="1.5" />
          <path d="M40 220 C88 74, 152 214, 198 78 C222 132, 240 162, 260 98" fill="none" stroke="#F5C400" strokeWidth="3" />
          {[
            [40, 220],
            [115, 134],
            [198, 78],
            [260, 98],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="7" fill="#0B0B0B" stroke="#FFE082" strokeWidth="2" />
              <circle cx={cx} cy={cy} r="2.5" fill="#F5C400" />
            </g>
          ))}
          <text x="150" y="274" textAnchor="middle" fill="#B89A55" fontSize="10" fontFamily="monospace" letterSpacing="3">
            TIMING · SPACING · MOTION
          </text>
        </svg>
      );
    case 12: // The Credentials
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#0A0A0A" />
          <rect x="66" y="40" width="168" height="222" rx="4" fill="#151411" stroke="#F5C400" strokeWidth="2" />
          <rect x="86" y="64" width="84" height="10" fill="#F5C400" />
          <rect x="86" y="84" width="128" height="5" fill="#B89A55" />
          <line x1="86" y1="106" x2="214" y2="106" stroke="#303030" strokeWidth="1.5" />
          {[126, 146, 166, 186, 206].map((y, idx) => (
            <line
              key={y}
              x1="86"
              y1={y}
              x2={idx % 2 === 0 ? 210 : 186}
              y2={y}
              stroke={idx === 0 ? '#FFE082' : '#4A4A4A'}
              strokeWidth="2.5"
            />
          ))}
          <circle cx="198" cy="232" r="16" fill="#1B1609" stroke="#F5C400" strokeWidth="1.6" />
          <text x="198" y="236" textAnchor="middle" fill="#F5C400" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
            PDF
          </text>
        </svg>
      );
    case 14: // Let's Connect
    default:
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#0A0A0A" />
          <circle cx="150" cy="148" r="96" fill="none" stroke="#242424" strokeWidth="1.2" />
          <circle cx="150" cy="148" r="66" fill="none" stroke="#B89A55" strokeWidth="1.4" strokeDasharray="5 5" />
          <circle cx="150" cy="148" r="36" fill="none" stroke="#F5C400" strokeWidth="1.8" />
          <circle cx="150" cy="148" r="8" fill="#F5C400" />
          <line x1="150" y1="34" x2="150" y2="262" stroke="#2A2A2A" strokeWidth="1" />
          <line x1="36" y1="148" x2="264" y2="148" stroke="#2A2A2A" strokeWidth="1" />
          <text x="150" y="284" textAnchor="middle" fill="#FFE082" fontSize="10" fontFamily="monospace" letterSpacing="3">
            MANILA · PH · +63 977
          </text>
        </svg>
      );
  }
}

export default function CardVisual({ card, className = '' }) {
  const asset = getMediaAsset(card.mediaKey);
  const [loaded, setLoaded] = useState(false);

  if (asset.isReal && asset.src) {
    return (
      <div className={`relative overflow-hidden bg-[#0E0E0E] ${className}`}>
        <img
          src={asset.src}
          alt={`${card.title} — ${card.category}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover ${
            card.mediaPosition || 'object-center'
          } transition-all duration-700 group-hover:scale-[1.04] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* Subtle bottom obsidian feather so card typography blends seamlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121212] via-[#121212]/45 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0E0E0E] ${className}`}>
      <PosterSvgArtwork cardId={card.id} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#121212] to-transparent"
      />
    </div>
  );
}
