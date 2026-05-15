export function SenjaLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 200 110" className="w-44 h-auto">
        <defs>
          <linearGradient id="cloudG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF8AB3" />
            <stop offset="100%" stopColor="#FF4A82" />
          </linearGradient>
        </defs>
        <path
          d="M40 55 C 30 30, 70 20, 85 35 C 100 15, 145 22, 150 45 C 175 45, 180 75, 155 80 L 55 80 C 30 80, 25 60, 40 55 Z"
          fill="url(#cloudG)"
        />
        <polyline
          points="55,60 70,60 78,45 88,75 96,55 106,65 120,60 135,60"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="-mt-2 text-3xl font-extrabold italic text-primary tracking-tight">
        Senja
      </div>
    </div>
  );
}
