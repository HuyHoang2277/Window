import type { ReactNode } from "react";

interface SidebarItemProps {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
}

export function SidebarItem({ icon, label, onClick, href }: SidebarItemProps) {
  const baseClasses = "flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-white shadow-sm ring-1 ring-white/10 transition-all duration-300 hover:scale-110 hover:bg-black/70 focus:outline-none";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={label}
        className={baseClasses}
      >
        <div className="flex h-5 w-5 items-center justify-center">
          {icon}
        </div>
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      title={label}
      className={baseClasses}
    >
      <div className="flex h-5 w-5 items-center justify-center">
        {icon}
      </div>
    </button>
  );
}
