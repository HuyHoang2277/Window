import { useState } from "react";
import { DockItem } from "../common/DockItem";
import { FaWindows, FaUser, FaFolder, FaEnvelope } from "react-icons/fa";
import { AboutWindow } from "../widgets/AboutWindow";
import { ContactWindow } from "../widgets/ContactWindow";
import { StartMenuWindow } from "../widgets/StartMenuWindow";

export function Dock() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const [activeWindow, setActiveWindow] = useState<string | null>(null);

  const items = [
    { id: "home", icon: <FaWindows size={26} className="text-[#00a4ef]" />, label: "Home" },
    { id: "about", icon: <FaUser size={24} className="text-[#31A8FF]" />, label: "About Me" },
    { id: "projects", icon: <FaFolder size={26} className="text-[#F4C20D]" />, label: "Projects" },
    { id: "contact", icon: <FaEnvelope size={26} className="text-[#ea4335]" />, label: "Contact" },
  ];

  const handleIconClick = (id: string) => {
    if (id === "projects") {
      window.open("https://github.com/HuyHoang2277", "_blank");
    } else {
      setActiveWindow(id);
    }
  };

  return (
    <>
      <div
        className="fixed bottom-4 left-1/2 flex -translate-x-1/2 items-end gap-3 rounded-[2rem] bg-glass-panel p-2 px-4 shadow-2xl ring-1 ring-glass-border backdrop-blur-md z-40 transition-colors duration-700"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <div
          className="absolute bottom-2 z-0 h-12 rounded-2xl bg-glass-hover shadow-inner ring-1 ring-glass-border transition-all duration-300 ease-out pointer-events-none"
          style={{
            left: indicatorStyle.left,
            width: indicatorStyle.width,
            opacity: hoveredIndex !== null ? 1 : 0,
            transform: hoveredIndex !== null ? 'scale(1.25)' : 'scale(1)',
          }}
        />

        {items.map((item, index) => (
          <DockItem
            key={index}
            icon={item.icon}
            label={item.label}
            isHovered={hoveredIndex === index}
            onMouseEnter={(e) => {
              setHoveredIndex(index);
              const el = e.currentTarget;
              setIndicatorStyle({
                left: el.offsetLeft,
                width: el.offsetWidth,
              });
            }}
            onClick={() => handleIconClick(item.id)}
          />
        ))}
      </div>

      {/* RENDER CỬA SỔ (MODALS) TRÊN MÀN HÌNH CHÍNH */}
      {activeWindow === "home" && <StartMenuWindow onClose={() => setActiveWindow(null)} />}
      {activeWindow === "about" && <AboutWindow onClose={() => setActiveWindow(null)} />}
      {activeWindow === "contact" && <ContactWindow onClose={() => setActiveWindow(null)} />}
    </>
  );
}
