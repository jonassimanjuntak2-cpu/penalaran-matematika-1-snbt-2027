/**
 * Elegant mathematical geometry, graph, formula, and mechanical gear illustration
 * tailored for the bright white + blue + teal + violet cover aesthetic.
 */
export function CoverArtwork() {
  return (
    <div
      className="relative w-full h-full min-h-[240px] md:min-h-[340px] flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F0F7FF] via-[#F5FCFB] to-[#F5F3FF] border border-slate-200/80"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 460 400"
        className="w-full h-full max-w-[460px] p-3"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="curveBlueTeal" x1="20" y1="300" x2="430" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="55%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="areaWash" x1="0" y1="120" x2="0" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id="frustumFaceA" x1="210" y1="115" x2="290" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="frustumFaceB" x1="290" y1="115" x2="360" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Precision coordinate grid */}
        <g stroke="#CBD5E1" strokeOpacity="0.45" strokeWidth="1">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`v-${i}`} x1={40 + i * 38} y1={35} x2={40 + i * 38} y2={355} />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h-${i}`} x1={32} y1={35 + i * 40} x2={428} y2={35 + i * 40} />
          ))}
        </g>

        {/* Slow rotating mechanical gear - top left */}
        <g transform="translate(92, 92)">
          <g className="gear-spin-slow">
            <circle r="36" stroke="#2563EB" strokeOpacity="0.32" strokeWidth="2" strokeDasharray="6 4" />
            <circle r="24" stroke="#0D9488" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle r="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x="-3"
                y="-43"
                width="6"
                height="9"
                rx="1.5"
                fill="#2563EB"
                fillOpacity="0.24"
                transform={`rotate(${i * 45})`}
              />
            ))}
          </g>
        </g>

        {/* Counter-rotating smaller mechanical gear - bottom right */}
        <g transform="translate(382, 294)">
          <g className="gear-spin-reverse">
            <circle r="28" stroke="#7C3AED" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="5 4" />
            <circle r="16" stroke="#0EA5E9" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle r="5" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
            {Array.from({ length: 6 }).map((_, i) => (
              <rect
                key={i}
                x="-2.5"
                y="-34"
                width="5"
                height="8"
                rx="1.5"
                fill="#7C3AED"
                fillOpacity="0.25"
                transform={`rotate(${i * 60})`}
              />
            ))}
          </g>
        </g>

        {/* Coordinate axes */}
        <line x1="40" y1="315" x2="420" y2="315" stroke="#475569" strokeWidth="1.5" />
        <line x1="78" y1="345" x2="78" y2="48" stroke="#475569" strokeWidth="1.5" />
        <polygon points="424,315 415,310 415,320" fill="#475569" />
        <polygon points="78,42 73,51 83,51" fill="#475569" />

        {/* Exponential growth curve + shaded integral region */}
        <path
          d="M78,308 C145,295 190,260 235,205 C280,150 322,108 386,74 L386,315 L78,315 Z"
          fill="url(#areaWash)"
        />
        <path
          d="M78,308 C145,295 190,260 235,205 C280,150 322,108 386,74"
          stroke="url(#curveBlueTeal)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Secondary sine wave harmonic */}
        <path
          d="M78,242 C112,190 146,190 180,242 C214,294 248,294 282,242 C316,190 350,190 384,242"
          stroke="#0D9488"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />

        {/* Isometric Frustum / Pyramid geometry motif (echoes Teks 3) */}
        <g>
          {/* Back hidden edges */}
          <line x1="230" y1="224" x2="296" y2="204" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="296" y1="204" x2="352" y2="228" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="262" y1="142" x2="296" y2="204" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Front faces */}
          <polygon points="248,150 288,164 282,250 212,232" fill="url(#frustumFaceA)" />
          <polygon points="288,164 328,148 352,228 282,250" fill="url(#frustumFaceB)" />
          {/* Solid crisp edges */}
          <polygon points="248,150 288,164 328,148 286,136" stroke="#1E40AF" strokeWidth="1.8" fill="#FFFFFF" fillOpacity="0.65" />
          <line x1="248" y1="150" x2="212" y2="232" stroke="#1E40AF" strokeWidth="1.8" />
          <line x1="288" y1="164" x2="282" y2="250" stroke="#1E40AF" strokeWidth="1.8" />
          <line x1="328" y1="148" x2="352" y2="228" stroke="#1E40AF" strokeWidth="1.8" />
          <line x1="212" y1="232" x2="282" y2="250" stroke="#1E40AF" strokeWidth="1.8" />
          <line x1="282" y1="250" x2="352" y2="228" stroke="#1E40AF" strokeWidth="1.8" />
          {/* Vertices */}
          <circle cx="248" cy="150" r="3.5" fill="#2563EB" />
          <circle cx="288" cy="164" r="3.5" fill="#0D9488" />
          <circle cx="328" cy="148" r="3.5" fill="#7C3AED" />
          <circle cx="282" cy="250" r="3.5" fill="#2563EB" />
        </g>

        {/* Data points along curve */}
        <circle cx="164" cy="276" r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx="235" cy="205" r="4.5" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
        <circle cx="326" cy="116" r="4.5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />

        {/* Tasteful mathematical symbols */}
        <text x="155" y="72" fill="#1E40AF" fontFamily="IBM Plex Mono, monospace" fontSize="14" fontWeight="600">
          f(t) = 2^(t/2)
        </text>
        <text x="90" y="340" fill="#475569" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          0
        </text>
        <text x="158" y="340" fill="#475569" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          2
        </text>
        <text x="230" y="340" fill="#475569" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          4
        </text>
        <text x="304" y="340" fill="#475569" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          6
        </text>
        <text x="378" y="340" fill="#475569" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          8
        </text>
        <text x="56" y="138" fill="#0F766E" fontFamily="IBM Plex Mono, monospace" fontSize="16" fontWeight="600">
          ∫
        </text>
        <text x="348" y="88" fill="#6D28D9" fontFamily="IBM Plex Mono, monospace" fontSize="14" fontWeight="600">
          Σ
        </text>
        <text x="122" y="176" fill="#0F766E" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="500">
          πr²h = V
        </text>
      </svg>
    </div>
  );
}
