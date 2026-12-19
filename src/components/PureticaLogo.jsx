import { useState } from 'react';

const PURETICA_FB_LOGO =
  'https://scontent.fkul8-3.fna.fbcdn.net/v/t39.30808-1/531290027_122107544840968206_1841900853549309125_n.jpg?stp=dst-jpg_tt6&cstp=mx525x525&ctp=s200x200&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=nngmuwbkkjkQ7kNvwH6Yxyd&_nc_oc=AdrIMvmgjaJhrzAt9ln5AuWo6eNcruq_zgijtVQ-QAx7Ng_RDkaF1DG9cA-_9ojHKi6WMjRU_EaW90sGNtAeLnF-&_nc_zt=24&_nc_ht=scontent.fkul8-3.fna&_nc_gid=pHcZ4WNcYCuQwfh7DasVRw&_nc_ss=79389&oh=00_AQXzZ6ljfCqOhAYYAJ3cbwRMBUuP_Ah_T7R0yr4rPVU5CA&oe=6B2BE2DF';

export default function PureticaLogo({ showServiceTag = false, size = 'md', showBadge = false }) {
  const [badgeOk, setBadgeOk] = useState(true);
  const width = size === 'sm' ? 148 : size === 'lg' ? 192 : 176;

  return (
    <div className="inline-flex flex-col items-center select-none">
      <div className="inline-flex items-center gap-2.5">
        {showBadge && badgeOk && (
          <img
            src={PURETICA_FB_LOGO}
            alt="Puretica Official Logo"
            onError={() => setBadgeOk(false)}
            className="w-11 h-11 rounded-full border-2 border-white/90 shadow-md object-cover shrink-0"
          />
        )}
        <svg
          width={width}
          viewBox="0 0 230 74"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Puretica AIR Logo"
        >
          {/* Fresh green leaf accent above the 'e' (matching Puretica AIR official logo) */}
          <path
            d="M111 7C117 4 126 5.5 129 11C123 15 114 14.5 111 7Z"
            fill="#34D399"
          />
          <path
            d="M111 7C115 10 121 10.5 127 10.5"
            stroke="#065F46"
            strokeWidth="1"
            strokeLinecap="round"
          />
          {/* Water droplet accent on left */}
          <path
            d="M18 17C18 17 12.5 23.8 12.5 27.4C12.5 30.5 15 33 18 33C21 33 23.5 30.5 23.5 27.4C23.5 23.8 18 17 18 17Z"
            fill="#38BDF8"
          />
          {/* Rounded modern 'Puretica' wordmark */}
          <text
            x="30"
            y="47"
            fill="#FFFFFF"
            fontFamily="Poppins, sans-serif"
            fontWeight="800"
            fontSize="39"
            letterSpacing="-0.8"
          >
            Puretica
          </text>
          {/* 'AIR' subtitle */}
          <text
            x="116"
            y="63"
            textAnchor="middle"
            fill="#5EEAD4"
            fontFamily="Poppins, sans-serif"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="4.5"
          >
            AIR
          </text>
        </svg>
      </div>
      {showServiceTag && (
        <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-sky-200/95 uppercase text-center">
          PENJAGAAN AIR SEISI RUMAH
        </span>
      )}
    </div>
  );
}
