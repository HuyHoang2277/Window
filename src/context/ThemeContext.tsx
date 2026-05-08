import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type ThemeMode = "light" | "dark" | "auto";
type ResolvedTheme = "day" | "evening" | "night";

interface ThemeContextType {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  cycleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("auto");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("day");

  const calculateResolvedTheme = (currentMode: ThemeMode): ResolvedTheme => {
    if (currentMode === "auto") {
      const hours = new Date().getHours();
      if (hours >= 6 && hours < 16) return "day";
      if (hours >= 16 && hours < 19) return "evening";
      return "night";
    }
    return currentMode === "light" ? "day" : "night";
  };

  useEffect(() => {
    const newTheme = calculateResolvedTheme(mode);
    setResolvedTheme(newTheme);

    document.documentElement.classList.remove('theme-day', 'theme-evening', 'theme-night');
    document.documentElement.classList.add(`theme-${newTheme}`);

    if (mode === "auto") {
      const interval = setInterval(() => {
        const updatedTheme = calculateResolvedTheme("auto");
        setResolvedTheme(updatedTheme);
        document.documentElement.classList.remove('theme-day', 'theme-evening', 'theme-night');
        document.documentElement.classList.add(`theme-${updatedTheme}`);
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [mode]);

  const cycleMode = () => {
    setMode((prev) => {
      if (prev === "auto") return "light";
      if (prev === "light") return "dark";
      return "auto";
    });
  };

  return (
    <ThemeContext.Provider value={{ mode, resolvedTheme, cycleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
