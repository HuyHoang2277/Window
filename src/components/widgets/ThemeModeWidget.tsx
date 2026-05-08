import { FaFigma, FaSun, FaMoon, FaDesktop } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

export function ThemeModeWidget() {
  const { mode, cycleMode } = useTheme();

  return (
    <div className="flex items-center gap-3">
      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-glass-bg text-text-main shadow-lg transition-all duration-700 hover:scale-105 ring-1 ring-glass-border backdrop-blur-md">
        <FaFigma size={18} />
      </button>

      <button
        onClick={cycleMode}
        title={`Mode: ${mode}`}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-text-main text-glass-bg shadow-lg backdrop-blur-md transition-all duration-700 hover:scale-105 ring-1 ring-glass-border"
      >
        {mode === "auto" && <FaDesktop size={16} />}
        {mode === "light" && <FaSun size={16} />}
        {mode === "dark" && <FaMoon size={16} />}
      </button>
    </div>
  );
}
