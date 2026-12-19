export default function FilkenLogo({ showServiceTag = false, size = 'md' }) {
  const width = size === 'sm' ? 140 : size === 'lg' ? 184 : 172;

  return (
    <div className="inline-flex flex-col items-center select-none">
      <svg
        width={width}
        viewBox="0 0 200 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Filken Logo"
      >
        {/* Blue water droplet above the 'i' */}
        <path
          d="M52 3.5C52 3.5 44.5 12.9 44.5 17.8C44.5 21.9 47.9 25.1 52 25.1C56.1 25.1 59.5 21.9 59.5 17.8C59.5 12.9 52 3.5 52 3.5Z"
          fill="#2AA4F4"
        />
        {/* Bold geometric 'Filken' wordmark */}
        <text
          x="12"
          y="52"
          fill="#FFFFFF"
          fontFamily="Poppins, Arial Black, sans-serif"
          fontWeight="800"
          fontSize="47"
          letterSpacing="-1.2"
        >
          F
        </text>
        <rect x="45.5" y="28" width="13" height="24" rx="1.2" fill="#FFFFFF" />
        <rect x="63" y="15.5" width="13" height="36.5" rx="1.2" fill="#FFFFFF" />
        <text
          x="79"
          y="52"
          fill="#FFFFFF"
          fontFamily="Poppins, Arial Black, sans-serif"
          fontWeight="800"
          fontSize="45"
          letterSpacing="-1.8"
        >
          ken
        </text>
        {/* Registered trademark symbol positioned tightly top-right of 'n' */}
        <circle cx="175" cy="21" r="6" stroke="#FFFFFF" strokeWidth="1.4" />
        <text
          x="175"
          y="23.8"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Poppins, sans-serif"
          fontSize="7.5"
          fontWeight="700"
        >
          R
        </text>
        {/* Sub-tagline */}
        <text
          x="98"
          y="66"
          textAnchor="middle"
          fill="rgba(255,255,255,0.9)"
          fontFamily="Poppins, sans-serif"
          fontStyle="italic"
          fontSize="9.2"
          fontWeight="500"
        >
          Healthy Life Peaceful Mind
        </text>
      </svg>
      {showServiceTag && (
        <span className="mt-1.5 text-[10.5px] font-medium tracking-[0.26em] text-white/95 uppercase">
          WATER FILTER SERVICE
        </span>
      )}
    </div>
  );
}
