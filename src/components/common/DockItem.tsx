import type { ReactNode } from "react";

interface DockItemProps {
  icon: ReactNode;
  label: string;
  isHovered: boolean;
  onMouseEnter: (e: React.MouseEvent<HTMLDivElement>) => void;
  onClick?: () => void;
}

export function DockItem({ icon, label, isHovered, onMouseEnter, onClick }: DockItemProps) {
  return (
    <div
      className="relative flex flex-col items-center cursor-pointer"
      onMouseEnter={onMouseEnter}
      onClick={onClick}
    >
      <span
        className={`absolute -top-12 origin-bottom rounded-md bg-black/80 px-3 py-1.5 text-sm font-medium text-white transition-all duration-200 ease-out pointer-events-none z-20 ${isHovered ? "scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
      >
        {label}
      </span>

      <button
        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 ease-out focus:outline-none pointer-events-none ${isHovered
          ? "scale-125 text-white"
          : "text-white/60 hover:text-white"
          }`}
      >
        <div className="flex h-6 w-6 items-center justify-center">
          {icon}
        </div>
      </button>
    </div>
  );
}
