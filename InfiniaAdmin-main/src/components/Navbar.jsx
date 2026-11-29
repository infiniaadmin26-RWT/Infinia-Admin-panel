import React from "react";
import { FiSearch, FiBell, FiSun, FiMoon } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa";
import { RiLogoutCircleRLine } from "react-icons/ri";
import InfiniaLogo from "../assets/InfiniaLogo.png";

export default function Navbar({ onLogout, darkMode, setDarkMode }) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 h-16 z-50
        flex items-center justify-between px-5 md:px-7
        shadow-md border-b transition-colors duration-300
        ${
          darkMode
            ? "bg-slate-950 border-slate-800 text-white"
            : "bg-white border-gray-200 text-gray-800"
        }`}
    >
      {/* LOGO */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="bg-white rounded-xl p-2 shadow-sm">
          <img
            src={InfiniaLogo}
            alt="Infinia Logo"
            className="h-10 w-auto object-contain"
          />
        </div>

        <div className="hidden sm:block">
          <h2 className="text-base font-bold tracking-wide">Infinia</h2>
          <p
            className={`text-xs ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Admin Pannel
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="flex-1 flex justify-center px-6 min-w-0">
        <div className="relative w-full max-w-[450px]">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-500" />

          <input
            type="text"
            placeholder="Search..."
            className={`w-full h-10 rounded-xl pl-12 pr-5
              border outline-none transition-all
              focus:ring-2 focus:ring-indigo-400
              ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-white placeholder-gray-400"
                  : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500"
              }`}
          />
        </div>
      </div>

      {/* ACTIONS */}
      <div
        className={`flex items-center gap-3 shrink-0 ${
          darkMode ? "text-gray-300" : "text-indigo-700"
        }`}
      >
        <button
          type="button"
          title="Notifications"
          className="relative p-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 dark:hover:bg-slate-800"
        >
          <FiBell className="text-2xl" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-white dark:ring-slate-950" />
        </button>

        <div
          className={`h-8 w-px ${darkMode ? "bg-slate-700" : "bg-gray-200"}`}
        />

        <div className="hidden sm:flex items-center gap-3 whitespace-nowrap">
          <FaRegUser className="text-xl" />
          <span className="font-semibold">Admin</span>
        </div>

        <div
          className={`hidden sm:block h-8 w-px ${
            darkMode ? "bg-slate-700" : "bg-gray-200"
          }`}
        />

        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle Theme"
          className={`flex items-center gap-2 px-3 py-2
            rounded-full font-semibold text-sm transition-all
            ${
              darkMode
                ? "bg-slate-800 text-yellow-300 border border-slate-700 hover:bg-slate-700"
                : "bg-indigo-50 text-indigo-700 border border-indigo-100 hover:bg-indigo-100"
            }`}
        >
          {darkMode ? (
            <FiSun className="text-lg" />
          ) : (
            <FiMoon className="text-lg" />
          )}
          <span className="hidden md:block">{darkMode ? "Light" : "Dark"}</span>
        </button>

        <button
          type="button"
          title="Logout"
          onClick={onLogout}
          className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all dark:bg-red-500/10 dark:text-red-400"
        >
          <RiLogoutCircleRLine className="text-xl" />
        </button>
      </div>
    </header>
  );
}
