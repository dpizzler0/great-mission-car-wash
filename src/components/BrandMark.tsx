interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-9 w-9' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="12" fill="#0B4F3F" />
      <path
        d="M9 28C9 19.7157 14.8203 13 22 13C29.1797 13 35 19.7157 35 28"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />
      <path
        d="M11 29.5C14.2 26.8 17.5 26.8 20.7 29.5C23.9 32.2 27.2 32.2 30.4 29.5C31.6 28.5 32.8 27.9 34 27.8"
        stroke="#38BDF8"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M14 34C16.8 32.1 19.6 32.1 22.4 34C25.2 35.9 28 35.9 30.8 34"
        stroke="#0EA5E9"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      <circle cx="22" cy="19.5" r="3" fill="#FBBF24" />
      <path
        d="M32.5 11.5L33.4 13.6L35.5 14.5L33.4 15.4L32.5 17.5L31.6 15.4L29.5 14.5L31.6 13.6L32.5 11.5Z"
        fill="#FDE047"
      />
    </svg>
  );
}
