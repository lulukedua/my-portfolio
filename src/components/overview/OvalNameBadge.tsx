interface OvalNameBadgeProps {
  name: string;
  role: string;
}

export function OvalNameBadge({ name, role }: OvalNameBadgeProps) {
  return (
    <div className="relative inline-block w-[310px] select-none sm:w-[375px]">
      <svg
        viewBox="0 0 430 162"
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label={`${name} — ${role}`}
      >
        <defs>
          {/* Gradasi hijau Phoning (#5DE101) ke putih lembut */}
          <linearGradient id="phoningGreenOval" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5DE101" />
            <stop offset="58%" stopColor="#A6F46E" />
            <stop offset="100%" stopColor="#F3FDEF" />
          </linearGradient>
        </defs>

        {/* Offset Dark Navy Shadow Ellipse */}
        <ellipse
          cx="219"
          cy="83"
          rx="202"
          ry="66"
          transform="rotate(-3.5 215 79)"
          fill="#1E1B38"
        />

        {/* Main Phoning Green Gradient Oval */}
        <ellipse
          cx="213"
          cy="77"
          rx="202"
          ry="66"
          transform="rotate(-3.5 213 77)"
          fill="url(#phoningGreenOval)"
          stroke="#1E1B38"
          strokeWidth="3.5"
        />

        {/* Tilted Typography inside the Oval */}
        <g transform="rotate(-3.5 213 77)">
          <text
            x="213"
            y="76"
            textAnchor="middle"
            className="font-serif text-[38px] font-bold italic tracking-tight"
            fill="#FFFFFF"
            stroke="#1E1B38"
            strokeWidth="6"
            strokeLinejoin="round"
            paintOrder="stroke fill"
          >
            {name}
          </text>
          <text
            x="213"
            y="104"
            textAnchor="middle"
            className="font-mono text-[10.5px] font-bold uppercase tracking-[0.13em]"
            fill="#1E1B38"
          >
            {role}
          </text>
        </g>

        {/* Decorative 4-Point Star Sticker */}
        <path
          d="M22 118L25.2 128.8L36 132L25.2 135.2L22 146L18.8 135.2L8 132L18.8 128.8L22 118Z"
          fill="#FFFDF7"
          stroke="#1E1B38"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}