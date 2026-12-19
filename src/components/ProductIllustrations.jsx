export function ProductIllustration({ id }) {
  switch (id) {
    case 'ultra-d-s7':
      return (
        <svg viewBox="0 0 240 230" className="w-48 h-48 mx-auto drop-shadow-md">
          <defs>
            <linearGradient id="steelS7" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#838b94" />
              <stop offset="28%" stopColor="#f2f5f8" />
              <stop offset="56%" stopColor="#b2bac3" />
              <stop offset="84%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#5e656f" />
            </linearGradient>
          </defs>
          <g transform="rotate(-13 120 115)">
            <rect x="111" y="18" width="18" height="10" rx="2" fill="#949ca6" />
            <rect x="106" y="26" width="28" height="8" rx="3" fill="#cfd6de" />
            <rect x="103" y="34" width="34" height="156" rx="7" fill="url(#steelS7)" stroke="#7c848d" strokeWidth="0.8" />
            <circle cx="120" cy="58" r="6" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
            <rect x="115" y="76" width="10" height="84" rx="2" fill="#1c2d6b" />
            <text
              x="120"
              y="120"
              fill="#7cc4ff"
              fontSize="6.5"
              fontWeight="700"
              textAnchor="middle"
              transform="rotate(90 120 118)"
            >
              FILKEN ULTRA-D S7
            </text>
            <rect x="108" y="190" width="24" height="8" rx="3" fill="#646b73" />
            <rect x="116" y="198" width="8" height="6" rx="1.5" fill="#475569" />
          </g>
        </svg>
      );

    case 'point-c1':
      return (
        <svg viewBox="0 0 240 230" className="w-48 h-48 mx-auto drop-shadow-md">
          <defs>
            <linearGradient id="steelC1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#858c95" />
              <stop offset="35%" stopColor="#f4f7fa" />
              <stop offset="65%" stopColor="#adb5bf" />
              <stop offset="100%" stopColor="#5e656e" />
            </linearGradient>
          </defs>
          <g transform="rotate(9 120 115)">
            <path d="M94 54 C94 38, 146 38, 146 54 Z" fill="url(#steelC1)" />
            <rect x="91" y="53" width="58" height="12" rx="3" fill="#cbd2da" stroke="#7d858f" strokeWidth="0.8" />
            <rect x="148" y="67" width="19" height="7" rx="2" fill="#9aa2ac" />
            <circle cx="168" cy="70.5" r="4" fill="#64748b" />
            <rect x="94" y="65" width="52" height="102" rx="4" fill="url(#steelC1)" />
            <text
              x="120"
              y="120"
              fill="#1e293b"
              fontSize="11.5"
              fontWeight="800"
              textAnchor="middle"
              transform="rotate(90 120 116)"
            >
              Filken
            </text>
            <rect x="93" y="164" width="54" height="26" rx="4" fill="#18191c" />
          </g>
        </svg>
      );

    case 'revo-c4':
      return (
        <svg viewBox="0 0 240 230" className="w-48 h-48 mx-auto drop-shadow-md">
          <rect x="82" y="58" width="23" height="124" rx="9" fill="#1d1e22" />
          <ellipse cx="93.5" cy="181" rx="11.5" ry="4" fill="#111215" />
          <g transform="rotate(38 100 60)">
            <rect x="82" y="46" width="112" height="29" rx="12" fill="#18191e" stroke="#343741" strokeWidth="1.2" />
            <text x="102" y="65" fill="#93c5fd" fontSize="10.5" fontWeight="700" fontFamily="monospace">
              85°
            </text>
            <circle cx="129" cy="60.5" r="3" fill="#f87171" />
            <circle cx="144" cy="60.5" r="3" fill="#60a5fa" />
            <circle cx="159" cy="60.5" r="3" fill="#e2e8f0" />
            <circle cx="175" cy="60.5" r="3.5" stroke="#cbd5e1" strokeWidth="1.2" fill="none" />
          </g>
          <rect x="160" y="121" width="14" height="10" rx="3" fill="#272930" transform="rotate(38 162 122)" />
        </svg>
      );

    case 'ori-tavo':
      return (
        <svg viewBox="0 0 240 230" className="w-48 h-48 mx-auto drop-shadow-lg">
          <polygon points="156,30 188,39 188,180 156,192" fill="#27292e" />
          <rect x="64" y="30" width="94" height="158" rx="6" fill="#191a1f" />
          <rect x="68" y="35" width="86" height="46" rx="4" fill="#101217" stroke="#2e323d" strokeWidth="1" />
          <text x="94" y="60" fill="#e2e8f0" fontSize="13.5" fontWeight="600" fontFamily="monospace">
            37°
          </text>
          <circle cx="134" cy="57" r="9.5" stroke="#38bdf8" strokeWidth="1.5" fill="rgba(56,189,248,0.12)" />
          <path d="M134 51.5 C134 51.5 130 56.5 130 59 C130 61.2 131.8 62.6 134 62.6 C136.2 62.6 138 61.2 138 59 C138 56.5 134 51.5 134 51.5 Z" fill="#38bdf8" />
          <circle cx="81" cy="73" r="2" fill="#94a3b8" />
          <circle cx="94" cy="73" r="2" fill="#94a3b8" />
          <circle cx="107" cy="73" r="2" fill="#94a3b8" />
          <circle cx="120" cy="73" r="2" fill="#94a3b8" />
          <rect x="104" y="84" width="15" height="5" rx="2" fill="#cbd5e1" />
          <line x1="111.5" y1="100" x2="111.5" y2="152" stroke="#475569" strokeWidth="1.2" />
          <polygon points="54,182 156,190 168,182 70,174" fill="#25272d" />
          <polygon points="54,182 156,190 156,198 54,189" fill="#121317" />
        </svg>
      );

    case 'drippylab-home':
      return (
        <svg viewBox="0 0 220 220" className="w-48 h-48 mx-auto drop-shadow-sm">
          <clipPath id="drippyClip">
            <rect x="14" y="12" width="192" height="192" rx="24" />
          </clipPath>
          <g clipPath="url(#drippyClip)">
            <rect x="14" y="12" width="95" height="192" fill="#eef4f8" />
            <path d="M56 64 C56 38, 94 38, 94 66 L94 98" stroke="#94a3b8" strokeWidth="9" fill="none" strokeLinecap="round" />
            <rect x="42" y="68" width="34" height="25" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="50" y="93" width="17" height="62" fill="rgba(125,211,252,0.45)" />
            <circle cx="42" cy="180" r="19" fill="#4ade80" />
            <circle cx="68" cy="186" r="17" fill="#22c55e" />
            <circle cx="90" cy="184" r="14" fill="#ef4444" />
            <rect x="111" y="12" width="95" height="94" fill="#e7dfd5" />
            <rect x="162" y="34" width="13" height="46" rx="5" fill="#1f2937" transform="rotate(-14 168 56)" />
            <circle cx="159" cy="32" r="11.5" fill="#374151" />
            <path d="M149 38 L116 76 M153 44 L123 86 M157 48 L134 94" stroke="#bae6fd" strokeWidth="2" strokeDasharray="3 3" />
            <rect x="111" y="108" width="95" height="96" fill="#d6c7b6" />
            <rect x="111" y="118" width="36" height="86" rx="4" fill="#f8fafc" />
            <circle cx="118" cy="164" r="15" stroke="#64748b" strokeWidth="3" fill="#334155" />
            <rect x="157" y="128" width="23" height="50" rx="6" fill="#ffffff" stroke="#93c5fd" strokeWidth="2" />
            <rect x="161" y="140" width="15" height="24" rx="2" fill="#3b82f6" />
          </g>
        </svg>
      );

    case 'montara':
      return (
        <svg viewBox="0 0 220 220" className="w-48 h-48 mx-auto drop-shadow-sm">
          <clipPath id="montaraClip">
            <rect x="14" y="12" width="192" height="192" rx="24" />
          </clipPath>
          <g clipPath="url(#montaraClip)">
            <rect x="14" y="12" width="192" height="192" fill="#d8c3a8" />
            <polygon points="14,90 136,34 206,78 206,204 14,204" fill="#cbb092" />
            <polygon points="60,122 134,88 172,115 98,152" fill="#2b3038" stroke="#64748b" strokeWidth="2" />
            <polygon points="64,122 98,106 130,128 96,148" fill="#e2e8f0" />
            <circle cx="96" cy="126" r="3.5" fill="#ef4444" />
            <circle cx="105" cy="123" r="3.5" fill="#ef4444" />
            <circle cx="101" cy="131" r="3.5" fill="#ef4444" />
            <path d="M98 98 L98 73 C98 60, 115 60, 115 75" stroke="#94a3b8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      );

    default:
      return null;
  }
}

export function ClocheIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="14" cy="7.5" r="1.8" fill="#6bb8ff" />
      <path
        d="M5 18.5C5 13.5 9 9.5 14 9.5C19 9.5 23 13.5 23 18.5H5Z"
        fill="#6bb8ff"
      />
      <rect x="3" y="20" width="22" height="2.4" rx="1.2" fill="#6bb8ff" />
    </svg>
  );
}

