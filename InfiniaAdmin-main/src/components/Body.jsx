
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import MainRoutes from "./MainRoutes";

export default function Body({
  onLogout,
  darkMode = true,
  setDarkMode
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        darkMode ? "bg-slate-900" : "bg-gray-50"
      }`}
    >
      {/* NAVBAR */}
      <Navbar
        onLogout={onLogout}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="flex">

        {/* SIDEBAR - 4px DOWN */}
        <div className="relative z-20 translate-y-1">
          <Sidebar
            darkMode={darkMode}
            isExpanded={isExpanded}
            setIsExpanded={setIsExpanded}
          />
        </div>

        {/* MAIN CONTENT */}
        <main
          className={`mt-16 ml-0 flex-1 min-h-screen p-4 transition-all duration-300 ${
            isExpanded ? "ml-[220px]" : "ml-[65px]"
          } ${
            darkMode
              ? "bg-slate-900 text-white"
              : "bg-gray-50 text-gray-800"
          }`}
        >
          <MainRoutes darkMode={darkMode} />
        </main>

      </div>
    </div>
  );
}
