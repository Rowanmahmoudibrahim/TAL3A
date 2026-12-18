
"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export default function ThemeProvider({ children, initialTheme = "light" }) {
  const [theme, setThemeState] = useState(initialTheme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      const cookieTheme = document.cookie
        .split("; ")
        .find((item) => item.startsWith("theme="))
        ?.split("=")[1];

      const currentTheme =
        savedTheme === "dark" || savedTheme === "light"
          ? savedTheme
          : cookieTheme === "dark" || cookieTheme === "light"
            ? cookieTheme
            : initialTheme;

      setThemeState(currentTheme);
      document.documentElement.classList.toggle(
        "dark",
        currentTheme === "dark"
      );
    } catch (error) {
      console.error("Error loading theme:", error);
    }

    setMounted(true);
  }, [initialTheme]);

  const setTheme = (newTheme) => {
    if (newTheme !== "dark" && newTheme !== "light") return;

    setThemeState(newTheme);

    try {
      localStorage.setItem("theme", newTheme);
      document.cookie = `theme=${newTheme}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.classList.toggle(
        "dark",
        newTheme === "dark"
      );
    } catch (error) {
      console.error("Error saving theme:", error);
    }
  };

  return (
    <ThemeContext.Provider
      value={{ theme, resolvedTheme: theme, setTheme, mounted }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
