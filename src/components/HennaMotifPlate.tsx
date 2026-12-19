import { GalleryItem } from '../types';

interface HennaMotifPlateProps {
  motifType: NonNullable<GalleryItem['motifType']>;
  title: string;
}

export function HennaMotifPlate({ motifType, title }: HennaMotifPlateProps) {
  return (
    <div
      role="img"
      aria-label={title}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#E6F2FA] via-[#F4F9FC] to-[#E9DFD6] p-8"
    >
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full max-w-[260px] text-[#5C331C]"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {motifType === 'lotus-mandala' && (
          <g>
            <circle cx="160" cy="120" r="88" stroke="#0284C7" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="160" cy="120" r="68" strokeWidth="1.4" />
            <circle cx="160" cy="120" r="46" strokeWidth="1.2" />
            <circle cx="160" cy="120" r="18" strokeWidth="1.5" fill="#5C331C" fillOpacity="0.08" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 160 120)`}>
                <path d="M160 52 C172 68 172 86 160 100 C148 86 148 68 160 52 Z" strokeWidth="1.4" fill="#0284C7" fillOpacity="0.07" />
                <path d="M160 28 C166 38 166 46 160 52 C154 46 154 38 160 28 Z" strokeWidth="1.2" />
                <circle cx="160" cy="20" r="2.2" fill="currentColor" />
              </g>
            ))}
            <circle cx="160" cy="120" r="6" fill="currentColor" />
          </g>
        )}

        {motifType === 'peacock-jaal' && (
          <g>
            <rect x="44" y="28" width="232" height="184" rx="12" stroke="#0284C7" strokeOpacity="0.3" strokeWidth="1" />
            <path d="M64 196 L64 84 C64 46 160 32 160 32 C160 32 256 46 256 84 L256 196" strokeWidth="1.6" />
            <path d="M84 196 L84 94 C84 64 160 52 160 52 C160 52 236 64 236 94 L236 196" strokeWidth="1.2" />
            {[80, 110, 140, 170, 200, 230].map((x) => (
              <line key={`v-${x}`} x1={x} y1="84" x2={x} y2="196" strokeOpacity="0.45" strokeWidth="1" />
            ))}
            {[96, 122, 148, 174].map((y) => (
              <line key={`h-${y}`} x1="84" y1={y} x2="236" y2={y} strokeOpacity="0.45" strokeWidth="1" />
            ))}
            <path
              d="M160 154 C180 132 184 102 160 88 C136 102 140 132 160 154 Z"
              strokeWidth="1.5"
              fill="#5C331C"
              fillOpacity="0.1"
            />
            <circle cx="160" cy="116" r="7" stroke="#0284C7" strokeWidth="1.4" />
          </g>
        )}

        {motifType === 'paisley-vine' && (
          <g>
            <path
              d="M52 198 C86 154 108 118 156 96 C198 76 238 66 268 38"
              strokeWidth="1.8"
            />
            <path
              d="M134 114 C112 94 116 64 144 58 C164 54 176 74 162 94 C154 106 144 112 134 114 Z"
              strokeWidth="1.5"
              fill="#5C331C"
              fillOpacity="0.1"
            />
            <path
              d="M192 84 C184 54 206 36 226 48 C242 58 232 82 212 86 C204 88 196 86 192 84 Z"
              strokeWidth="1.4"
              fill="#0284C7"
              fillOpacity="0.08"
            />
            <path
              d="M96 156 C126 146 146 162 136 184 C126 202 100 198 92 178 C88 168 92 160 96 156 Z"
              strokeWidth="1.5"
              fill="#5C331C"
              fillOpacity="0.08"
            />
            <circle cx="144" cy="76" r="5" fill="currentColor" />
            <circle cx="212" cy="64" r="4" stroke="#0284C7" strokeWidth="1.4" />
            <circle cx="114" cy="174" r="5" fill="currentColor" />
          </g>
        )}

        {motifType === 'dome-jharokha' && (
          <g>
            <path
              d="M74 204 L74 104 C74 72 118 68 160 36 C202 68 246 72 246 104 L246 204 Z"
              strokeWidth="1.7"
              fill="#5C331C"
              fillOpacity="0.06"
            />
            <path
              d="M96 204 L96 112 C96 88 128 84 160 60 C192 84 224 88 224 112 L224 204"
              strokeWidth="1.3"
            />
            <circle cx="160" cy="130" r="28" stroke="#0284C7" strokeWidth="1.3" />
            <circle cx="160" cy="130" r="14" strokeWidth="1.3" />
            <line x1="160" y1="22" x2="160" y2="36" strokeWidth="1.6" />
            <circle cx="160" cy="19" r="3" fill="currentColor" />
            <path d="M114 204 C114 176 206 176 206 204" strokeWidth="1.2" />
          </g>
        )}
      </svg>
    </div>
  );
}
