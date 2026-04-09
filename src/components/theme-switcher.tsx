"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-9 h-9 relative rounded-lg border border-transparent" />; // Placeholder matching size
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-lg text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-[#1f1f1f] transition-all bg-white dark:bg-[#111111] shadow-sm border border-gray-200 dark:border-gray-800 flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#F26522]"
      aria-label="Toggle Dark Mode"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-[#F26522]" />
      ) : (
        <Moon className="w-5 h-5 text-[#F26522]" />
      )}
    </button>
  );
}
