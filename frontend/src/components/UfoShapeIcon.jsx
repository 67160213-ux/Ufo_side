import React from 'react';

// ไอคอนเวกเตอร์สไตล์ Kawaii Cosmic สำหรับรูปร่าง UFO ทั้ง 6 รูปแบบ
export function UfoShapeIcon({ shapeId, className = 'w-10 h-10' }) {
  switch (shapeId) {
    case 'disc':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="48" rx="14" ry="4" fill="#BAE6FD" opacity="0.55" />
          <path
            d="M20 31C20 22.7157 25.3726 16 32 16C38.6274 16 44 22.7157 44 31H20Z"
            fill="#A5F3FC"
            stroke="#1E1B4B"
            strokeWidth="2.2"
          />
          <path
            d="M25 23C26.8 20.5 29.2 19.2 32 19.2"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <ellipse
            cx="32"
            cy="33"
            rx="24"
            ry="8.5"
            fill="#818CF8"
            stroke="#1E1B4B"
            strokeWidth="2.2"
          />
          <ellipse cx="32" cy="31.5" rx="19" ry="4.5" fill="#C7D2FE" />
          <circle cx="18" cy="34" r="2.3" fill="#FDE047" />
          <circle cx="27" cy="36" r="2.3" fill="#6EE7B7" />
          <circle cx="37" cy="36" r="2.3" fill="#F472B6" />
          <circle cx="46" cy="34" r="2.3" fill="#FDE047" />
        </svg>
      );

    case 'triangle':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 11L55 48C56.1 49.8 54.8 52 52.7 52H11.3C9.2 52 7.9 49.8 9 48L32 11Z"
            fill="#FDA4AF"
            stroke="#1E1B4B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M32 18L48 45H16L32 18Z"
            fill="#FFE4E6"
          />
          <circle cx="32" cy="23" r="3.2" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="1.6" />
          <circle cx="21" cy="42" r="3.2" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="1.6" />
          <circle cx="43" cy="42" r="3.2" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="1.6" />
          <circle cx="32" cy="36" r="4" fill="#A78BFA" stroke="#1E1B4B" strokeWidth="1.6" />
        </svg>
      );

    case 'fireball':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M52 14C42 16 31 21 21 31C14.5 37.5 14 46.5 19.5 51.5C25 56.5 34.5 55.5 41 49C50 40 53 26 52 14Z"
            fill="#FDBA74"
            stroke="#1E1B4B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle
            cx="28"
            cy="38"
            r="11.5"
            fill="#FB7185"
            stroke="#1E1B4B"
            strokeWidth="2"
          />
          <circle cx="26.5" cy="39.5" r="6.5" fill="#FEF08A" />
          <circle cx="46" cy="21" r="2.2" fill="#FDE047" />
          <circle cx="39" cy="15" r="1.8" fill="#FCA5A5" />
        </svg>
      );

    case 'sphere':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="18"
            fill="#6EE7B7"
            stroke="#1E1B4B"
            strokeWidth="2.2"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="24"
            ry="7"
            transform="rotate(-18 32 32)"
            stroke="#818CF8"
            strokeWidth="2.4"
            strokeDasharray="4 3"
          />
          <path
            d="M22 23C24.5 19.5 28.5 18 33 18"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="25" cy="28" r="2.2" fill="#FFFFFF" />
        </svg>
      );

    case 'cigar':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect
            x="8"
            y="24"
            width="48"
            height="16"
            rx="8"
            transform="rotate(-12 32 32)"
            fill="#C7D2FE"
            stroke="#1E1B4B"
            strokeWidth="2.2"
          />
          <circle cx="21" cy="34.5" r="2.5" fill="#F472B6" />
          <circle cx="32" cy="32" r="2.5" fill="#FDE047" />
          <circle cx="43" cy="29.5" r="2.5" fill="#34D399" />
          <path
            d="M16 28.5L44 22.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'light':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="#EDE9FE" />
          <circle cx="32" cy="32" r="14" fill="#C4B5FD" stroke="#1E1B4B" strokeWidth="2.2" />
          <path
            d="M32 10V15M32 49V54M10 32H15M49 32H54M17 17L20.5 20.5M43.5 43.5L47 47M47 17L43.5 20.5M20.5 43.5L17 47"
            stroke="#8B5CF6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="32" cy="32" r="7" fill="#FEF08A" />
          <circle cx="29.5" cy="29.5" r="2.2" fill="#FFFFFF" />
        </svg>
      );
  }
}
