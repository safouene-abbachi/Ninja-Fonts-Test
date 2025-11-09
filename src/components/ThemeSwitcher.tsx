"use client";

import { useTheme } from "next-themes";
import { setCookie } from "@/utils/cookieStorage";
const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();
  const handleToggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      setCookie("theme", "dark");
    } else {
      setTheme("light");
      setCookie("theme", "light");
    }
  };
  return (
    <button onClick={handleToggleTheme} className="cursor-pointer btn-primary">
      Switch theme
    </button>
  );
};
export default ThemeSwitcher;
