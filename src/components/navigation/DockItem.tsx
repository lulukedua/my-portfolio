import { NavItem } from "@/types/navigation";
import { NavIcon } from "./NavIcon";

interface DockItemProps {
  item: NavItem;
  isActive: boolean;
}

export function DockItem({ item, isActive }: DockItemProps) {
  return (
    <a
      href={item.href}
      aria-label={item.label}
      aria-current={isActive ? "true" : undefined}
      className={`group relative flex h-12 w-12 items-center justify-center rounded-[16px] border transition-all duration-200 ${
        isActive
          ? "scale-[1.03] border-[#D3DEFF] bg-[#EDF1FF] text-[#1E293B] shadow-[0_2px_10px_rgba(99,102,241,0.12)]"
          : "border-white/80 bg-white/95 text-[#475569] shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:scale-105 hover:bg-white hover:text-[#0F172A]"
      }`}
    >
      <NavIcon name={item.icon} className="h-[21px] w-[21px]" />

      {/* Tooltip label muncul saat hover di desktop */}
      <span className="pointer-events-none absolute left-16 hidden whitespace-nowrap rounded-full border border-zinc-200/80 bg-white/95 px-3 py-1 text-xs font-medium text-zinc-800 opacity-0 shadow-sm backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100 md:block -translate-x-1">
        {item.label}
      </span>
    </a>
  );
}