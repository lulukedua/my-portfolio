import { NavIconKey } from "@/types/navigation";

interface NavIconProps {
  name: NavIconKey;
  className?: string;
}

export function NavIcon({ name, className = "w-5 h-5" }: NavIconProps) {
  const sharedProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "grid":
      return (
        <svg {...sharedProps}>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
        </svg>
      );
    case "user":
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5.5 19.5c1.2-3.5 3.6-5 6.5-5s5.3 1.5 6.5 5" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...sharedProps}>
          <rect x="3.5" y="7" width="17" height="12" rx="3" />
          <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7" />
          <path d="M9 7v12M15 7v12" />
        </svg>
      );
    case "message":
      return (
        <svg {...sharedProps}>
          <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-4 3.5v-13Z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...sharedProps}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
          <path d="m4.5 7 7.5 5.5L19.5 7" />
        </svg>
      );
  }
}