export function SolutionPhoto({ type }) {
  if (type === 'water') {
    return (
      <div className="relative w-full h-[245px] sm:h-[345px] overflow-hidden bg-gradient-to-b from-[#ede8e1] via-[#dfd5c9] to-[#cabaa8] flex items-center justify-center">
        <svg viewBox="0 0 440 310" className="w-full h-full object-cover">
          {/* Soft cream linen shirt sleeves & collar */}
          <path d="M0 0 L440 0 L440 310 L0 310 Z" fill="#e7e0d6" />
          <path d="M65 0 Q220 90 375 0 L440 0 L440 310 L0 310 L0 0 Z" fill="#efeae2" />
          {/* Warm hands cradling glass */}
          <ellipse cx="142" cy="176" rx="54" ry="38" fill="#cfa284" transform="rotate(14 142 176)" />
          <ellipse cx="298" cy="176" rx="54" ry="38" fill="#cfa284" transform="rotate(-14 298 176)" />
          {/* Fingers */}
          <rect x="136" y="148" width="54" height="15" rx="7" fill="#dbb093" />
          <rect x="140" y="167" width="58" height="15" rx="7" fill="#d5a88a" />
          <rect x="148" y="186" width="54" height="14" rx="7" fill="#cca082" />
          <rect x="250" y="148" width="54" height="15" rx="7" fill="#dbb093" />
          <rect x="242" y="167" width="58" height="15" rx="7" fill="#d5a88a" />
          <rect x="238" y="186" width="54" height="14" rx="7" fill="#cca082" />
          {/* Crystal glass */}
          <path
            d="M162 72 L278 72 L264 202 C261 218, 179 218, 176 202 Z"
            fill="rgba(255,255,255,0.52)"
            stroke="rgba(255,255,255,0.94)"
            strokeWidth="2.5"
          />
          <ellipse cx="220" cy="112" rx="53" ry="14" fill="rgba(226,241,252,0.86)" stroke="#ffffff" strokeWidth="1.5" />
          <path
            d="M167 112 L273 112 L262 198 C259 212, 181 212, 178 198 Z"
            fill="rgba(196,225,245,0.42)"
          />
          <ellipse cx="220" cy="72" rx="58" ry="12" fill="rgba(255,255,255,0.28)" stroke="#ffffff" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[245px] sm:h-[345px] overflow-hidden bg-[#dcd4ca] flex items-center justify-center">
      <svg viewBox="0 0 460 310" className="w-full h-full object-cover">
        {/* Ceiling & walls */}
        <rect x="0" y="0" width="460" height="205" fill="#eae7e2" />
        {/* Warm hardwood floor */}
        <polygon points="0,205 460,205 460,310 0,310" fill="#b39273" />
        {/* Left wood open shelves & window */}
        <rect x="0" y="34" width="68" height="122" fill="#d8e2eb" stroke="#374151" strokeWidth="4" />
        <rect x="74" y="36" width="48" height="96" fill="#8b6343" />
        <line x1="74" y1="64" x2="122" y2="64" stroke="#5c3f28" strokeWidth="3" />
        <line x1="74" y1="92" x2="122" y2="92" stroke="#5c3f28" strokeWidth="3" />
        {/* Matte charcoal wall & stainless range hood */}
        <rect x="132" y="36" width="152" height="74" fill="#2b2e34" />
        <rect x="198" y="36" width="18" height="44" fill="#cbd5e1" />
        <rect x="184" y="78" width="46" height="8" rx="2" fill="#e2e8f0" />
        {/* Back wood base cabinets */}
        <rect x="132" y="138" width="152" height="67" fill="#9c7656" />
        {/* White tall oven cabinetry */}
        <rect x="284" y="36" width="136" height="169" fill="#f5f5f4" stroke="#d6d3d1" strokeWidth="1" />
        <rect x="312" y="96" width="38" height="54" rx="2" fill="#18181b" />
        {/* Waterfall island + barstool */}
        <rect x="242" y="158" width="168" height="82" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
        <rect x="262" y="166" width="138" height="74" fill="#a5805e" />
        <ellipse cx="384" cy="206" rx="16" ry="5" fill="#18181b" />
        <line x1="378" y1="210" x2="372" y2="254" stroke="#18181b" strokeWidth="2.5" />
        <line x1="390" y1="210" x2="396" y2="254" stroke="#18181b" strokeWidth="2.5" />
        {/* Foreground wood dining table */}
        <polygon points="44,236 164,168 214,168 122,248" fill="#8b5e3c" />
        <rect x="105" y="244" width="10" height="58" fill="#18181b" />
      </svg>
    </div>
  );
}
