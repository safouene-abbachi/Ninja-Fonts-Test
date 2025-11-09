import React from "react";
import { ThemeProvider } from "next-themes";
import { THEMES } from "@/const";
import { getCookie } from "@/utils/cookieStorage";
const Providers: React.FC<{ children: React.ReactNode }> = async ({
  children,
}) => {
  const currentTheme = await getCookie("theme");
  return (
    <ThemeProvider
      defaultTheme={currentTheme ?? THEMES.LIGHT}
      attribute="class"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
};

export default Providers;
