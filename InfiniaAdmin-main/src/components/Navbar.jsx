import React from "react";
import {
  RiLogoutCircleRLine,
  RiSunLine,
  RiMoonLine,
  RiDashboardLine,
} from "react-icons/ri";

import InfiniaLogo from "./assets/InfiniaLogo.png";

export default function Navbar({ onLogout, darkMode, setDarkMode }) {

  return (
    <nav
      className={`fixed top-0 left-0 w-full h-[90px] z-50
      flex items-center justify-between px-5 md:px-10
      transition-all duration-500 shadow-lg
      ${
        darkMode
          ? "bg-slate-950 border-b border-slate-700 text-white"
          : "bg-white border-b border-indigo-100 text-gray-800"
      }`}
    >

      {/* LEFT SIDE - LOGO */}
      <div className="flex items-center gap-3">

        <div className="bg-white rounded-xl p-2 shadow-sm">
          <img
            src={InfiniaLogo}
            alt="Infinia Logo"
            className="h-10 w-auto object-contain"
          />
        </div>

        <div className="hidden sm:block ">
          <h2 className="text-lg font-bold tracking-wide">
            Infinia
          </h2>

          <p className={`text-xs ${
            darkMode ? "text-gray-400" : "text-gray-500"
          }`}>
            Admin Dashboard
          </p>
        </div>

      </div>


      {/* RIGHT SIDE - ACTIONS */}
      <div className="flex items-center gap-3 md:gap-5">

        {/* THEME TOGGLE */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`relative flex items-center gap-2 px-4 py-2
          rounded-full font-semibold text-sm
          transition-all duration-300 shadow-sm
          hover:scale-105 active:scale-95
          ${
            darkMode
              ? "bg-slate-800 text-yellow-300 hover:bg-slate-700 border border-slate-600"
              : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100"
          }`}
        >

          {darkMode ? (
            <>
              <RiSunLine className="text-xl" />
              <span>Light</span>
            </>
          ) : (
            <>
              <RiMoonLine className="text-xl" />
              <span>Dark</span>
            </>
          )}

<<<<<<< HEAD


        {/* DIVIDER */}
        <div className={`hidden sm:block h-8 w-px ${
          darkMode ? "bg-slate-700" : "bg-gray-200"
        }`}></div>


        {/* LOGOUT BUTTON */}
        <button
          onClick={onLogout}
          title="Logout"
          className={`flex items-center justify-center gap-2
          p-2.5 rounded-xl transition-all duration-300
          hover:scale-105 active:scale-95
          ${
            darkMode
              ? "bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
              : "bg-red-50 text-red-500 hover:bg-red-500 hover:text-white"
          }`}
        >

          <RiLogoutCircleRLine className="text-2xl" />

          <span className="hidden sm:block text-sm font-semibold">
            Logout
          </span>

        </button>

=======
        </button>


        {/* DIVIDER */}
        <div className={`hidden sm:block h-8 w-px ${
          darkMode ? "bg-slate-700" : "bg-gray-200"
        }`}></div>


        {/* LOGOUT BUTTON */}
        <button
          onClick={onLogout}
          title="Logout"
          className={`flex items-center justify-center gap-2
          p-2.5 rounded-xl transition-all duration-300
          hover:scale-105 active:scale-95
          ${
            darkMode
              ? "bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
              : "bg-red-50 text-red-500 hover:bg-red-500 hover:text-white"
          }`}
        >

          <RiLogoutCircleRLine className="text-2xl" />

          <span className="hidden sm:block text-sm font-semibold">
            Logout
          </span>

        </button>

>>>>>>> 2fc13f9 (changed)
      </div>

    </nav>
  );
}