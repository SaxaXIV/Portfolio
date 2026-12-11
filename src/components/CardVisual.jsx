import { useState } from 'react';
import { getMediaAsset } from '../data/assets';

function BespokeSvgArtwork({ cardId }) {
  switch (cardId) {
    case 1:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <path d="M0 35H240M0 70H240M0 105H240M60 0V140M120 0V140M180 0V140" stroke="#222222" strokeWidth="1" />
          <circle cx="120" cy="54" r="24" fill="#191919" stroke="#F5C400" strokeWidth="2" />
          <path d="M84 122C84 99 100 86 120 86C140 86 156 99 156 122" fill="#191919" stroke="#B89A55" strokeWidth="2" />
          <text x="120" y="59" textAnchor="middle" fill="#F5C400" fontSize="14" fontFamily="monospace" fontWeight="bold">
            JKD
          </text>
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <polygon points="120,22 204,56 120,90 36,56" fill="#191919" stroke="#F5C400" strokeWidth="2" />
          <path d="M68 70V100C68 112 91 120 120 120C149 120 172 112 172 100V70" fill="none" stroke="#B89A55" strokeWidth="2" />
          <line x1="196" y1="60" x2="196" y2="104" stroke="#F5C400" strokeWidth="2" />
          <text x="120" y="61" textAnchor="middle" fill="#FFE082" fontSize="13" fontFamily="monospace">
            GPA 3.700
          </text>
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={32 + col * 46}
                y={22 + row * 34}
                width="36"
                height="24"
                rx="3"
                fill="#191919"
                stroke={(row + col) % 3 === 0 ? '#F5C400' : '#303030'}
                strokeWidth="1.5"
              />
            ))
          )}
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#14100C" />
          <circle cx="120" cy="70" r="46" fill="#1B150E" stroke="#B89A55" strokeWidth="2" />
          <circle cx="120" cy="70" r="34" fill="#2A1F13" stroke="#F5C400" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="120" cy="70" r="18" fill="#3B2B18" />
          <path d="M108 70C112 60 128 60 132 70C128 80 112 80 108 70Z" fill="#FFE082" opacity="0.65" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <rect x="20" y="24" width="200" height="92" fill="#151515" stroke="#B89A55" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <g key={i}>
              <rect x={28 + i * 24} y="30" width="14" height="8" fill="#2A2A2A" />
              <rect x={28 + i * 24} y="102" width="14" height="8" fill="#2A2A2A" />
            </g>
          ))}
          <rect x="34" y="45" width="52" height="50" fill="#191919" stroke="#303030" />
          <rect x="94" y="45" width="52" height="50" fill="#191919" stroke="#F5C400" />
          <rect x="154" y="45" width="52" height="50" fill="#191919" stroke="#303030" />
          <circle cx="120" cy="70" r="14" fill="none" stroke="#FFE082" strokeWidth="1.8" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#0D0F0E" />
          <rect x="26" y="20" width="188" height="100" rx="4" fill="#131615" stroke="#303030" strokeWidth="1.5" />
          <circle cx="42" cy="34" r="4" fill="#F5C400" />
          <circle cx="56" cy="34" r="4" fill="#B89A55" />
          <circle cx="70" cy="34" r="4" fill="#444444" />
          <line x1="40" y1="54" x2="144" y2="54" stroke="#F5C400" strokeWidth="2" />
          <line x1="40" y1="72" x2="180" y2="72" stroke="#A0A0A0" strokeWidth="1.5" />
          <line x1="40" y1="90" x2="162" y2="90" stroke="#B89A55" strokeWidth="1.5" />
          <rect x="164" y="47" width="36" height="14" rx="2" fill="#F5C400" />
        </svg>
      );
    case 7:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <circle cx="72" cy="70" r="24" fill="#191919" stroke="#F5C400" strokeWidth="2" />
          <circle cx="168" cy="70" r="24" fill="#191919" stroke="#B89A55" strokeWidth="2" />
          <line x1="96" y1="70" x2="144" y2="70" stroke="#F5C400" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="108" y="34" width="24" height="24" transform="rotate(45 120 46)" fill="#191919" stroke="#FFE082" strokeWidth="1.5" />
        </svg>
      );
    case 8:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#0F1110" />
          <rect x="34" y="20" width="172" height="100" rx="6" fill="#171918" stroke="#F5C400" strokeWidth="1.8" />
          <circle cx="80" cy="70" r="26" fill="none" stroke="#F5C400" strokeWidth="5" strokeDasharray="110 55" />
          <rect x="122" y="44" width="66" height="10" rx="2" fill="#F5F5F5" />
          <rect x="122" y="64" width="52" height="8" rx="2" fill="#B89A55" />
          <rect x="122" y="82" width="60" height="8" rx="2" fill="#303030" />
        </svg>
      );
    case 9:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <rect x="44" y="24" width="64" height="92" rx="4" transform="rotate(-8 76 70)" fill="#181818" stroke="#B89A55" strokeWidth="1.5" />
          <rect x="88" y="20" width="64" height="96" rx="4" fill="#191919" stroke="#F5C400" strokeWidth="2" />
          <rect x="132" y="24" width="64" height="92" rx="4" transform="rotate(8 164 70)" fill="#181818" stroke="#B89A55" strokeWidth="1.5" />
          <text x="120" y="74" textAnchor="middle" fill="#F5C400" fontSize="16" fontFamily="sans-serif" fontWeight="bold">
            XIV
          </text>
        </svg>
      );
    case 10:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <path d="M24 108C70 40 120 100 165 36C184 58 202 80 218 46" fill="none" stroke="#F5C400" strokeWidth="2.5" />
          <circle cx="72" cy="64" r="5" fill="#FFE082" />
          <circle cx="165" cy="36" r="6" fill="#F5C400" />
          <line x1="24" y1="112" x2="216" y2="112" stroke="#303030" strokeWidth="1.5" />
        </svg>
      );
    case 11:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <rect x="34" y="22" width="172" height="96" fill="#171717" stroke="#B89A55" strokeWidth="1.5" />
          <circle cx="120" cy="70" r="30" fill="none" stroke="#F5C400" strokeWidth="2" />
          <circle cx="120" cy="70" r="16" fill="none" stroke="#FFE082" strokeWidth="1.2" />
          <path d="M34 38H52M34 22V40M206 38H188M206 22V40M34 102H52M34 118V100M206 102H188M206 118V100" stroke="#F5C400" strokeWidth="1.5" />
        </svg>
      );
    case 12:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <rect x="64" y="16" width="112" height="108" rx="3" fill="#181818" stroke="#F5C400" strokeWidth="1.8" />
          <rect x="80" y="32" width="56" height="8" fill="#F5C400" />
          <line x1="80" y1="54" x2="160" y2="54" stroke="#A0A0A0" strokeWidth="2" />
          <line x1="80" y1="70" x2="150" y2="70" stroke="#555555" strokeWidth="2" />
          <line x1="80" y1="86" x2="156" y2="86" stroke="#555555" strokeWidth="2" />
          <line x1="80" y1="102" x2="136" y2="102" stroke="#B89A55" strokeWidth="2" />
        </svg>
      );
    case 13:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <polygon points="120,22 152,48 140,86 100,86 88,48" fill="#191919" stroke="#F5C400" strokeWidth="2" />
          <circle cx="64" cy="96" r="18" fill="#191919" stroke="#B89A55" strokeWidth="1.5" />
          <circle cx="176" cy="96" r="18" fill="#191919" stroke="#B89A55" strokeWidth="1.5" />
          <text x="120" y="61" textAnchor="middle" fill="#FFE082" fontSize="13" fontFamily="monospace">
            RPG
          </text>
        </svg>
      );
    case 14:
    default:
      return (
        <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
          <rect width="240" height="140" fill="#101010" />
          <circle cx="120" cy="70" r="44" fill="none" stroke="#303030" strokeWidth="1.5" />
          <circle cx="120" cy="70" r="28" fill="none" stroke="#B89A55" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="120" cy="70" r="8" fill="#F5C400" />
          <line x1="120" y1="18" x2="120" y2="122" stroke="#303030" strokeWidth="1" />
          <line x1="68" y1="70" x2="172" y2="70" stroke="#303030" strokeWidth="1" />
        </svg>
      );
  }
}

export default function CardVisual({ card, className = '' }) {
  const asset = getMediaAsset(card.mediaKey);
  const [loaded, setLoaded] = useState(false);

  if (asset.isReal && asset.src) {
    return (
      <div className={`relative overflow-hidden bg-[#101010] ${className}`}>
        <img
          src={asset.src}
          alt={`${card.title} — ${card.category}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#101010] ${className}`}>
      <BespokeSvgArtwork cardId={card.id} />
      {card.mediaKey && (
        <span className="absolute bottom-2 right-2 rounded border border-[#303030] bg-[#080808]/85 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#A0A0A0]">
          Slot: {card.mediaKey}
        </span>
      )}
    </div>
  );
}
