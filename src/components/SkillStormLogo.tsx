export default function SkillStormLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="SkillStorm logo"
    >
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <path
        d="M32 4 L56 18 V42 L32 60 L8 42 V18 Z"
        fill="url(#logoGrad)"
      />
      <path
        d="M36 16 L24 34 H30 L28 48 L40 30 H34 Z"
        fill="#fff"
      />
    </svg>
  );
}
