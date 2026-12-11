import { useEffect, useRef, useState } from 'react';
import { getMediaAsset } from '../data/assets';

function EditorialSvgArtwork({ cardId }) {
  switch (cardId) {
    case 2: // The Scholar — Swiss Academic Plate
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#F4F1EA" />
          <path d="M0 80H300M0 160H300M0 240H300M75 0V320M150 0V320M225 0V320" stroke="#E4DFD4" strokeWidth="1" />
          <circle cx="150" cy="140" r="82" fill="none" stroke="#C99A00" strokeWidth="1.2" strokeDasharray="4 4" />
          <polygon points="150,74 228,110 150,146 72,110" fill="#FFFFFF" stroke="#030303" strokeWidth="2" />
          <path d="M100 124V156C100 171 122 180 150 180C178 180 200 171 200 156V124" fill="none" stroke="#030303" strokeWidth="1.8" />
          <line x1="216" y1="115" x2="216" y2="162" stroke="#C99A00" strokeWidth="2" />
          <rect x="66" y="212" width="168" height="44" fill="#FFFFFF" stroke="#030303" strokeWidth="1.2" />
          <text x="150" y="230" textAnchor="middle" fill="#7D5E00" fontSize="9.5" fontFamily="monospace" letterSpacing="2.5">
            DEAN&apos;S LIST ×3
          </text>
          <text x="150" y="246" textAnchor="middle" fill="#030303" fontSize="14" fontFamily="monospace" fontWeight="bold">
            GPA 3.700 PEAK
          </text>
        </svg>
      );
    case 3: // The Tech Arsenal — Slate-Teal Swiss Blueprint
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#EFEEEB" />
          <path d="M0 80H300M0 160H300M0 240H300M75 0V320M150 0V320M225 0V320" stroke="#DCDAD3" strokeWidth="1" />
          {[
            [95, 105, 'FE'],
            [205, 105, 'BE'],
            [95, 185, 'DB'],
            [205, 185, 'UX'],
          ].map(([x, y, label]) => (
            <g key={label}>
              <rect x={x - 34} y={y - 26} width="68" height="52" fill="#FFFFFF" stroke="#2B5164" strokeWidth="1.5" />
              <text x={x} y={y + 5} textAnchor="middle" fill="#2B5164" fontSize="14" fontFamily="monospace" fontWeight="bold">
                {label}
              </text>
            </g>
          ))}
          <text x="150" y="278" textAnchor="middle" fill="#2B5164" fontSize="10" fontFamily="monospace" letterSpacing="2.5">
            06 EQUIPPED LOADOUT SLOTS
          </text>
        </svg>
      );
    case 5: // The Animator — Editorial Filmstrip Cel
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#141310" />
          <g transform="rotate(-6 150 150)">
            <rect x="28" y="68" width="244" height="164" fill="#1C1A16" stroke="#C99A00" strokeWidth="1.5" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <g key={i}>
                <rect x={38 + i * 26} y="76" width="14" height="9" fill="#332E24" />
                <rect x={38 + i * 26} y="214" width="14" height="9" fill="#332E24" />
              </g>
            ))}
            <rect x="40" y="96" width="66" height="106" fill="#24221D" />
            <rect x="117" y="96" width="66" height="106" fill="#2A2312" stroke="#F5C400" strokeWidth="1.5" />
            <rect x="194" y="96" width="66" height="106" fill="#24221D" />
            <path d="M56 170C95 110 155 182 244 118" fill="none" stroke="#FFE082" strokeWidth="2.2" />
          </g>
          <text x="150" y="282" textAnchor="middle" fill="#F5C400" fontSize="10" fontFamily="monospace" letterSpacing="2.5">
            24 FPS · CEL &amp; DIGITAL
          </text>
        </svg>
      );
    case 6: // The QA Tester — Cream & Crimson Clinical Matrix
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#F2EBDE" />
          <rect x="30" y="44" width="240" height="202" fill="#FFFFFF" stroke="#90211D" strokeWidth="1.4" />
          <rect x="30" y="44" width="240" height="28" fill="#90211D" />
          <text x="150" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" letterSpacing="2">
            SPARKED // QA_MATRIX
          </text>
          {[
            ['01 MANUAL', 'PASS', 98],
            ['02 REGRESSION', 'VERIFIED', 128],
            ['03 SMOKE', 'PASS', 158],
            ['04 SANITY', 'PASS', 188],
            ['05 EXPLORATORY', 'TRACE', 218],
          ].map(([name, status, y]) => (
            <g key={name}>
              <text x="44" y={y} fill="#161616" fontSize="9.5" fontFamily="monospace">
                {name}
              </text>
              <rect x="194" y={y - 11} width="60" height="16" fill="#F9F6F0" stroke="#90211D" strokeWidth="1" />
              <text x="224" y={y} textAnchor="middle" fill="#90211D" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                {status}
              </text>
            </g>
          ))}
          <text x="150" y="280" textAnchor="middle" fill="#90211D" fontSize="10" fontFamily="monospace" letterSpacing="2">
            TECHEDIFY · QUALITY ASSURANCE
          </text>
        </svg>
      );
    case 7: // The Testing Arsenal
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#F6F5F4" />
          <circle cx="150" cy="146" r="88" fill="none" stroke="#D8D6D0" strokeWidth="1.2" />
          <circle cx="150" cy="146" r="24" fill="#FFFFFF" stroke="#2B5164" strokeWidth="2" />
          <text x="150" y="150" textAnchor="middle" fill="#2B5164" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
            JSON
          </text>
          {[
            [74, 84, 'TESTRAIL'],
            [226, 84, 'JIRA'],
            [74, 208, 'CHROME'],
            [226, 208, 'DEVTOOLS'],
          ].map(([x, y, label]) => (
            <g key={label}>
              <line x1={x} y1={y} x2="150" y2="146" stroke="#C5C9CC" strokeWidth="1.2" />
              <rect x={x - 38} y={y - 14} width="76" height="28" fill="#FFFFFF" stroke="#2B5164" strokeWidth="1.3" />
              <text x={x} y={y + 4} textAnchor="middle" fill="#030303" fontSize="9" fontFamily="monospace" fontWeight="bold">
                {label}
              </text>
            </g>
          ))}
          <text x="150" y="282" textAnchor="middle" fill="#2B5164" fontSize="10" fontFamily="monospace" letterSpacing="2">
            DEFECT &amp; API TELEMETRY
          </text>
        </svg>
      );
    case 9: // SAXA XIV Portfolio
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#FFFFFF" />
          <path d="M0 80H300M0 160H300M0 240H300M75 0V320M150 0V320M225 0V320" stroke="#EFEFEF" strokeWidth="1" />
          <rect x="92" y="58" width="116" height="172" fill="#030303" stroke="#C99A00" strokeWidth="2" />
          <text x="150" y="128" textAnchor="middle" fill="#FFE082" fontSize="11" fontFamily="monospace" letterSpacing="4">
            SAXA
          </text>
          <text x="150" y="168" textAnchor="middle" fill="#F5C400" fontSize="36" fontFamily="Georgia, serif" fontStyle="italic">
            XIV
          </text>
          <text x="150" y="268" textAnchor="middle" fill="#030303" fontSize="10" fontFamily="monospace" letterSpacing="2.5">
            SWISS × COLLECTIBLE
          </text>
        </svg>
      );
    case 10: // Beyond the Frames
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#EFEEEB" />
          <line x1="40" y1="226" x2="260" y2="226" stroke="#D2CFC7" strokeWidth="1.5" />
          <path d="M40 220 C88 74, 152 214, 198 78 C222 132, 240 162, 260 98" fill="none" stroke="#2B5164" strokeWidth="3" />
          {[
            [40, 220],
            [115, 134],
            [198, 78],
            [260, 98],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="7" fill="#FFFFFF" stroke="#2B5164" strokeWidth="2" />
              <circle cx={cx} cy={cy} r="2.5" fill="#C99A00" />
            </g>
          ))}
          <text x="150" y="274" textAnchor="middle" fill="#2B5164" fontSize="10" fontFamily="monospace" letterSpacing="2.5">
            TIMING · SPACING · MOTION
          </text>
        </svg>
      );
    case 14: // Let's Connect
    default:
      return (
        <svg viewBox="0 0 300 320" className="h-full w-full" aria-hidden="true">
          <rect width="300" height="320" fill="#FFFFFF" />
          <circle cx="150" cy="146" r="90" fill="none" stroke="#E5E5E5" strokeWidth="1.2" />
          <circle cx="150" cy="146" r="60" fill="none" stroke="#C99A00" strokeWidth="1.4" strokeDasharray="5 5" />
          <circle cx="150" cy="146" r="30" fill="none" stroke="#030303" strokeWidth="1.6" />
          <circle cx="150" cy="146" r="6" fill="#C99A00" />
          <text x="150" y="280" textAnchor="middle" fill="#030303" fontSize="10" fontFamily="monospace" letterSpacing="2.5">
            MANILA · PH · +63 977
          </text>
        </svg>
      );
  }
}

export default function CardVisual({ card, className = '', eager = false }) {
  const asset = getMediaAsset(card.mediaKey);
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [asset.src]);

  if (asset.isReal && asset.src) {
    return (
      <div className={`relative overflow-hidden bg-[#F3F2EE] ${className}`}>
        <img
          ref={imgRef}
          src={asset.src}
          alt={`${card.title} — ${card.category}`}
          loading={eager ? 'eager' : 'lazy'}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover ${
            card.mediaPosition || 'object-center'
          } transition-all duration-700 group-hover:scale-[1.04] ${
            loaded || eager ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F5F4F0] ${className}`}>
      <EditorialSvgArtwork cardId={card.id} />
    </div>
  );
}
