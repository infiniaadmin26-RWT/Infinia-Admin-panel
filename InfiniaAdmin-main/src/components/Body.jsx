
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import MainRoutes from "./MainRoutes";

export default function Body({
  onLogout,
  darkMode,
  setDarkMode
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className={`min-h-screen w-full ${
      darkMode ? "bg-slate-900" : "bg-gray-50"
    }`}>

      {/* FIXED NAVBAR */}
      <Navbar
        onLogout={onLogout}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* FIXED SIDEBAR */}
      <Sidebar
        darkMode={darkMode}
        isExpanded={isExpanded}
        setIsExpanded={setIsExpanded}
      />

      {/* MAIN CONTENT */}
      <main
        className={`min-h-screen pt-16 transition-all duration-300
          ${
            isExpanded
              ? "ml-[220px]"
              : "ml-[65px]"
          }
          ${
            darkMode
              ? "bg-slate-900 text-white"
              : "bg-gray-50 text-gray-800"
          }`}
      >
        <div className="min-h-[calc(100vh-64px)]">
          <MainRoutes />
        </div>
      </main>

    </div>
  );
}
