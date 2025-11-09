import React from "react";
import TopBar from "../TopBar";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="py-12 w-4/5 mx-auto flex flex-col gap-18 min-h-screen">
      <TopBar />
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;
