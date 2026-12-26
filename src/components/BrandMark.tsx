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
      <path
        d="M4 22C4 12.0589 12.0589 4 22 4C31.9411 4 40 12.0589 40 22V36C40 38.2091 38.2091 40 36 40H8C5.79086 40 4 38.2091 4 36V22Z"
        fill="#1E4637"
        stroke="#1E1814"
        strokeWidth="2.5"
      />
      <path
        d="M11 26C11 19.3726 15.9249 14 22 14C28.0751 14 33 19.3726 33 26"
        stroke="#FFFDF8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M11 30C14.5 27.6 18 27.6 21.5 30C25 32.4 28.5 32.4 32.5 30"
        stroke="#E69D1A"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="22" cy="21" r="3" fill="#B83A2B" stroke="#FFFDF8" strokeWidth="1.2" />
    </svg>
  );
}
